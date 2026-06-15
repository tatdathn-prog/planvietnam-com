import { createServiceClient } from "@/lib/supabase/server";
import type { Itinerary } from "@/types/itinerary";

export async function saveItinerary(data: {
  user_id?: string;
  title?: string;
  duration_days: number;
  regions: string[];
  travel_style: string[];
  budget_tier: string;
  group_size: number;
  itinerary_data: any;
  linked_tours?: string[];
  is_public?: boolean;
}): Promise<Itinerary> {
  const supabase = createServiceClient();
  const { data: itinerary, error } = await supabase
    .from("itineraries")
    .insert({
      user_id: data.user_id || null,
      title: data.title || null,
      duration_days: data.duration_days,
      regions: data.regions,
      travel_style: data.travel_style,
      budget_tier: data.budget_tier,
      group_size: data.group_size,
      itinerary_data: data.itinerary_data,
      linked_tours: data.linked_tours || [],
      is_public: data.is_public || false,
    })
    .select()
    .single();

  if (error) throw error;
  return itinerary as Itinerary;
}

export async function getUserItineraries(
  userId: string
): Promise<Itinerary[]> {
  const supabase = createServiceClient();
  const { data, error } = await supabase
    .from("itineraries")
    .select("*")
    .eq("user_id", userId)
    .order("created_at", { ascending: false });

  if (error) throw error;
  return data as Itinerary[];
}

export async function getItineraryByShareToken(
  token: string
): Promise<Itinerary | null> {
  const supabase = createServiceClient();
  const { data, error } = await supabase
    .from("itineraries")
    .select("*")
    .eq("share_token", token)
    .single();

  if (error) return null;
  return data as Itinerary;
}
