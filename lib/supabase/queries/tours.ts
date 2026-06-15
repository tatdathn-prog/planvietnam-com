import { createServiceClient } from "@/lib/supabase/server";
import type { Tour, TourFilters } from "@/types/tour";

export async function getAllTours(filters?: TourFilters): Promise<Tour[]> {
  const supabase = createServiceClient();
  let query = supabase.from("tours").select("*").eq("is_published", true);

  if (filters?.type) {
    query = query.eq("type", filters.type);
  }
  if (filters?.regions && filters.regions.length > 0) {
    query = query.overlaps("regions", filters.regions);
  }
  if (filters?.travel_style && filters.travel_style.length > 0) {
    query = query.overlaps("travel_style", filters.travel_style);
  }
  if (filters?.duration_min) {
    query = query.gte("duration_days", filters.duration_min);
  }
  if (filters?.duration_max) {
    query = query.lte("duration_days", filters.duration_max);
  }
  if (filters?.budget_max) {
    query = query.lte("price_per_person_usd", filters.budget_max);
  }
  if (filters?.difficulty) {
    query = query.eq("difficulty", filters.difficulty);
  }

  query = query.order("created_at", { ascending: false });

  const { data, error } = await query;
  if (error) throw error;
  return data as Tour[];
}

export async function getTourBySlug(slug: string): Promise<Tour | null> {
  const supabase = createServiceClient();
  const { data, error } = await supabase
    .from("tours")
    .select("*")
    .eq("slug", slug)
    .eq("is_published", true)
    .single();

  if (error) return null;
  return data as Tour;
}

export async function getFeaturedTours(limit = 6): Promise<Tour[]> {
  const supabase = createServiceClient();
  const { data, error } = await supabase
    .from("tours")
    .select("*")
    .eq("is_published", true)
    .order("created_at", { ascending: false })
    .limit(limit);

  if (error) throw error;
  return data as Tour[];
}

export async function searchTours(query: string): Promise<Tour[]> {
  const supabase = createServiceClient();
  const { data, error } = await supabase
    .from("tours")
    .select("*")
    .eq("is_published", true)
    .or(
      `title.ilike.%${query}%,meta_description.ilike.%${query}%,highlights.cs.{${query}}`
    )
    .limit(20);

  if (error) throw error;
  return data as Tour[];
}
