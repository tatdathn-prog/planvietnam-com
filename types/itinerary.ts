import type { TravelStyle, Region } from "./tour";

export type BudgetTier = "budget" | "midrange" | "luxury";
export type GroupType = "solo" | "couple" | "family" | "friends";

export interface ItineraryRequest {
  duration_days: number;
  regions: Region[];
  travel_style: TravelStyle[];
  budget_tier: BudgetTier;
  group_size: number;
  group_type: GroupType;
  special_needs?: string;
  departure_city: string;
  arrival_city?: string;
}

export interface Activity {
  time: string;
  activity: string;
  duration_hours: number;
  cost_usd?: number;
  notes?: string;
  map_coordinates?: [number, number];
}

export interface AccommodationSuggestion {
  budget: string;
  midrange: string;
  luxury: string;
}

export interface Meals {
  breakfast?: string;
  lunch?: string;
  dinner?: string;
}

export interface DayPlan {
  day_number: number;
  location: string;
  title: string;
  description: string;
  activities: Activity[];
  accommodation_suggestion: AccommodationSuggestion;
  meals: Meals;
  transport: string;
}

export interface ItineraryBudget {
  budget: number;
  midrange: number;
  luxury: number;
}

export interface ItineraryData {
  title: string;
  summary: string;
  total_budget_estimate_usd: ItineraryBudget;
  days: DayPlan[];
  recommended_tours: string[];
  tips: string[];
  packing_suggestions: string[];
}

export interface Itinerary {
  id: string;
  user_id: string | null;
  share_token: string;
  title: string | null;
  duration_days: number;
  regions: Region[];
  travel_style: TravelStyle[];
  budget_tier: BudgetTier;
  group_size: number;
  itinerary_data: ItineraryData;
  linked_tours: string[];
  is_public: boolean;
  created_at: string;
}
