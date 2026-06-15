"use client";

import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  Compass,
  CheckCircle2,
} from "lucide-react";
import FadeInSection from "@/components/homepage/FadeInSection";

export default function IntroStats() {
  return (
    <section className="relative py-16 md:section-xl bg-[#faf7f2]">
      <div className="max-w-5xl mx-auto px-4 relative z-10">
        {/* Intro grid */}
        <div className="grid md:grid-cols-5 gap-8 items-center mb-16">
          {/* LEFT: Intro text (3 cols) */}
          <FadeInSection className="md:col-span-3">
            <div>
              <span className="eyebrow inline-flex items-center gap-1.5 text-emerald mb-3">
                <Compass className="h-3.5 w-3.5" /> About PlanVietnam
              </span>
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-gray-900 mb-5 leading-tight">
                Vietnam Travel,{" "}
                <span className="text-emerald">
                  Intelligently Yours
                </span>
              </h2>
              <div className="gradient-divider ml-0" />
              <p className="text-gray-500 text-base leading-relaxed mb-5 mt-6">
                PlanVietnam combines{" "}
                <span className="font-semibold text-gray-700">
                  15+ years of local expertise
                </span>{" "}
                with cutting-edge AI to create the most intelligent Vietnam
                travel platform. Browse 50+ curated tours, get personalized
                itineraries in seconds, and book with confidence — all in one
                place.
              </p>
              <p className="text-gray-400 text-base leading-relaxed mb-6">
                Whether you are dreaming of Ha Long Bay's emerald waters, Sapa's terraced
                rice fields, or Hoi An's lantern-lit streets — our AI builds the perfect
                itinerary tailored to your preferences, budget, and schedule.
              </p>

              <div className="flex flex-wrap gap-2 mb-4">
                {["No sign-up", "AI-powered", "Local guides", "Best price", "24/7 support"].map(
                  (tag) => (
                    <span
                      key={tag}
                      className="tag-pill"
                    >
                      <CheckCircle2 className="h-2.5 w-2.5" />
                      {tag}
                    </span>
                  )
                )}
              </div>

              <Link href="/about">
                <Button
                  size="sm"
                  variant="outline"
                  className="rounded-full px-5 text-xs font-semibold border-emerald/20 text-emerald hover:bg-emerald hover:text-white transition-all duration-300"
                >
                  Learn More <ArrowRight className="h-3 w-3 ml-1" />
                </Button>
              </Link>
            </div>
          </FadeInSection>

          {/* RIGHT: Vietnam Map Image (2 cols) */}
          <FadeInSection className="md:col-span-2" delay={0.15}>
            <div className="flex justify-center">
              <div className="relative">
                <div className="relative w-full max-w-[280px] aspect-[3/4] overflow-hidden rounded-2xl shadow-lg border border-emerald-100/40">
                  <Image
                    src="/images/vietnam-map.png"
                    alt="Vietnam travel map with regions"
                    fill
                    className="object-contain bg-white/80"
                    sizes="280px"
                  />
                </div>
                <div className="absolute -inset-4 rounded-full border border-emerald-100/50 -z-10" />
                <div className="absolute -inset-8 rounded-full border border-emerald-100/30 -z-20" />
              </div>
            </div>
          </FadeInSection>
        </div>

        {/* STATS GRID */}
        <FadeInSection delay={0.2}>
          <div className="grid grid-cols-3 gap-8 md:gap-12 pt-8 border-t border-emerald-100/40">
            <div className="text-center">
              <p className="stat-number">500+</p>
              <p className="stat-label">Curated Tours</p>
            </div>
            <div className="text-center">
              <p className="stat-number">10k+</p>
              <p className="stat-label">Happy Travelers</p>
            </div>
            <div className="text-center">
              <p className="stat-number">98%</p>
              <p className="stat-label">Satisfaction Rate</p>
            </div>
          </div>
        </FadeInSection>
      </div>
    </section>
  );
}
