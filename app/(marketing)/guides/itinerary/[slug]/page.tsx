import { Metadata } from "next";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";

const TEMPLATES: Record<string, {
  title: string;
  days: number;
  regions: string[];
  budget: string;
  description: string;
  days_content: { title: string; location: string; description: string }[];
}> = {
  "7-days-vietnam": {
    title: "7 Days in Vietnam: The Ultimate Week-Long Itinerary",
    days: 7,
    regions: ["north"],
    budget: "$500–800",
    description: "A perfect one-week introduction to Vietnam covering Hanoi, Ha Long Bay, and Ninh Binh. Ideal for first-time visitors with limited time.",
    days_content: [
      { title: "Arrival in Hanoi", location: "Hanoi", description: "Arrive at Noi Bai Airport. Transfer to Old Quarter hotel. Evening walking tour of Hoan Kiem Lake and beer street." },
      { title: "Hanoi City Discovery", location: "Hanoi", description: "Visit Ho Chi Minh Mausoleum, Temple of Literature, and Ethnology Museum. Evening water puppet show." },
      { title: "Ha Long Bay Cruise", location: "Ha Long Bay", description: "Morning transfer to Ha Long. Board cruise boat. Kayaking, swimming, and sunset on the bay." },
      { title: "Ha Long Bay → Ninh Binh", location: "Ninh Binh", description: "Sunrise on the bay. Return to port, transfer to Ninh Binh. Visit Hoa Lu ancient capital." },
      { title: "Tam Coc Boat Ride", location: "Ninh Binh", description: "Morning boat ride through Tam Coc caves. Bike ride through rice paddies. Afternoon transfer back to Hanoi." },
      { title: "Hanoi Food & Culture", location: "Hanoi", description: "Street food tour: pho, bun cha, egg coffee. Visit Train Street and Dong Xuan Market. Cooking class." },
      { title: "Departure", location: "Hanoi", description: "Last-minute souvenir shopping. Transfer to airport. Depart Vietnam with amazing memories!" },
    ],
  },
  "10-days-vietnam": {
    title: "10 Days in Vietnam: North to South Journey",
    days: 10,
    regions: ["north", "central", "south"],
    budget: "$800–1,500",
    description: "The classic Vietnam route from Hanoi to Ho Chi Minh City covering all three regions. Perfect for travelers wanting to see the highlights.",
    days_content: [
      { title: "Arrival in Hanoi", location: "Hanoi", description: "Land at Noi Bai Airport. Transfer to Old Quarter. Evening explore and welcome dinner." },
      { title: "Hanoi Highlights", location: "Hanoi", description: "Full day Hanoi city tour: Ho Chi Minh Complex, Temple of Literature, Old Quarter walking tour." },
      { title: "Ha Long Bay Cruise", location: "Ha Long Bay", description: "Early transfer to Ha Long. Day cruise with kayaking, cave exploration, and seafood lunch." },
      { title: "Hanoi → Hoi An", location: "Hoi An", description: "Morning flight to Da Nang. Transfer to Hoi An. Afternoon walking tour of the Ancient Town." },
      { title: "Hoi An Countryside", location: "Hoi An", description: "Bicycle tour through rice paddies. Cooking class. Evening lantern boat ride on the Thu Bon River." },
      { title: "Hoi An Beach Day", location: "Hoi An", description: "Free day for An Bang Beach, tailor shopping, or visiting My Son Sanctuary ruins." },
      { title: "Hoi An → Ho Chi Minh City", location: "Ho Chi Minh City", description: "Fly to HCMC. Afternoon visit to War Remnants Museum and Notre-Dame Cathedral. Rooftop bar evening." },
      { title: "Cu Chi Tunnels", location: "Ho Chi Minh City", description: "Half-day trip to Cu Chi Tunnels. Afternoon Ben Thanh Market and Bui Vien walking street." },
      { title: "Mekong Delta", location: "Mekong Delta", description: "Full day trip to Mekong Delta. Boat ride, floating markets, fruit orchards, and coconut candy workshop." },
      { title: "Departure", location: "Ho Chi Minh City", description: "Last-minute shopping. Transfer to Tan Son Nhat Airport. Depart Vietnam." },
    ],
  },
  "14-days-vietnam": {
    title: "14 Days in Vietnam: Complete Discovery",
    days: 14,
    regions: ["north", "central", "south"],
    budget: "$1,200–2,500",
    description: "The ultimate two-week Vietnam itinerary. From misty northern mountains to southern tropical islands at a relaxed pace.",
    days_content: [
      { title: "Arrival in Hanoi", location: "Hanoi", description: "Arrive Hanoi. Transfer to hotel. Welcome dinner in the Old Quarter." },
      { title: "Hanoi Discovery", location: "Hanoi", description: "Full day exploring Hanoi's museums, temples, and street food scene." },
      { title: "Ha Long Bay Overnight", location: "Ha Long Bay", description: "Transfer to Ha Long. Board cruise for overnight trip with kayaking and swimming." },
      { title: "Ha Long → Hanoi", location: "Hanoi", description: "Sunrise tai chi on deck. Return to Hanoi. Free evening." },
      { title: "Hanoi → Sapa", location: "Sapa", description: "Morning bus to Sapa. Afternoon trek to Cat Cat village. Mountain views." },
      { title: "Sapa Trekking", location: "Sapa", description: "Full day trek through rice terraces to Lao Chai and Ta Van villages. Homestay experience." },
      { title: "Sapa → Hanoi → Hoi An", location: "Hoi An", description: "Return to Hanoi, fly to Da Nang, transfer to Hoi An." },
      { title: "Hoi An Ancient Town", location: "Hoi An", description: "Walking tour, Japanese Bridge, tailor visit. Evening lantern release." },
      { title: "Hoi An Countryside", location: "Hoi An", description: "Bicycle tour, cooking class, beach time at An Bang." },
      { title: "Hoi An → Hue", location: "Hue", description: "Scenic Hai Van Pass drive. Afternoon Imperial Citadel tour." },
      { title: "Hue → Ho Chi Minh City", location: "Ho Chi Minh City", description: "Morning royal tombs visit. Fly to HCMC. Evening foodie scooter tour." },
      { title: "Cu Chi & City Tour", location: "Ho Chi Minh City", description: "Cu Chi Tunnels in the morning. Afternoon city highlights." },
      { title: "Mekong Delta", location: "Mekong Delta", description: "Full day in the Delta — boat trips, orchards, floating markets." },
      { title: "Departure", location: "Ho Chi Minh City", description: "Free morning for last-minute exploring. Depart Vietnam." },
    ],
  },
};

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const template = TEMPLATES[slug];
  if (!template) return { title: "Itinerary Not Found" };

  return {
    title: `${template.title} | PlanVietnam.com`,
    description: template.description,
  };
}

export default async function ItineraryTemplatePage({ params }: PageProps) {
  const { slug } = await params;
  const template = TEMPLATES[slug];

  if (!template) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <h1 className="text-2xl font-bold">Itinerary not found</h1>
        <Link href="/plan/chat">
          <Button className="mt-4">Create Your Own</Button>
        </Link>
      </div>
    );
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "TouristTrip",
    name: template.title,
    description: template.description,
    duration: `P${template.days}D`,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="bg-gradient-to-b from-green-50 to-white py-12">
        <div className="container mx-auto px-4 max-w-4xl">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">{template.title}</h1>
          <p className="text-lg text-gray-600 mb-4">{template.description}</p>
          <div className="flex flex-wrap gap-2">
            <Badge variant="secondary">{template.days} days</Badge>
            <Badge variant="outline">Budget: {template.budget}/person</Badge>
            {template.regions.map((r) => (
              <Badge key={r} variant="outline">{r}</Badge>
            ))}
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="space-y-6 mb-12">
          {template.days_content.map((day, i) => (
            <div key={i} className="flex gap-4 border-b pb-6">
              <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0 font-bold">
                {i + 1}
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-semibold text-lg">{day.title}</h3>
                  <Badge variant="outline" className="text-xs">{day.location}</Badge>
                </div>
                <p className="text-gray-600 text-sm">{day.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center py-8 bg-primary/5 rounded-xl">
          <h2 className="text-xl font-bold mb-2">Want a custom itinerary?</h2>
          <p className="text-gray-600 text-sm mb-4">
            Our AI can create a personalized {template.days}-day itinerary just for you.
          </p>
          <Link href="/plan/chat">
            <Button size="lg">Customize This Itinerary with AI →</Button>
          </Link>
        </div>
      </div>
    </>
  );
}

export async function generateStaticParams() {
  return Object.keys(TEMPLATES).map((slug) => ({ slug }));
}
