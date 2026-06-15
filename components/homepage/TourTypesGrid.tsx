"use client";

import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
} from "lucide-react";
import { TOUR_TYPES } from "@/data/homepage";
import FadeInSection from "@/components/homepage/FadeInSection";

function TourTypeCard({
  item,
  index,
}: {
  item: (typeof TOUR_TYPES)[0];
  index: number;
}) {
  const Icon = item.icon;
  return (
    <FadeInSection delay={index * 0.08}>
      <Link
        href={`/tours?type=${item.id}`}
        className="group relative block rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 overflow-hidden"
      >
        <div className="relative aspect-[16/10] overflow-hidden bg-gray-100">
          <Image
            src={item.image}
            alt={item.title}
            fill
            className="object-cover group-hover:scale-[1.08] transition-all duration-700"
            sizes="(max-width: 768px) 100vw, 33vw"
          />
          <div className={`absolute inset-0 bg-gradient-to-t ${item.gradient} opacity-60`} />
          <span className="absolute top-3 left-3 tag-pill bg-white/90 backdrop-blur-sm z-10">
            <Icon className="h-3 w-3" />
            {item.title.split(" ")[0]} Tours
          </span>
        </div>

        <div className="p-8">
          <h3 className="font-heading font-bold text-gray-900 text-lg mb-3 group-hover:text-emerald transition-colors">
            {item.title}
          </h3>
          <p className="text-sm text-gray-500 leading-relaxed">
            {item.description}
          </p>

          <div className="mt-6 pt-4 border-t border-gray-100">
            <span className="text-sm font-medium text-emerald inline-flex items-center gap-1.5 group-hover:gap-2 transition-all">
              Explore {item.title.split(" ")[0]} Tours <ArrowRight className="h-3.5 w-3.5" />
            </span>
          </div>
        </div>
      </Link>
    </FadeInSection>
  );
}

export default function TourTypesGrid() {
  return (
    <section className="section-xl bg-[#faf7f2]">
      <div className="max-w-5xl mx-auto px-4">
        <FadeInSection>
          <div className="section-header">
            <span className="section-eyebrow">
              Explore by Interest
            </span>
            <h2 className="section-title">
              Tour Types in Vietnam
            </h2>
            <p className="section-subtitle">
              Whatever your travel style, Vietnam has the perfect experience waiting for you.
            </p>
          </div>
        </FadeInSection>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {TOUR_TYPES.map((item, idx) => (
            <TourTypeCard key={item.id} item={item} index={idx} />
          ))}
        </div>

        <FadeInSection>
          <div className="text-center mt-8">
            <Link
              href="/tours"
              className="text-sm font-semibold text-gray-500 hover:text-emerald flex items-center justify-center gap-1 transition-colors duration-300 group"
            >
              Browse All Tour Types{" "}
              <ArrowRight className="h-3.5 w-3.5 btn-icon" />
            </Link>
          </div>
        </FadeInSection>
      </div>
    </section>
  );
}
