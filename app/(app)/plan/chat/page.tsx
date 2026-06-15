"use client";

import { useState, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { DayCard } from "@/components/itinerary/DayCard";
import { TourCard } from "@/components/tours/TourCard";
import {
  Send,
  Sparkles,
  Loader2,
  Map as MapIcon,
  Share2,
  Download,
  DollarSign,
} from "lucide-react";
import type { ItineraryData } from "@/types/itinerary";

interface Message {
  role: "user" | "assistant";
  content: string;
}

const STEPS = [
  { key: "duration", question: "How many days are you planning?", example: "e.g. 7 or 10" },
  { key: "regions", question: "Which regions interest you?", example: "North, Central, South" },
  { key: "style", question: "What's your travel style?", example: "Cultural, adventure, foodie..." },
  { key: "budget", question: "What's your budget level?", example: "Budget, mid-range, or luxury" },
];

export default function PlanChatPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [itinerary, setItinerary] = useState<ItineraryData | null>(null);
  const [expandedDay, setExpandedDay] = useState<number | null>(1);
  const [shareToken, setShareToken] = useState<string | null>(null);

  const sendMessage = useCallback(async (text: string) => {
    if (!text.trim() || loading) return;
    const userMsg: Message = { role: "user", content: text };
    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setInput("");
    setLoading(true);

    try {
      // Extract itinerary params from conversation
      const durationMatch = text.match(/(\d+)\s*(?:day|d)/i);
      const regions = text.match(/north|central|south/gi);
      const styleMatch = text.match(/cultural|adventure|foodie|relaxation|photography/gi);
      const budgetMatch = text.match(/budget|mid[-\s]?range|luxury/i);

      const hasParams = durationMatch && regions?.length && budgetMatch;

      if (hasParams) {
        const res = await fetch("/api/ai/itinerary", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            duration_days: parseInt(durationMatch![0]),
            regions: [...new Set(regions!.map((r) => r.toLowerCase()))],
            travel_style: styleMatch
              ? [...new Set(styleMatch.map((s) => s.toLowerCase()))]
              : ["cultural"],
            budget_tier: budgetMatch![0].toLowerCase().replace("-", ""),
            group_size: 2,
          }),
        });

        const data = await res.json();
        if (data.itinerary_data) {
          setItinerary(data.itinerary_data);
          setShareToken(data.share_token);
          setMessages([
            ...newMessages,
            {
              role: "assistant",
              content: `✅ Your **${data.itinerary_data.duration_days || durationMatch![0]}-day itinerary** is ready! Check the preview on the right. \n\n💡 You can share this itinerary with the link or download it as PDF.`,
            },
          ]);
        } else {
          setMessages([
            ...newMessages,
            {
              role: "assistant",
              content: "I had trouble generating your itinerary. Could you provide a few more details? How many days, which regions (north/central/south), and your budget level?",
            },
          ]);
        }
      } else {
        // Guide through the steps
        const missing = [];
        if (!durationMatch) missing.push("number of days");
        if (!regions?.length) missing.push("regions (north, central, south)");
        if (!budgetMatch) missing.push("budget level (budget, mid-range, luxury)");

        setMessages([
          ...newMessages,
          {
            role: "assistant",
            content: `To create your perfect itinerary, I still need: ${missing.join(", ")}.\n\nFor example: "I want a 10-day trip to central and south Vietnam with a mid-range budget"`,
          },
        ]);
      }
    } catch {
      setMessages([
        ...newMessages,
        { role: "assistant", content: "Sorry, something went wrong. Please try again." },
      ]);
    } finally {
      setLoading(false);
    }
  }, [messages, loading]);

  return (
    <div className="flex h-[calc(100vh-64px)]">
      {/* LEFT: Chat Panel */}
      <div className="w-full lg:w-[420px] lg:min-w-[380px] border-r flex flex-col bg-white">
        <div className="p-4 border-b bg-primary/5">
          <h2 className="font-bold flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-primary" />
            AI Itinerary Builder
          </h2>
          <p className="text-xs text-gray-500 mt-1">
            Tell me your preferences and I&apos;ll create your perfect Vietnam itinerary.
          </p>
        </div>

        <ScrollArea className="flex-1 p-4">
          {messages.length === 0 ? (
            <div className="space-y-4">
              <p className="text-sm text-gray-600">
                👋 I&apos;ll guide you through planning your trip. Just tell me:
              </p>
              {STEPS.map((step) => (
                <div
                  key={step.key}
                  className="p-3 rounded-lg border border-gray-200"
                >
                  <p className="text-sm font-medium">{step.question}</p>
                  <p className="text-xs text-gray-400">{step.example}</p>
                </div>
              ))}
              <p className="text-sm text-primary font-medium">
                Try: &ldquo;Plan a 7-day trip to north Vietnam on a mid-range
                budget for 2 people&rdquo;
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {messages.map((msg, i) => (
                <div
                  key={i}
                  className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm ${
                      msg.role === "user"
                        ? "bg-primary text-white rounded-br-md"
                        : "bg-gray-100 text-gray-800 rounded-bl-md"
                    }`}
                  >
                    {msg.content}
                  </div>
                </div>
              ))}
              {loading && (
                <div className="flex items-center gap-2 text-sm text-gray-500">
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Generating your itinerary...
                </div>
              )}
            </div>
          )}
        </ScrollArea>

        <div className="p-3 border-t">
          <div className="flex gap-2">
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  sendMessage(input);
                }
              }}
              placeholder='e.g. "10 days central Vietnam mid-range"'
              className="text-sm h-9"
              disabled={loading}
            />
            <Button
              size="icon"
              className="h-9 w-9 shrink-0"
              onClick={() => sendMessage(input)}
              disabled={loading || !input.trim()}
            >
              <Send className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* RIGHT: Preview Panel */}
      <div className="hidden lg:flex flex-1 flex-col bg-gray-50">
        {!itinerary ? (
          <div className="flex-1 flex items-center justify-center text-gray-400">
            <div className="text-center">
              <MapIcon className="h-16 w-16 mx-auto mb-4 opacity-30" />
              <p className="text-lg font-medium">Your itinerary will appear here</p>
              <p className="text-sm mt-1">
                Chat with the AI on the left to get started
              </p>
            </div>
          </div>
        ) : (
          <div className="flex flex-col h-full">
            {/* Header */}
            <div className="p-4 bg-white border-b flex items-center justify-between">
              <div>
                <h2 className="font-bold text-lg">{itinerary.title}</h2>
                <p className="text-sm text-gray-500">{itinerary.summary}</p>
              </div>
              <div className="flex gap-2">
                {shareToken && (
                  <Button variant="outline" size="sm" className="gap-1">
                    <Share2 className="h-3 w-3" />
                    Share
                  </Button>
                )}
                <Button variant="outline" size="sm" className="gap-1">
                  <Download className="h-3 w-3" />
                  PDF
                </Button>
              </div>
            </div>

            {/* Budget Bar */}
            <div className="px-4 py-3 bg-white border-b">
              <div className="flex items-center justify-between text-sm">
                <span className="flex items-center gap-1 text-gray-600">
                  <DollarSign className="h-4 w-4" />
                  Estimated Budget (per person)
                </span>
                <div className="flex gap-4">
                  <Badge variant="outline">
                    Budget: ${itinerary.total_budget_estimate_usd.budget}
                  </Badge>
                  <Badge variant="secondary">
                    Mid-range: ${itinerary.total_budget_estimate_usd.midrange}
                  </Badge>
                  <Badge variant="outline">
                    Luxury: ${itinerary.total_budget_estimate_usd.luxury}
                  </Badge>
                </div>
              </div>
            </div>

            {/* Tabs */}
            <Tabs defaultValue="days" className="flex-1 flex flex-col">
              <TabsList className="justify-start px-4 bg-white border-b rounded-none">
                <TabsTrigger value="days">Day by Day</TabsTrigger>
                <TabsTrigger value="tours">Tours</TabsTrigger>
                <TabsTrigger value="tips">Tips</TabsTrigger>
              </TabsList>

              <TabsContent value="days" className="flex-1 p-4 overflow-auto">
                <div className="space-y-3 max-w-2xl mx-auto">
                  {itinerary.days.map((day) => (
                    <DayCard
                      key={day.day_number}
                      day={day}
                      isExpanded={expandedDay === day.day_number}
                      onToggle={() =>
                        setExpandedDay(
                          expandedDay === day.day_number ? null : day.day_number
                        )
                      }
                    />
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="tours" className="flex-1 p-4 overflow-auto">
                <div className="max-w-2xl mx-auto">
                  <h3 className="font-semibold mb-3">
                    Recommended Tours for This Itinerary
                  </h3>
                  {itinerary.recommended_tours.length > 0 ? (
                    <div className="grid gap-4">
                      {itinerary.recommended_tours.map((slug) => (
                        <div key={slug} className="text-sm text-gray-500">
                          <a
                            href={`/tours/${slug}`}
                            className="text-primary hover:underline"
                          >
                            View {slug.replace(/-/g, " ")} →
                          </a>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-sm text-gray-400">
                      No matching tours found.
                    </p>
                  )}
                </div>
              </TabsContent>

              <TabsContent value="tips" className="flex-1 p-4 overflow-auto">
                <div className="max-w-2xl mx-auto space-y-4">
                  {itinerary.tips.map((tip, i) => (
                    <div
                      key={i}
                      className="flex items-start gap-3 p-3 bg-white rounded-lg"
                    >
                      <span className="text-primary font-bold">💡</span>
                      <p className="text-sm text-gray-700">{tip}</p>
                    </div>
                  ))}
                  {itinerary.packing_suggestions.length > 0 && (
                    <div className="mt-6">
                      <h3 className="font-semibold mb-3">Packing List</h3>
                      <div className="grid grid-cols-2 gap-2">
                        {itinerary.packing_suggestions.map((item, i) => (
                          <div
                            key={i}
                            className="flex items-center gap-2 text-sm text-gray-600 bg-white p-2 rounded"
                          >
                            ✅ {item}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </TabsContent>
            </Tabs>
          </div>
        )}
      </div>

      {/* Mobile: show in tabs */}
      <div className="lg:hidden flex-1">
        {itinerary && (
          <Tabs defaultValue="days" className="h-full flex flex-col">
            <TabsList className="justify-center">
              <TabsTrigger value="days">Days</TabsTrigger>
              <TabsTrigger value="tours">Tours</TabsTrigger>
              <TabsTrigger value="tips">Tips</TabsTrigger>
            </TabsList>
            <TabsContent value="days" className="flex-1 p-4 overflow-auto">
              <div className="space-y-3">
                {itinerary.days.map((day) => (
                  <DayCard
                    key={day.day_number}
                    day={day}
                    isExpanded={expandedDay === day.day_number}
                    onToggle={() =>
                      setExpandedDay(
                        expandedDay === day.day_number ? null : day.day_number
                      )
                    }
                  />
                ))}
              </div>
            </TabsContent>
            <TabsContent value="tours" className="flex-1 p-4">
              <p className="text-sm">Recommended tours will appear here.</p>
            </TabsContent>
            <TabsContent value="tips" className="flex-1 p-4">
              {itinerary.tips.map((tip, i) => (
                <p key={i} className="text-sm mb-2">
                  💡 {tip}
                </p>
              ))}
            </TabsContent>
          </Tabs>
        )}
      </div>
    </div>
  );
}
