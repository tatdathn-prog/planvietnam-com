"use client";

import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
} from "lucide-react";
import { DESTINATIONS } from "@/data/homepage";
import FadeInSection from "@/components/homepage/FadeInSection";

export default function DestinationsGrid() {
  return (
    <section className="section-xl bg-[#f0ebe3]">
      <div className="max-w-5xl mx-auto px-4">
        <FadeInSection>
          <div className="section-header">
            <span className="section-eyebrow">
              Places to Go
            </span>
            <h2 className="section-title">
              Explore Vietnam
            </h2>
            <p className="section-subtitle">
              From misty mountains to tropical islands — discover Vietnam's most iconic destinations.
            </p>
          </div>
        </FadeInSection>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {DESTINATIONS.map((d, idx) => (
            <FadeInSection key={d.slug} delay={idx * 0.08}>
              <Link
                href={`/destinations/${d.slug}`}
                className="group relative rounded-2xl overflow-hidden aspect-[4/5] block"
              >
                <Image
                  src={d.image}
                  alt={d.name}
                  fill
                  className="object-cover group-hover:scale-110 transition-all duration-700"
                  sizes="(max-width: 768px) 50vw, 25vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent group-hover:from-black/70 group-hover:via-black/20 group-hover:to-transparent transition-all duration-500" />
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <p className="font-heading font-bold text-white text-lg drop-shadow group-hover:translate-y-[-2px] transition-transform duration-300">
                    {d.name}
                  </p>
                  <span className="text-white/80 text-[11px] font-medium uppercase tracking-wider opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300 flex items-center gap-1 mt-0.5">
                    Explore{" "}
                    <ArrowRight className="h-3 w-3" />
                  </span>
                </div>
              </Link>
            </FadeInSection>
          ))}
        </div>

        <FadeInSection>
          <div className="text-center mt-8">
            <Link
              href="/destinations"
              className="text-sm font-semibold text-gray-500 hover:text-emerald flex items-center justify-center gap-1 transition-colors duration-300 group"
            >
              View All Destinations{" "}
              <ArrowRight className="h-3.5 w-3.5 btn-icon" />
            </Link>
          </div>
        </FadeInSection>
      </div>
    </section>
  );
}
