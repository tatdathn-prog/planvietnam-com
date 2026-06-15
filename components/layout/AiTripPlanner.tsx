"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Sparkles, ChevronDown } from "lucide-react";
import Link from "next/link";

const days = [5, 7, 10, 14];
const regions = [
  { value: "all", label: "All Regions" },
  { value: "north", label: "North Vietnam" },
  { value: "central", label: "Central Vietnam" },
  { value: "south", label: "South Vietnam" },
];
const styles = [
  { value: "cultural", label: "Cultural" },
  { value: "adventure", label: "Adventure" },
  { value: "foodie", label: "Foodie" },
  { value: "relaxation", label: "Relaxation" },
];
const budgets = [
  { value: "budget", label: "Budget" },
  { value: "mid", label: "Mid-range" },
  { value: "luxury", label: "Luxury" },
];

export function AiTripPlanner() {
  const [selectedDays, setSelectedDays] = useState(7);
  const [selectedRegion, setSelectedRegion] = useState("all");
  const [selectedStyle, setSelectedStyle] = useState("cultural");
  const [selectedBudget, setSelectedBudget] = useState("mid");

  const buildQuery = () => {
    const params = new URLSearchParams();
    params.set("days", String(selectedDays));
    params.set("region", selectedRegion);
    params.set("style", selectedStyle);
    params.set("budget", selectedBudget);
    return `/plan/chat?${params.toString()}`;
  };

  const selectClass =
    "w-full appearance-none rounded-md border border-gray-200 bg-white px-3 py-2 text-sm text-gray-700 focus:border-emerald focus:ring-1 focus:ring-emerald/30 focus:outline-none transition-colors cursor-pointer hover:border-gray-300";

  return (
    <div className="relative z-40 bg-white border-b border-gray-100 shadow-sm">
      <div className="max-w-6xl mx-auto px-4 py-4">
        {/* Heading */}
        <div className="flex items-center gap-2 mb-3">
          <Sparkles className="h-4 w-4 text-emerald" />
          <span className="text-sm font-semibold text-gray-800">
            Plan Your Vietnam Trip
          </span>
          <span className="text-xs text-gray-400 hidden sm:inline">
            — AI-powered itinerary in seconds
          </span>
        </div>

        {/* Select Boxes Row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-5 gap-3 items-end">
          {/* Days */}
          <div className="flex flex-col gap-1">
            <label className="text-[10px] font-semibold uppercase tracking-widest text-gray-400">
              Days
            </label>
            <select
              value={selectedDays}
              onChange={(e) => setSelectedDays(Number(e.target.value))}
              className={selectClass}
            >
              {days.map((d) => (
                <option key={d} value={d}>
                  {d} days
                </option>
              ))}
            </select>
          </div>

          {/* Region */}
          <div className="flex flex-col gap-1">
            <label className="text-[10px] font-semibold uppercase tracking-widest text-gray-400">
              Region
            </label>
            <select
              value={selectedRegion}
              onChange={(e) => setSelectedRegion(e.target.value)}
              className={selectClass}
            >
              {regions.map((r) => (
                <option key={r.value} value={r.value}>
                  {r.label}
                </option>
              ))}
            </select>
          </div>

          {/* Style */}
          <div className="flex flex-col gap-1">
            <label className="text-[10px] font-semibold uppercase tracking-widest text-gray-400">
              Style
            </label>
            <select
              value={selectedStyle}
              onChange={(e) => setSelectedStyle(e.target.value)}
              className={selectClass}
            >
              {styles.map((s) => (
                <option key={s.value} value={s.value}>
                  {s.label}
                </option>
              ))}
            </select>
          </div>

          {/* Budget */}
          <div className="flex flex-col gap-1">
            <label className="text-[10px] font-semibold uppercase tracking-widest text-gray-400">
              Budget
            </label>
            <select
              value={selectedBudget}
              onChange={(e) => setSelectedBudget(e.target.value)}
              className={selectClass}
            >
              {budgets.map((b) => (
                <option key={b.value} value={b.value}>
                  {b.label}
                </option>
              ))}
            </select>
          </div>

          {/* CTA */}
          <div className="flex flex-col gap-1">
            <label className="text-[10px] font-semibold uppercase tracking-widest text-transparent select-none">
              Go
            </label>
            <Link href={buildQuery()}>
              <Button className="w-full rounded-md px-4 py-2 bg-emerald text-white hover:bg-emerald/90 text-sm font-semibold shadow-md shadow-emerald/15 hover:shadow-lg transition-all duration-300 group">
                <Sparkles className="h-4 w-4 mr-1.5" />
                Plan My Trip{" "}
                <span className="inline-block transition-transform duration-300 group-hover:translate-x-0.5">→</span>
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
