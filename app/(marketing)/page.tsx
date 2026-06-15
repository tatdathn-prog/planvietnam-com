"use client";

import HeroCarousel from "@/components/homepage/HeroCarousel";
import IntroStats from "@/components/homepage/IntroStats";
import TourSpecialOffer from "@/components/homepage/TourSpecialOffer";
import AIComparison from "@/components/homepage/AIComparison";
import TourTypesGrid from "@/components/homepage/TourTypesGrid";
import DestinationsGrid from "@/components/homepage/DestinationsGrid";
import Testimonials from "@/components/homepage/Testimonials";
import CTA from "@/components/homepage/CTA";

/* ============================================================ */
/* GLOBAL KEYFRAMES                                               */
/* ============================================================ */
const keyframeStyles = `
@keyframes float-slow {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-12px); }
}
@keyframes float-slower {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-8px); }
}
@keyframes shimmer {
  0% { background-position: -200% 0; }
  100% { background-position: 200% 0; }
}
@keyframes cta-button {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.02); }
}
@keyframes dot-fade {
  0%, 100% { opacity: 0.03; }
  50% { opacity: 0.08; }
}
@keyframes border-glow {
  0%, 100% { border-color: rgba(255,255,255,0.08); }
  50% { border-color: rgba(255,255,255,0.2); }
}
@keyframes pulse-glow {
  0%, 100% { box-shadow: 0 0 8px rgba(5,150,105,0.2); }
  50% { box-shadow: 0 0 20px rgba(5,150,105,0.5); }
}
.animate-float-slow { animation: float-slow 6s ease-in-out infinite; }
.animate-float-slower { animation: float-slower 8s ease-in-out infinite; }
.animate-shimmer {
  background: linear-gradient(90deg, transparent, rgba(255,255,255,0.06), transparent);
  background-size: 200% 100%;
  animation: shimmer 3s infinite;
}
.animate-pulse-glow {
  animation: pulse-glow 2s ease-in-out infinite;
}
.border-glow { animation: border-glow 4s ease-in-out infinite; }
`;

/* ============================================================ */
/* HOME PAGE                                                      */
/* ============================================================ */
export default function HomePage() {
  return (
    <>
      <style>{keyframeStyles}</style>

      {/* SECTION 1: HERO CAROUSEL */}
      <HeroCarousel />

      {/* SECTION 2: INTRO + STATS */}
      <IntroStats />

      {/* SECTION 3: TOUR SPECIAL OFFER */}
      <TourSpecialOffer />

      {/* SECTION 4: AI COMPARISON */}
      <AIComparison />

      {/* SECTION 5: TOUR TYPES */}
      <TourTypesGrid />

      {/* SECTION 6: DESTINATIONS */}
      <DestinationsGrid />

      {/* SECTION 7: TESTIMONIALS */}
      <Testimonials />

      {/* SECTION 8: CTA */}
      <CTA />
    </>
  );
}
