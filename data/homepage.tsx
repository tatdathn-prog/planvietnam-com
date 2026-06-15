import {
  Star,
  Compass,
  Globe,
  Sparkles,
  Bot,
  MapPin,
  Clock,
  Landmark,
  Mountain,
  UtensilsCrossed,
  Umbrella,
  Ship,
  Camera,
  Shield,
  CheckCircle2,
} from "lucide-react";

/* ============================================================ */
/* DESTINATIONS                                                  */
/* ============================================================ */
export const DESTINATIONS = [
  { slug: "ha-long-bay", name: "Ha Long Bay", image: "/images/destinations/halong.jpg" },
  { slug: "hoi-an", name: "Hoi An", image: "/images/destinations/hoi-an.jpg" },
  { slug: "sapa", name: "Sapa", image: "/images/destinations/sapa.jpg" },
  { slug: "hanoi", name: "Hanoi", image: "/images/destinations/hanoi.jpg" },
  { slug: "da-nang", name: "Da Nang", image: "/images/destinations/da-nang.jpg" },
  { slug: "ninh-binh", name: "Ninh Binh", image: "/images/destinations/ninh-binh.jpg" },
  { slug: "hue", name: "Hue", image: "/images/destinations/hue.jpg" },
  { slug: "phu-quoc", name: "Phu Quoc", image: "/images/destinations/phu-quoc.jpg" },
];

/* ============================================================ */
/* HERO SLIDES                                                   */
/* ============================================================ */
export interface HeroSlide {
  image: string;
  eyebrow: string;
  heading: React.ReactNode;
  subtitle: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    image: "/images/hero/hero-main.jpg",
    eyebrow: "AI-Powered Vietnam Travel — Free to Use",
    heading: (
      <>
        Discover{" "}
        <span className="text-emerald-200">
          Vietnam
        </span>
        <br />
        <span className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light italic text-white/80">
          Smarter, Not Harder
        </span>
      </>
    ),
    subtitle:
      "From Ha Long Bay's emerald waters to Sapa's misty peaks — let AI craft your perfect Vietnam itinerary in seconds.",
  },
  {
    image: "/images/hero/hero-alt1.jpg",
    eyebrow: "Where Tradition Meets Tomorrow",
    heading: (
      <>
        <span className="text-amber-200">
          Ancient & Modern
        </span>
        <br />
        <span className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light italic text-white/80">
          Perfectly Intertwined
        </span>
      </>
    ),
    subtitle:
      "From Hue's imperial citadels to Ho Chi Minh City's neon skyline — discover a Vietnam that honors its past while racing toward the future.",
  },
  {
    image: "/images/hero/hero-alt2.jpg",
    eyebrow: "Your Vietnam Journey Starts Here",
    heading: (
      <>
        <span className="text-sky-200">
          Endless Adventure
        </span>
        <br />
        <span className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light italic text-white/80">
          Awaits You
        </span>
      </>
    ),
    subtitle:
      "Trek through terraced rice fields, cruise emerald bays, and taste street food that'll change your life — all planned by AI, perfected by locals.",
  },
];

/* ============================================================ */
/* GROUP TOURS (Special Offers)                                  */
/* ============================================================ */
export interface GroupTour {
  id: number;
  title: string;
  price: number;
  duration: number;
  type: string;
  regions: string[];
  image: string;
  description: string;
}

export const GROUP_TOURS: GroupTour[] = [
  {
    id: 1,
    title: "Ha Long Bay Cruise Adventure",
    price: 299,
    duration: 3,
    type: "Group",
    regions: ["Ha Long"],
    image: "/images/destinations/halong.jpg",
    description: "Overnight cruise through emerald waters, kayaking, squid fishing, and limestone cave exploration.",
  },
  {
    id: 2,
    title: "Sapa Trekking & Rice Terraces",
    price: 349,
    duration: 4,
    type: "Group",
    regions: ["Sapa"],
    image: "/images/destinations/sapa.jpg",
    description: "Guided trek through terraced rice fields, homestay with local tribes, Fansipan mountain views.",
  },
  {
    id: 3,
    title: "Central Vietnam Heritage Tour",
    price: 399,
    duration: 5,
    type: "Group",
    regions: ["Hue", "Hoi An", "Da Nang"],
    image: "/images/destinations/hoi-an.jpg",
    description: "Explore imperial Hue, lantern-lit Hoi An, and Da Nang's Marble Mountains in one journey.",
  },
];

/* ============================================================ */
/* TOUR TYPES                                                    */
/* ============================================================ */
export interface TourType {
  id: string;
  title: string;
  icon: React.ComponentType<{ className?: string }>;
  description: string;
  gradient: string;
  textColor: string;
  image: string;
}

export const TOUR_TYPES: TourType[] = [
  {
    id: "cultural",
    title: "Cultural Tours",
    icon: Landmark,
    description: "Explore ancient temples, imperial citadels, and UNESCO heritage sites with expert local guides.",
    gradient: "from-amber-500/90 to-orange-600/90",
    textColor: "text-amber-600",
    image: "/images/destinations/hue.jpg",
  },
  {
    id: "adventure",
    title: "Adventure Tours",
    icon: Mountain,
    description: "Trek through Sapa's rice terraces, cave in Phong Nha, and conquer Fansipan — Southeast Asia's rooftop.",
    gradient: "from-emerald/90 to-teal-600/90",
    textColor: "text-emerald",
    image: "/images/destinations/sapa.jpg",
  },
  {
    id: "food",
    title: "Food Tours",
    icon: UtensilsCrossed,
    description: "Taste Vietnam's legendary street food — from Hanoi's pho to Hoi An's cao lầu — on curated culinary journeys.",
    gradient: "from-red-500/90 to-rose-600/90",
    textColor: "text-red-500",
    image: "/images/destinations/hoi-an.jpg",
  },
  {
    id: "beach",
    title: "Beach Holidays",
    icon: Umbrella,
    description: "Relax on Vietnam's pristine shores — Phu Quoc, Da Nang, and Nha Trang's crystal-clear waters await.",
    gradient: "from-sky-500/90 to-blue-600/90",
    textColor: "text-sky-600",
    image: "/images/destinations/phu-quoc.jpg",
  },
  {
    id: "trekking",
    title: "Multi-Day Treks",
    icon: Ship,
    description: "Embark on epic journeys — Ha Long Bay cruises, Mekong Delta voyages, and cross-country road trips.",
    gradient: "from-violet-500/90 to-purple-600/90",
    textColor: "text-violet-600",
    image: "/images/destinations/halong.jpg",
  },
  {
    id: "wildlife",
    title: "Wildlife & Nature",
    icon: Camera,
    description: "Discover Vietnam's national parks, eco-tourism, and diverse wildlife — from Cat Tien to Phong Nha.",
    gradient: "from-green-500/90 to-emerald-600/90",
    textColor: "text-green-600",
    image: "/images/destinations/ninh-binh.jpg",
  },
];

/* ============================================================ */
/* TESTIMONIALS                                                  */
/* ============================================================ */
export interface Testimonial {
  name: string;
  location: string;
  avatar: string;
  rating: number;
  text: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    name: "Sarah Chen",
    location: "Melbourne, Australia",
    avatar: "SC",
    rating: 5,
    text: "PlanVietnam made our family trip absolutely seamless. The AI suggested a perfect 10-day itinerary that balanced culture, food, and relaxation. Every recommendation was spot-on.",
  },
  {
    name: "James Mitchell",
    location: "London, UK",
    avatar: "JM",
    rating: 5,
    text: "As a solo traveler, I was nervous about Vietnam. The AI concierge helped me plan everything — from Ha Long Bay cruise to Sapa trekking. Best trip of my life!",
  },
  {
    name: "Linh Nguyen",
    location: "Ho Chi Minh City, Vietnam",
    avatar: "LN",
    rating: 5,
    text: "Even as a local, I discovered places I never knew existed! The AI found hidden gems in my own country. Incredible for staycations and family trips.",
  },
];

/* ============================================================ */
/* COMPARISON DATA                                               */
/* ============================================================ */
export interface ComparisonFeature {
  text: string;
  highlight: boolean;
}

export interface ComparisonItem {
  title: string;
  badge: string;
  badgeColor: string;
  badgeBg: string;
  badgeBorder: string;
  icon: React.ComponentType<{ className?: string }>;
  iconBg: string;
  iconColor: string;
  desc: string;
  accent: string;
  bgAccent: string;
  features: ComparisonFeature[];
}

export const COMPARISON: ComparisonItem[] = [
  {
    title: "Generic AI Chatbots",
    badge: "Limited",
    badgeColor: "text-red-500",
    badgeBg: "bg-red-50",
    badgeBorder: "border-red-200",
    icon: Bot,
    iconBg: "bg-red-50",
    iconColor: "text-red-400",
    desc: "Hallucinate prices. No real-time data. No Vietnam-specific knowledge.",
    accent: "border-red-100",
    bgAccent: "bg-red-50/30",
    features: [
      { text: "Vague, generic suggestions", highlight: false },
      { text: "Outdated or hallucinated info", highlight: false },
      { text: "No real-time pricing", highlight: false },
      { text: "Can't book anything", highlight: false },
    ],
  },
  {
    title: "Travel Websites",
    badge: "Static",
    badgeColor: "text-amber-600",
    badgeBg: "bg-amber-50",
    badgeBorder: "border-amber-200",
    icon: Globe,
    iconBg: "bg-amber-50",
    iconColor: "text-amber-400",
    desc: "Static content. No personalization. Hours of research needed.",
    accent: "border-amber-100",
    bgAccent: "bg-amber-50/30",
    features: [
      { text: "Hours of manual research", highlight: false },
      { text: "No AI personalization", highlight: false },
      { text: "Cookie-cutter itineraries", highlight: false },
      { text: "Hidden fees & surcharges", highlight: false },
    ],
  },
  {
    title: "PlanVietnam AI",
    badge: "Smart",
    badgeColor: "text-emerald",
    badgeBg: "bg-emerald/10",
    badgeBorder: "border-emerald/20",
    icon: Sparkles,
    iconBg: "bg-gradient-to-br from-emerald to-teal-400",
    iconColor: "text-white",
    desc: "Real-time data. Smart itineraries. 24/7 AI concierge. Built for Vietnam.",
    accent: "border-emerald/15",
    bgAccent: "bg-emerald-50/30",
    features: [
      { text: "Real-time pricing & availability", highlight: true },
      { text: "Instant 3-day smart itineraries", highlight: true },
      { text: "24/7 AI concierge support", highlight: true },
      { text: "Local expertise + best price guarantee", highlight: true },
    ],
  },
];
