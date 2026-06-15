import type Anthropic from "@anthropic-ai/sdk";

export const CHAT_TOOLS: Anthropic.Messages.Tool[] = [
  {
    name: "search_tours",
    description: "Search available tours based on filters",
    input_schema: {
      type: "object",
      properties: {
        tour_type: {
          type: "string",
          enum: ["group", "private", "any"],
          description: "Type of tour",
        },
        duration_min: {
          type: "integer",
          description: "Minimum duration in days",
        },
        duration_max: {
          type: "integer",
          description: "Maximum duration in days",
        },
        regions: {
          type: "array",
          items: { type: "string" },
          description: "Regions: north, central, south",
        },
        travel_style: {
          type: "array",
          items: { type: "string" },
          description: "Travel styles: cultural, adventure, foodie, relaxation, photography",
        },
        budget_per_person_max_usd: {
          type: "number",
          description: "Maximum budget per person in USD",
        },
        group_size: {
          type: "integer",
          description: "Number of travelers",
        },
      },
    },
  },
  {
    name: "create_itinerary",
    description: "Generate a day-by-day itinerary and save it",
    input_schema: {
      type: "object",
      properties: {
        duration_days: { type: "integer", description: "Number of days" },
        regions: {
          type: "array",
          items: { type: "string" },
          description: "Regions to visit",
        },
        travel_style: {
          type: "array",
          items: { type: "string" },
          description: "Travel styles",
        },
        budget_tier: {
          type: "string",
          enum: ["budget", "midrange", "luxury"],
          description: "Budget level",
        },
        group_size: { type: "integer", description: "Number of travelers" },
        special_interests: {
          type: "string",
          description: "Special interests or needs",
        },
      },
      required: ["duration_days", "regions", "budget_tier"],
    },
  },
  {
    name: "get_visa_info",
    description: "Get visa requirements for a specific nationality",
    input_schema: {
      type: "object",
      properties: {
        nationality: {
          type: "string",
          description: "Nationality (e.g., american, british, australian)",
        },
      },
      required: ["nationality"],
    },
  },
  {
    name: "check_tour_availability",
    description: "Check available departure dates for a specific tour",
    input_schema: {
      type: "object",
      properties: {
        tour_id: { type: "string", description: "Tour ID" },
        desired_month: { type: "integer", description: "Month (1-12)" },
        group_size: { type: "integer", description: "Number of travelers" },
      },
    },
  },
];
