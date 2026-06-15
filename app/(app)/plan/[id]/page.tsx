import { Metadata } from "next";
import { notFound } from "next/navigation";
import { createServiceClient } from "@/lib/supabase/server";
import { DayCard } from "@/components/itinerary/DayCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import type { ItineraryData } from "@/types/itinerary";

interface PageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const supabase = createServiceClient();
  const { data } = await supabase
    .from("itineraries")
    .select("title")
    .eq("share_token", id)
    .single();

  return {
    title: data?.title ? `${data.title} | PlanVietnam.com` : "Shared Itinerary",
    description: "Check out this Vietnam travel itinerary created with AI on PlanVietnam.com",
  };
}

export default async function SharedItineraryPage({ params }: PageProps) {
  const { id } = await params;
  const supabase = createServiceClient();
  const { data: itinerary } = await supabase
    .from("itineraries")
    .select("*")
    .eq("share_token", id)
    .single();

  if (!itinerary) notFound();

  const data = itinerary.itinerary_data as ItineraryData;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8 max-w-3xl">
        <div className="bg-white rounded-2xl shadow-sm p-6 md:p-8">
          <h1 className="text-2xl md:text-3xl font-bold mb-2">{data.title}</h1>
          <p className="text-gray-600 mb-6">{data.summary}</p>

          <div className="flex flex-wrap gap-3 mb-8">
            <Badge variant="secondary">{itinerary.duration_days} days</Badge>
            <Badge variant="outline">{itinerary.budget_tier}</Badge>
            {itinerary.regions?.map((r: string) => (
              <Badge key={r} variant="outline">{r}</Badge>
            ))}
          </div>

          <div className="space-y-4 mb-8">
            {data.days.map((day) => (
              <DayCard key={day.day_number} day={day} isExpanded />
            ))}
          </div>

          {data.recommended_tours.length > 0 && (
            <div className="mb-8">
              <h3 className="font-semibold text-lg mb-3">Recommended Tours</h3>
              <div className="grid gap-2">
                {data.recommended_tours.map((slug) => (
                  <Link
                    key={slug}
                    href={`/tours/${slug}`}
                    className="text-primary hover:underline text-sm"
                  >
                    View {slug.replace(/-/g, " ")} →
                  </Link>
                ))}
              </div>
            </div>
          )}

          {data.tips.length > 0 && (
            <div className="bg-yellow-50 rounded-xl p-4 mb-8">
              <h3 className="font-semibold mb-2">Travel Tips</h3>
              {data.tips.map((tip, i) => (
                <p key={i} className="text-sm text-gray-700 mb-1">
                  💡 {tip}
                </p>
              ))}
            </div>
          )}

          <div className="text-center pt-8 border-t">
            <p className="text-gray-600 mb-4">
              Want your own personalized itinerary?
            </p>
            <Link href="/plan/chat">
              <Button size="lg">Plan Your Trip with AI</Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
