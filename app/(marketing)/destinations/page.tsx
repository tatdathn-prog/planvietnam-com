import { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Vietnam Destinations — North, Central & South",
  description: "Discover Vietnam's most beautiful destinations. From Hanoi's ancient streets to Phu Quoc's tropical beaches.",
};

const DESTINATIONS = [
  {
    slug: "hanoi",
    name: "Hanoi",
    region: "North",
    description: "Thousand-year-old capital where ancient temples meet buzzing street life and world-famous cuisine.",
    accent: "bg-clay/10 text-clay",
  },
  {
    slug: "ha-long-bay",
    name: "Ha Long Bay",
    region: "North",
    description: "UNESCO heritage site with emerald waters, thousands of limestone islands, and overnight cruises.",
    accent: "bg-clay/10 text-clay",
  },
  {
    slug: "sapa",
    name: "Sapa",
    region: "North",
    description: "Mountain paradise with terraced rice fields, ethnic minority villages, and epic trekking routes.",
    accent: "bg-clay/10 text-clay",
  },
  {
    slug: "ninh-binh",
    name: "Ninh Binh",
    region: "North",
    description: "Dramatic limestone cliffs rising from rivers and rice paddies — Vietnam's inland Ha Long Bay.",
    accent: "bg-clay/10 text-clay",
  },
  {
    slug: "hoi-an",
    name: "Hoi An",
    region: "Central",
    description: "Ancient lantern-lit trading port with tailor shops, incredible street food, and timeless charm.",
    accent: "bg-sage/10 text-sage",
  },
  {
    slug: "da-nang",
    name: "Da Nang",
    region: "Central",
    description: "Modern coastal city with the Golden Bridge, pristine beaches, and dynamic nightlife scene.",
    accent: "bg-sage/10 text-sage",
  },
  {
    slug: "hue",
    name: "Hue",
    region: "Central",
    description: "Former imperial capital with the Forbidden Purple City, royal tombs, and authentic royal cuisine.",
    accent: "bg-sage/10 text-sage",
  },
  {
    slug: "ho-chi-minh-city",
    name: "Ho Chi Minh City",
    region: "South",
    description: "Vietnam's dynamic southern hub — history, rooftop bars, and unbeatable street food energy.",
    accent: "bg-blue-50 text-blue-600",
  },
  {
    slug: "mekong-delta",
    name: "Mekong Delta",
    region: "South",
    description: "The rice bowl of Vietnam — floating markets, lush orchards, and timeless river life.",
    accent: "bg-blue-50 text-blue-600",
  },
  {
    slug: "phu-quoc",
    name: "Phu Quoc",
    region: "South",
    description: "Tropical island paradise with white sand beaches, world-class seafood, and stunning sunsets.",
    accent: "bg-blue-50 text-blue-600",
  },
];

export default function DestinationsPage() {
  return (
    <div className="pt-32 pb-24">
      <div className="max-w-5xl mx-auto px-4">
        <div className="text-center mb-16">
          <span className="eyebrow inline-block mb-4 text-clay">Explore</span>
          <h1 className="font-heading text-4xl md:text-6xl font-bold text-espresso mb-3">
            Vietnam Destinations
          </h1>
          <p className="text-espresso/40 text-lg max-w-xl mx-auto">
            From misty northern mountains to southern tropical islands — discover every corner of Vietnam.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 max-w-6xl mx-auto">
          {DESTINATIONS.map((dest, i) => (
            <Link
              key={dest.slug}
              href={`/destinations/${dest.slug}`}
              className="group glass-card rounded-2xl p-6 hover:shadow-lg transition-all duration-500"
              style={{ transitionDelay: `${i * 50}ms` }}
            >
              <span className={`eyebrow inline-block rounded-full px-2.5 py-0.5 ${dest.accent} mb-3`}>
                {dest.region}
              </span>
              <h3 className="font-heading text-xl font-bold text-espresso mb-2 group-hover:text-clay transition-colors">
                {dest.name}
              </h3>
              <p className="text-espresso/45 text-sm leading-relaxed mb-4">
                {dest.description}
              </p>
              <span className="text-xs font-medium text-espresso/30 flex items-center gap-1 group-hover:text-clay transition-colors">
                Explore <ArrowRight className="h-3 w-3 btn-icon" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
