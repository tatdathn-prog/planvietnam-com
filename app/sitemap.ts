import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://planvietnam.com";

  const staticPages = [
    { url: baseUrl, priority: 1, changeFrequency: "weekly" as const },
    { url: `${baseUrl}/tours`, priority: 0.9, changeFrequency: "daily" as const },
    { url: `${baseUrl}/tours/group`, priority: 0.9, changeFrequency: "daily" as const },
    { url: `${baseUrl}/tours/private`, priority: 0.9, changeFrequency: "daily" as const },
    { url: `${baseUrl}/tours/compare`, priority: 0.7, changeFrequency: "monthly" as const },
    { url: `${baseUrl}/plan/chat`, priority: 0.8, changeFrequency: "weekly" as const },
    { url: `${baseUrl}/blog`, priority: 0.7, changeFrequency: "weekly" as const },
    { url: `${baseUrl}/guides/best-time-to-visit`, priority: 0.8, changeFrequency: "monthly" as const },
    { url: `${baseUrl}/about`, priority: 0.5, changeFrequency: "monthly" as const },
    { url: `${baseUrl}/contact`, priority: 0.5, changeFrequency: "monthly" as const },
  ];

  // Tour pages
  const tours = [
    "classic-vietnam-discovery-10-days",
    "northern-highlights-7-days",
    "ha-long-bay-hanoi-4-days",
    "central-vietnam-explorer-5-days",
    "southern-vietnam-mekong-6-days",
    "vietnam-complete-journey-14-days",
    "vietnam-family-adventure-12-days",
    "honeymoon-vietnam-8-days",
    "north-vietnam-trekking-7-days",
    "foodie-vietnam-tour-9-days",
    "photography-vietnam-12-days",
    "custom-vietnam-tour",
  ];

  const itineraryTemplates = [
    "7-days-vietnam",
    "10-days-vietnam",
    "14-days-vietnam",
  ];

  const visaNationalities = [
    "united-states", "united-kingdom", "australia", "canada", "france",
    "germany", "south-korea", "japan", "singapore", "india",
  ];

  const tourPages = tours.map((slug) => ({
    url: `${baseUrl}/tours/${slug}`,
    priority: 0.9,
    changeFrequency: "weekly" as const,
  }));

  const itineraryPages = itineraryTemplates.map((slug) => ({
    url: `${baseUrl}/guides/itinerary/${slug}`,
    priority: 0.8,
    changeFrequency: "monthly" as const,
  }));

  const visaPages = visaNationalities.map((nat) => ({
    url: `${baseUrl}/guides/visa/${nat}`,
    priority: 0.8,
    changeFrequency: "monthly" as const,
  }));

  return [...staticPages, ...tourPages, ...itineraryPages, ...visaPages];
}
