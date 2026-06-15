"use client";

import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Clock, Users, ArrowRight } from "lucide-react";
import type { Tour } from "@/types/tour";

interface TourCardProps {
  tour: Tour;
}

export function TourCard({ tour }: TourCardProps) {
  return (
    <div className="group glass-card rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-500">
      <Link href={`/tours/${tour.slug}`}>
        <div className="relative aspect-[16/9] overflow-hidden bg-warm">
          <div className="absolute inset-0 bg-gradient-to-t from-espresso/20 to-transparent" />
          <div className="absolute top-4 left-4">
            <Badge variant="outline" className="backdrop-blur-md bg-cream/80 text-espresso border-0 text-[10px] font-medium uppercase tracking-wider rounded-full">
              {tour.type}
            </Badge>
          </div>
          <div className="absolute bottom-4 left-4 right-4">
            <p className="font-heading font-bold text-2xl text-white drop-shadow-sm">
              ${tour.price_per_person_usd || ((tour.base_price_usd || 0) / 2)}
              {tour.type === "group" && (
                <span className="text-sm font-normal text-white/70">/person</span>
              )}
            </p>
          </div>
        </div>
      </Link>

      <div className="p-5">
        <Link href={`/tours/${tour.slug}`}>
          <h3 className="font-heading font-bold text-lg text-espresso leading-snug mb-2 group-hover:text-clay transition-colors line-clamp-2">
            {tour.title}
          </h3>
        </Link>

        <div className="flex flex-wrap gap-3 text-xs text-espresso/40 mb-3">
          <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> {tour.duration_days} days</span>
          {tour.max_group_size && (
            <span className="flex items-center gap-1"><Users className="h-3 w-3" /> Up to {tour.max_group_size}</span>
          )}
        </div>

        <div className="flex flex-wrap gap-1.5 mb-4">
          {tour.regions.map((r) => (
            <span key={r} className="text-[10px] uppercase tracking-wider text-espresso/30 bg-espresso/3 rounded-full px-2 py-0.5">
              {r}
            </span>
          ))}
        </div>

        <div className="flex items-center justify-between pt-3 border-t hairline">
          <Link href={`/tours/${tour.slug}`} className="text-xs font-medium text-espresso/40 hover:text-clay transition-colors flex items-center gap-1">
            View Details <ArrowRight className="h-3 w-3 btn-icon" />
          </Link>
          <Link href={`/book/${tour.slug}`}>
            <Button size="sm" className="btn-magnetic rounded-full px-5 bg-espresso text-cream hover:bg-espresso/90 text-xs h-8">
              Book Now
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
