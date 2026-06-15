"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Badge } from "@/components/ui/badge";
import { SlidersHorizontal, X } from "lucide-react";
import type { TourFilters, Region, TravelStyle, Difficulty } from "@/types/tour";

const REGIONS: { value: Region; label: string }[] = [
  { value: "north", label: "North Vietnam" },
  { value: "central", label: "Central Vietnam" },
  { value: "south", label: "South Vietnam" },
];

const TRAVEL_STYLES: { value: TravelStyle; label: string }[] = [
  { value: "cultural", label: "Cultural" },
  { value: "adventure", label: "Adventure" },
  { value: "foodie", label: "Foodie" },
  { value: "relaxation", label: "Relaxation" },
  { value: "photography", label: "Photography" },
];

const DIFFICULTIES: { value: Difficulty; label: string }[] = [
  { value: "easy", label: "Easy" },
  { value: "moderate", label: "Moderate" },
  { value: "challenging", label: "Challenging" },
];

interface TourFiltersProps {
  filters: TourFilters;
  onChange: (filters: TourFilters) => void;
}

export function TourFilters({ filters, onChange }: TourFiltersProps) {
  const activeCount =
    (filters.regions?.length || 0) +
    (filters.travel_style?.length || 0) +
    (filters.difficulty ? 1 : 0) +
    (filters.duration_min || filters.duration_max ? 1 : 0) +
    (filters.budget_max ? 1 : 0);

  const clearFilters = () => onChange({});

  const FilterContent = () => (
    <div className="space-y-6">
      {activeCount > 0 && (
        <Button
          variant="ghost"
          size="sm"
          onClick={clearFilters}
          className="text-red-500 hover:text-red-600 -mt-2"
        >
          <X className="h-3 w-3 mr-1" /> Clear all filters
        </Button>
      )}

      {/* Regions */}
      <div>
        <h4 className="font-semibold text-sm mb-2">Region</h4>
        <div className="space-y-1.5">
          {REGIONS.map((r) => (
            <label key={r.value} className="flex items-center gap-2 cursor-pointer text-sm">
              <input
                type="checkbox"
                checked={filters.regions?.includes(r.value) || false}
                onChange={(e) => {
                  const next = e.target.checked
                    ? [...(filters.regions || []), r.value]
                    : (filters.regions || []).filter((v) => v !== r.value);
                  onChange({ ...filters, regions: next.length ? next : undefined });
                }}
                className="rounded"
              />
              {r.label}
            </label>
          ))}
        </div>
      </div>

      {/* Travel Style */}
      <div>
        <h4 className="font-semibold text-sm mb-2">Travel Style</h4>
        <div className="flex flex-wrap gap-1.5">
          {TRAVEL_STYLES.map((s) => (
            <Badge
              key={s.value}
              variant={filters.travel_style?.includes(s.value) ? "default" : "outline"}
              className="cursor-pointer"
              onClick={() => {
                const next = filters.travel_style?.includes(s.value)
                  ? (filters.travel_style || []).filter((v) => v !== s.value)
                  : [...(filters.travel_style || []), s.value];
                onChange({ ...filters, travel_style: next.length ? next : undefined });
              }}
            >
              {s.label}
            </Badge>
          ))}
        </div>
      </div>

      {/* Duration */}
      <div>
        <h4 className="font-semibold text-sm mb-2">Duration (days)</h4>
        <div className="flex items-center gap-2">
          <Input
            type="number"
            placeholder="Min"
            value={filters.duration_min || ""}
            onChange={(e) =>
              onChange({
                ...filters,
                duration_min: e.target.value ? Number(e.target.value) : undefined,
              })
            }
            className="h-8 w-20 text-sm"
          />
          <span className="text-gray-400">to</span>
          <Input
            type="number"
            placeholder="Max"
            value={filters.duration_max || ""}
            onChange={(e) =>
              onChange({
                ...filters,
                duration_max: e.target.value ? Number(e.target.value) : undefined,
              })
            }
            className="h-8 w-20 text-sm"
          />
        </div>
      </div>

      {/* Budget */}
      <div>
        <h4 className="font-semibold text-sm mb-2">Max Budget (USD/person)</h4>
        <Input
          type="number"
          placeholder="e.g. 1000"
          value={filters.budget_max || ""}
          onChange={(e) =>
            onChange({
              ...filters,
              budget_max: e.target.value ? Number(e.target.value) : undefined,
            })
          }
          className="h-8 text-sm"
        />
      </div>

      {/* Difficulty */}
      <div>
        <h4 className="font-semibold text-sm mb-2">Difficulty</h4>
        <div className="space-y-1.5">
          {DIFFICULTIES.map((d) => (
            <label key={d.value} className="flex items-center gap-2 cursor-pointer text-sm">
              <input
                type="radio"
                name="difficulty"
                checked={filters.difficulty === d.value}
                onChange={() =>
                  onChange({
                    ...filters,
                    difficulty: filters.difficulty === d.value ? undefined : d.value,
                  })
                }
              />
              {d.label}
            </label>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0">
        <div className="sticky top-20 p-4 border rounded-xl bg-white">
          <h3 className="font-bold text-lg mb-4">Filters</h3>
          <FilterContent />
        </div>
      </aside>

      {/* Mobile Filter Sheet */}
      <div className="lg:hidden">
        <Sheet>
          <SheetTrigger>
            <Button variant="outline" size="sm" className="gap-2">
              <SlidersHorizontal className="h-4 w-4" />
              Filters
              {activeCount > 0 && (
                <Badge variant="secondary" className="ml-1">
                  {activeCount}
                </Badge>
              )}
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-80 overflow-y-auto">
            <SheetHeader>
              <SheetTitle>Filters</SheetTitle>
            </SheetHeader>
            <div className="mt-4">
              <FilterContent />
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </>
  );
}
