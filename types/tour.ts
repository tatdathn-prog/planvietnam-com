export type TourType = "group" | "private";
export type Difficulty = "easy" | "moderate" | "challenging";
export type TravelStyle = "cultural" | "adventure" | "foodie" | "relaxation" | "photography";
export type Region = "north" | "central" | "south";
export type TourStatus = "open" | "filling" | "full" | "cancelled";

export interface Tour {
  id: string;
  slug: string;
  title: string;
  type: TourType;
  duration_days: number;
  regions: Region[];
  highlights: string[];
  inclusions: string[];
  exclusions: string[];
  min_group_size: number;
  max_group_size: number | null;
  base_price_usd: number;
  price_per_person_usd: number;
  difficulty: Difficulty;
  travel_style: TravelStyle[];
  thumbnail_url: string | null;
  gallery_urls: string[];
  meta_title: string | null;
  meta_description: string | null;
  seo_content: string | null;
  is_published: boolean;
  created_at: string;
  updated_at: string;
}

export interface TourDeparture {
  id: string;
  tour_id: string;
  departure_date: string;
  slots_total: number;
  slots_available: number;
  price_override_usd: number | null;
  status: TourStatus;
}

export interface TourFilters {
  type?: TourType;
  duration_min?: number;
  duration_max?: number;
  regions?: Region[];
  travel_style?: TravelStyle[];
  budget_max?: number;
  difficulty?: Difficulty;
  month?: number;
}
