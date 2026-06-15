import { NextRequest, NextResponse } from "next/server";
import { getAnthropicClient } from "@/lib/anthropic/client";
import { ITINERARY_PROMPT } from "@/lib/anthropic/prompts";
import { createServiceClient } from "@/lib/supabase/server";
import type { ItineraryData } from "@/types/itinerary";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      duration_days,
      regions,
      travel_style,
      budget_tier,
      group_size,
      group_type,
      special_needs,
      user_id,
    } = body;

    if (!duration_days || !regions?.length || !budget_tier) {
      return NextResponse.json(
        { error: "Missing required fields: duration_days, regions, budget_tier" },
        { status: 400 }
      );
    }

    const userPrompt = `Create a detailed ${duration_days}-day Vietnam itinerary.

Requirements:
- Regions to visit: ${regions.join(", ")}
- Travel style: ${travel_style?.join(", ") || "cultural"}
- Budget tier: ${budget_tier}
- Group size: ${group_size || 2} people (${group_type || "couple"})
${special_needs ? `- Special needs: ${special_needs}` : ""}

Generate the full itinerary as clean JSON matching this structure:
{
  "title": "catchy itinerary title",
  "summary": "2-3 sentence overview",
  "total_budget_estimate_usd": {
    "budget": number,
    "midrange": number,
    "luxury": number
  },
  "days": [
    {
      "day_number": 1,
      "location": "Hanoi",
      "title": "Arrival & Old Quarter",
      "description": "Detailed day description",
      "activities": [
        {
          "time": "08:00",
          "activity": "Activity description",
          "duration_hours": 2,
          "cost_usd": 15,
          "notes": "Optional note",
          "map_coordinates": [21.0278, 105.8342]
        }
      ],
      "accommodation_suggestion": {
        "budget": "Hotel name (budget)",
        "midrange": "Hotel name (midrange)",
        "luxury": "Hotel name (luxury)"
      },
      "meals": {
        "breakfast": "Suggestion",
        "lunch": "Suggestion",
        "dinner": "Suggestion"
      },
      "transport": "Transport method"
    }
  ],
  "recommended_tours": ["tour-slug-1", "tour-slug-2"],
  "tips": ["tip 1", "tip 2"],
  "packing_suggestions": ["item 1", "item 2"]
}

Make it realistic, specific, and practical. Include real Vietnamese dish names, real locations, realistic prices.`;

    const anthropic = getAnthropicClient();
    const response = await anthropic.messages.create({
      model: "claude-sonnet-4-5-20250929",
      max_tokens: 4096,
      system: ITINERARY_PROMPT,
      messages: [{ role: "user", content: userPrompt }],
    });

    const text = response.content
      .filter((b) => b.type === "text")
      .map((b) => ("text" in b ? b.text : ""))
      .join("");

    // Extract JSON from response (may be wrapped in markdown code block)
    let jsonStr = text;
    const jsonMatch = text.match(/```(?:json)?\s*([\s\S]*?)```/);
    if (jsonMatch) {
      jsonStr = jsonMatch[1].trim();
    }

    let itineraryData: ItineraryData;
    try {
      itineraryData = JSON.parse(jsonStr);
    } catch {
      return NextResponse.json(
        { error: "Failed to parse AI response as JSON", raw: text },
        { status: 500 }
      );
    }

    // Match recommended tours to actual tour slugs from DB
    const supabase = createServiceClient();
    const { data: tours } = await supabase
      .from("tours")
      .select("slug, title")
      .eq("is_published", true);

    if (tours) {
      itineraryData.recommended_tours = itineraryData.recommended_tours
        .map((slug) => {
          const match = tours.find(
            (t: any) =>
              t.slug.includes(slug.replace(/[^a-z0-9-]/g, "").slice(0, 10)) ||
              t.title.toLowerCase().includes(slug.toLowerCase())
          );
          return match?.slug || null;
        })
        .filter(Boolean) as string[];
    }

    // Save to Supabase
    const { data: saved, error } = await supabase
      .from("itineraries")
      .insert({
        user_id: user_id || null,
        title: itineraryData.title,
        duration_days,
        regions,
        travel_style: travel_style || [],
        budget_tier,
        group_size: group_size || 2,
        itinerary_data: itineraryData,
        linked_tours: itineraryData.recommended_tours,
        is_public: !user_id,
      })
      .select("id, share_token")
      .single();

    if (error) {
      console.error("Save itinerary error:", error);
      return NextResponse.json({
        itinerary_data: itineraryData,
        share_token: null,
        error: "Generated but failed to save",
      });
    }

    return NextResponse.json({
      itinerary_id: saved.id,
      share_token: saved.share_token,
      itinerary_data: itineraryData,
    });
  } catch (error: any) {
    console.error("Itinerary API error:", error);
    return NextResponse.json(
      { error: error.message || "Internal server error" },
      { status: 500 }
    );
  }
}
