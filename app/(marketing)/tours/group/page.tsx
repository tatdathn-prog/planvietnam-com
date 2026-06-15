"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { TourCard } from "@/components/tours/TourCard";
import { TourFilters } from "@/components/tours/TourFilters";
import type { TourFilters as TourFiltersType } from "@/types/tour";

const URL = "https://oxbzrxvcidjxogauhplh.supabase.co";
const KEY = "sb_publishable_y8JHJ3iUIUeTXtwbr2i3Xg_QCye2GgZ";

export default function GroupToursPage() {
  const [filters, setFilters] = useState<TourFiltersType>({ type: "group" });
  const [tours, setTours] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    fetch(`${URL}/rest/v1/tours?is_published=eq.true&type=eq.group&order=created_at.desc&limit=50`, {
      headers: { apikey: KEY, Authorization: `Bearer ${KEY}` }
    }).then(r => r.json()).then(d => { setTours(d || []); setLoading(false); }).catch(() => setLoading(false));
  }, []);

  return (
    <div className="pt-24 pb-16 max-w-5xl mx-auto px-4">
      <div className="mb-10">
        <span className="eyebrow text-emerald mb-2 block">Budget Friendly</span>
        <h1 className="font-heading text-4xl md:text-5xl font-bold text-gray-900">Vietnam Group Tours</h1>
        <p className="text-gray-500 mt-2">Fixed-schedule adventures with fellow travelers. From $299/person.</p>
      </div>
      <div className="flex gap-8">
        <div className="hidden lg:block"><TourFilters filters={filters} onChange={setFilters} /></div>
        <div className="flex-1">
          {loading ? <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">{[1,2,3].map(i => <div key={i} className="rounded-2xl bg-gray-50 animate-pulse h-80" />)}</div>
            : <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">{tours.map(t => <TourCard key={t.id} tour={t} />)}</div>}
        </div>
      </div>
    </div>
  );
}
