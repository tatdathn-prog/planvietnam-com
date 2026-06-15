"use client";

import { Star, Quote } from "lucide-react";
import { TESTIMONIALS } from "@/data/homepage";
import FadeInSection from "@/components/homepage/FadeInSection";

export default function Testimonials() {
  return (
    <section className="relative section-xl bg-[#faf7f2] overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-emerald-300/0 via-emerald-400/40 to-emerald-300/0" />

      <div className="max-w-5xl mx-auto px-4 relative z-10">
        <FadeInSection>
          <div className="section-header">
            <span className="section-eyebrow inline-flex items-center gap-1.5">
              <Star className="h-3.5 w-3.5" /> Traveler Stories
            </span>
            <h2 className="section-title">
              Loved by Travelers Worldwide
            </h2>
            <p className="section-subtitle">
              Hear from travelers who used PlanVietnam to plan their dream Vietnam trip.
            </p>
          </div>
        </FadeInSection>

        <div className="grid md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t, idx) => (
            <FadeInSection key={t.name} delay={idx * 0.1}>
              <div className="relative rounded-2xl bg-white border border-gray-100 p-7 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-400">
                <Quote className="h-10 w-10 text-emerald/10 absolute top-4 right-4" />
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-11 h-11 rounded-full bg-gradient-to-br from-emerald to-teal-400 flex items-center justify-center text-white text-sm font-bold shadow-md">
                    {t.avatar}
                  </div>
                  <div>
                    <p className="font-semibold text-sm text-gray-900">{t.name}</p>
                    <p className="text-xs text-gray-400">{t.location}</p>
                  </div>
                </div>
                <div className="flex gap-0.5 mb-4">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-sm text-gray-500 leading-relaxed italic">
                  &ldquo;{t.text}&rdquo;
                </p>
              </div>
            </FadeInSection>
          ))}
        </div>
      </div>
    </section>
  );
}
