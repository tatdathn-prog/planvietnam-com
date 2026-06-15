"use client";

import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import {
  Sparkles,
  ArrowRight,
  Zap,
  MapPin,
  Clock,
} from "lucide-react";
import { GROUP_TOURS } from "@/data/homepage";
import FadeInSection from "@/components/homepage/FadeInSection";

function TourCardStatic({
  tour,
  index,
}: {
  tour: (typeof GROUP_TOURS)[0];
  index: number;
}) {
  return (
    <FadeInSection delay={index * 0.1}>
      <div className="group relative rounded-2xl overflow-hidden bg-white border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-1">
        <div className="relative aspect-[16/10] overflow-hidden">
          <Image
            src={tour.image}
            alt={tour.title}
            fill
            className="object-cover group-hover:scale-105 transition-all duration-700"
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
          <div className="absolute top-3 left-3">
            <span className="tag-pill bg-white/90 backdrop-blur-sm">
              <Zap className="h-2.5 w-2.5" /> {tour.type}
            </span>
          </div>
          <div className="absolute bottom-3 left-3 right-3">
            <p className="font-heading text-2xl font-bold text-white drop-shadow-sm">
              ${tour.price}
              <span className="text-sm font-normal text-white/70">/person</span>
            </p>
          </div>
        </div>

        <div className="p-5">
          <h3 className="font-heading font-bold text-lg text-gray-900 leading-snug mb-2 group-hover:text-emerald transition-colors">
            {tour.title}
          </h3>
          <p className="text-xs text-gray-500 leading-relaxed mb-3 line-clamp-2">
            {tour.description}
          </p>
          <div className="flex flex-wrap gap-2 text-[11px] text-gray-400 mb-3">
            <span className="flex items-center gap-1">
              <Clock className="h-3 w-3" /> {tour.duration} days
            </span>
            {tour.regions.map((r) => (
              <span
                key={r}
                className="tag-pill text-[10px] py-0.5"
              >
                <MapPin className="h-2.5 w-2.5" />
                {r}
              </span>
            ))}
          </div>
          <div className="flex items-center justify-between pt-3 border-t border-gray-100">
            <span className="text-xs font-medium text-emerald group-hover:underline flex items-center gap-1">
              View Details <ArrowRight className="h-3 w-3" />
            </span>
            <Link href="/plan/chat">
              <Button
                size="sm"
                className="btn-magnetic rounded-full px-4 bg-emerald text-white hover:bg-emerald/90 text-xs h-8"
              >
                <Sparkles className="h-3 w-3 mr-1" /> Book AI
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </FadeInSection>
  );
}

export default function TourSpecialOffer() {
  return (
    <section className="section-xl bg-[#faf7f2]">
      <div className="max-w-5xl mx-auto px-4">
        <FadeInSection>
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10">
            <div>
              <span className="eyebrow inline-flex items-center gap-1.5 text-emerald mb-3">
                <Zap className="h-3.5 w-3.5" /> Tour Special Offer
              </span>
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-gray-900">
                Best-Value Group Tours
              </h2>
              <p className="text-gray-500 text-lg mt-2">
                Curated group experiences. From <span className="font-semibold text-emerald">$299</span>/person.
              </p>
            </div>
            <Link
              href="/tours/group"
              className="text-sm font-semibold text-emerald flex items-center gap-1 mt-3 md:mt-0 group"
            >
              View All Group Tours{" "}
              <ArrowRight className="h-3.5 w-3.5 btn-icon" />
            </Link>
          </div>
        </FadeInSection>

        {/* Featured primary tour */}
        {GROUP_TOURS.length > 0 && (
          <FadeInSection>
            <div className="card-featured mb-6">
              <Image
                src={GROUP_TOURS[0].image}
                alt={GROUP_TOURS[0].title}
                fill
                className="card-featured-image"
                sizes="(max-width: 1024px) 100vw, 1024px"
              />
              <div className="card-featured-overlay" />
              <div className="card-featured-content">
                <span className="tag-pill bg-white/20 text-white backdrop-blur-sm mb-3 inline-flex">
                  <Zap className="h-3 w-3" /> Featured
                </span>
                <h3 className="font-heading text-3xl md:text-4xl font-bold text-white mb-2">
                  {GROUP_TOURS[0].title}
                </h3>
                <p className="text-white/70 text-sm md:text-base max-w-lg mb-4">
                  {GROUP_TOURS[0].description}
                </p>
                <div className="flex items-center gap-4 mb-5">
                  <span className="price-display text-white">
                    ${GROUP_TOURS[0].price}
                    <span className="price-currency text-white/60">/person</span>
                  </span>
                  <span className="text-white/50 text-sm">{GROUP_TOURS[0].duration} days</span>
                </div>
                <Link href="/plan/chat">
                  <Button className="rounded-full px-6 py-4 bg-white text-emerald hover:bg-white/90 font-semibold shadow-lg group">
                    <Sparkles className="h-4 w-4 mr-2" /> Book with AI <ArrowRight className="h-4 w-4 ml-1" />
                  </Button>
                </Link>
              </div>
            </div>
          </FadeInSection>
        )}

        {/* Secondary tours grid */}
        <div className="grid md:grid-cols-2 gap-5">
          {GROUP_TOURS.slice(1).map((tour, idx) => (
            <TourCardStatic key={tour.id} tour={tour} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
