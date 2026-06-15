import { NextRequest, NextResponse } from "next/server";
import { getAnthropicClient } from "@/lib/anthropic/client";
import { SYSTEM_PROMPT } from "@/lib/anthropic/prompts";
import { CHAT_TOOLS } from "@/lib/anthropic/tools";
import { createServiceClient } from "@/lib/supabase/server";

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      messages = [],
      sessionId,
      context,
    }: {
      messages: ChatMessage[];
      sessionId?: string;
      context?: { tourSlug?: string };
    } = body;

    // Load existing session or create new
    const supabase = createServiceClient();
    let chatHistory: any[] = [];
    let dbSessionId = sessionId;

    if (sessionId) {
      const { data: existing } = await supabase
        .from("chat_sessions")
        .select("*")
        .eq("id", sessionId)
        .single();

      if (existing) {
        chatHistory = existing.session_data || [];
      }
    }

    // Get tour context if provided
    let contextNote = "";
    if (context?.tourSlug) {
      const { data: tour } = await supabase
        .from("tours")
        .select("title, type, duration_days, price_per_person_usd, base_price_usd, highlights")
        .eq("slug", context.tourSlug)
        .single();

      if (tour) {
        contextNote = `\n\n---\nCurrent context: User is viewing the tour "${tour.title}" (${tour.type}, ${tour.duration_days} days, $${tour.price_per_person_usd || tour.base_price_usd}/person). Highlights: ${tour.highlights?.join(", ") || "N/A"}. Feel free to reference this tour in your response.`;
      }
    }

    // Build Anthropic messages
    const anthropicMessages = [
      ...chatHistory.map((m: any) => ({
        role: m.role as "user" | "assistant",
        content: m.content,
      })),
      ...messages.map((m) => ({
        role: m.role as "user" | "assistant",
        content: m.content,
      })),
    ];

    // If this is the first message, search for relevant tours to inject
    let tourContext = "";
    if (chatHistory.length === 0 && messages.length > 0) {
      const lastMsg = messages[messages.length - 1].content.toLowerCase();

      // Simple keyword-based context injection
      if (
        lastMsg.includes("tour") ||
        lastMsg.includes("trip") ||
        lastMsg.includes("visit") ||
        lastMsg.includes("travel") ||
        lastMsg.includes("book")
      ) {
        const { data: tours } = await supabase
          .from("tours")
          .select("slug, title, type, duration_days, price_per_person_usd, base_price_usd, regions, travel_style")
          .eq("is_published", true)
          .limit(12);

        if (tours && tours.length > 0) {
          tourContext = `\n\n---\nAvailable tours on PlanVietnam.com:\n${tours
            .map(
              (t: any) =>
                `- ${t.title} (${t.type}, ${t.duration_days} days, $${t.price_per_person_usd || t.base_price_usd}/${t.type === "group" ? "person" : "group"}): regions [${t.regions?.join(", ")}], styles [${t.travel_style?.join(", ")}]`
            )
            .join("\n")}`;
        }
      }
    }

    // Call Anthropic API
    const anthropic = getAnthropicClient();
    const response = await anthropic.messages.create({
      model: "claude-sonnet-4-5-20250929",
      max_tokens: 2048,
      system: SYSTEM_PROMPT + contextNote + tourContext,
      messages: anthropicMessages,
      tools: CHAT_TOOLS,
    });

    // Handle tool calls
    let reply = "";
    const toolResults: any[] = [];

    for (const block of response.content) {
      if (block.type === "text") {
        reply += block.text;
      } else if (block.type === "tool_use") {
        const result = await handleToolCall(block, supabase);
        toolResults.push({ tool: block.name, input: block.input, result });
        reply += formatToolResult(block.name, result);
      }
    }

    // If no reply from tool use, use text
    if (!reply && response.content.length > 0) {
      const textBlock = response.content.find((b) => b.type === "text");
      if (textBlock && "text" in textBlock) {
        reply = textBlock.text;
      }
    }

    // Save to Supabase
    const updatedHistory = [
      ...chatHistory,
      ...messages.map((m) => ({ role: m.role, content: m.content })),
      { role: "assistant" as const, content: reply },
    ];

    if (dbSessionId) {
      await supabase
        .from("chat_sessions")
        .update({
          session_data: updatedHistory,
          last_intent: detectIntent(messages[messages.length - 1]?.content || ""),
          updated_at: new Date().toISOString(),
        })
        .eq("id", dbSessionId);
    } else {
      const { data: newSession } = await supabase
        .from("chat_sessions")
        .insert({
          session_data: updatedHistory,
          last_intent: detectIntent(messages[messages.length - 1]?.content || ""),
        })
        .select("id")
        .single();

      if (newSession) {
        dbSessionId = newSession.id;
      }
    }

    return NextResponse.json({
      reply,
      sessionId: dbSessionId,
      toolResults: toolResults.length > 0 ? toolResults : undefined,
    });
  } catch (error: any) {
    console.error("AI Chat error:", error);
    return NextResponse.json(
      { error: error.message || "Internal server error" },
      { status: 500 }
    );
  }
}

async function handleToolCall(
  toolUse: any,
  supabase: ReturnType<typeof createServiceClient>
): Promise<any> {
  switch (toolUse.name) {
    case "search_tours": {
      const { tour_type, duration_min, duration_max, regions, budget_per_person_max_usd } =
        toolUse.input || {};
      let query = supabase.from("tours").select("slug, title, type, duration_days, price_per_person_usd, base_price_usd, regions, travel_style, highlights").eq("is_published", true);

      if (tour_type && tour_type !== "any") query = query.eq("type", tour_type);
      if (duration_min) query = query.gte("duration_days", duration_min);
      if (duration_max) query = query.lte("duration_days", duration_max);
      if (regions?.length) query = query.overlaps("regions", regions);
      if (budget_per_person_max_usd) {
        query = query.or(
          `price_per_person_usd.lte.${budget_per_person_max_usd},base_price_usd.lte.${budget_per_person_max_usd}`
        );
      }

      const { data, error } = await query.limit(5);
      if (error) return { error: error.message };
      return { tours: data || [], count: data?.length || 0 };
    }

    case "get_visa_info": {
      const { nationality } = toolUse.input || {};
      const { data } = await supabase
        .from("visa_guides")
        .select("*")
        .ilike("nationality", `%${nationality}%`)
        .single();

      if (!data) {
        return {
          message: "I don't have specific visa data for that nationality yet. However, most nationalities can get a 45-day Vietnam e-visa for $25 at https://evisa.xuatnhapcanh.gov.vn.",
          visa_required: true,
          e_visa_available: true,
        };
      }
      return data;
    }

    case "check_tour_availability": {
      const { tour_id, desired_month } = toolUse.input || {};
      const { data } = await supabase
        .from("tour_departures")
        .select("*")
        .eq("tour_id", tour_id)
        .gte("departure_date", `${new Date().getFullYear()}-${String(desired_month || 1).padStart(2, "0")}-01`)
        .eq("status", "open")
        .order("departure_date")
        .limit(5);

      return { departures: data || [], count: data?.length || 0 };
    }

    case "create_itinerary": {
      return {
        message: "Itinerary creation will be handled by the dedicated AI itinerary builder. Head to /plan/chat to create your personalized Vietnam itinerary!",
        redirect: "/plan/chat",
      };
    }

    default:
      return { message: "Unknown tool" };
  }
}

function formatToolResult(toolName: string, result: any): string {
  if (result?.error) return `\n\nI had trouble with that. ${result.error}`;

  switch (toolName) {
    case "search_tours": {
      const tours = result?.tours || [];
      if (tours.length === 0) return "\n\nI couldn't find any tours matching those criteria. Try adjusting your filters!";
      return `\n\nHere are ${tours.length} tours that match:\n${tours
        .map(
          (t: any) =>
            `- **${t.title}** (${t.type}, ${t.duration_days} days, $${t.price_per_person_usd || t.base_price_usd}/${t.type === "group" ? "person" : "group"}) → [View tour](/tours/${t.slug})`
        )
        .join("\n")}`;
    }

    case "get_visa_info": {
      if (result?.visa_free_days) {
        return `\n\n**Visa for ${result.country_name}:** ${result.visa_free_days}-day visa-free entry. Enjoy your trip!`;
      }
      return `\n\n**Visa info:** ${result?.message || "E-visa available for $25. Apply at evisa.xuatnhapcanh.gov.vn."}`;
    }

    case "check_tour_availability": {
      const departures = result?.departures || [];
      if (departures.length === 0) return "\n\nNo departures found for that month.";
      return `\n\nAvailable departures:\n${departures
        .map((d: any) => `- ${d.departure_date}: ${d.slots_available} spots left`)
        .join("\n")}`;
    }

    default:
      return result?.message || "";
  }
}

function detectIntent(message: string): string {
  const lower = message.toLowerCase();
  if (lower.includes("visa")) return "visa";
  if (lower.includes("plan") || lower.includes("itinerary")) return "planning";
  if (lower.includes("book") || lower.includes("reserve")) return "booking";
  return "general";
}
