import { createServiceClient } from "@/lib/supabase/server";

export interface Destination {
  id: string;
  slug: string;
  name: string;
  region: string;
  short_description: string | null;
  long_description: string | null;
  thumbnail_url: string | null;
  lat: number | null;
  lng: number | null;
  meta_title: string | null;
  meta_description: string | null;
}

export async function getAllDestinations(): Promise<Destination[]> {
  const supabase = createServiceClient();
  const { data, error } = await supabase
    .from("destinations")
    .select("*")
    .order("name");

  if (error) throw error;
  return data as Destination[];
}

export async function getDestinationBySlug(
  slug: string
): Promise<Destination | null> {
  const supabase = createServiceClient();
  const { data, error } = await supabase
    .from("destinations")
    .select("*")
    .eq("slug", slug)
    .single();

  if (error) return null;
  return data as Destination;
}
