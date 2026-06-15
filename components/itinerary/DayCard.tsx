"use client";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Clock, MapPin, Utensils, Bus } from "lucide-react";
import type { DayPlan } from "@/types/itinerary";

interface DayCardProps {
  day: DayPlan;
  isExpanded?: boolean;
  onToggle?: () => void;
}

export function DayCard({ day, isExpanded = false, onToggle }: DayCardProps) {
  return (
    <Card className="overflow-hidden">
      <button
        onClick={onToggle}
        className="w-full text-left p-4 hover:bg-gray-50 transition-colors"
      >
        <div className="flex items-center justify-between">
          <div>
            <Badge variant="outline" className="mb-1 text-xs">
              Day {day.day_number}
            </Badge>
            <h4 className="font-semibold text-sm">{day.title}</h4>
          </div>
          <div className="flex items-center gap-1 text-xs text-gray-500">
            <MapPin className="h-3 w-3" />
            {day.location}
          </div>
        </div>
      </button>

      {isExpanded && (
        <CardContent className="px-4 pb-4 pt-0 border-t">
          <p className="text-sm text-gray-600 mb-3">{day.description}</p>

          {/* Activities Timeline */}
          <div className="space-y-3 mb-4">
            {day.activities.map((activity, i) => (
              <div key={i} className="flex gap-3">
                <div className="flex flex-col items-center">
                  <div className="w-2 h-2 rounded-full bg-primary mt-1.5" />
                  {i < day.activities.length - 1 && (
                    <div className="w-px h-full bg-gray-200 my-1" />
                  )}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-medium text-primary">
                      {activity.time}
                    </span>
                    <span className="text-xs text-gray-400 flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {activity.duration_hours}h
                    </span>
                  </div>
                  <p className="text-sm text-gray-700 mt-0.5">
                    {activity.activity}
                  </p>
                  {activity.notes && (
                    <p className="text-xs text-gray-400 mt-0.5">
                      {activity.notes}
                    </p>
                  )}
                  {activity.cost_usd && (
                    <span className="text-xs text-green-600 font-medium">
                      ~${activity.cost_usd}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Meals */}
          <div className="flex items-center gap-2 text-xs text-gray-500 mb-3">
            <Utensils className="h-3 w-3" />
            <span>
              🥐 {day.meals.breakfast || "—"} · 🍜 {day.meals.lunch || "—"} · 🍛{" "}
              {day.meals.dinner || "—"}
            </span>
          </div>

          {/* Transport */}
          <div className="flex items-center gap-2 text-xs text-gray-500 mb-3">
            <Bus className="h-3 w-3" />
            {day.transport}
          </div>

          {/* Accommodation */}
          <div className="bg-gray-50 rounded-lg p-3">
            <p className="text-xs font-medium text-gray-500 mb-2">
              Accommodation
            </p>
            <div className="grid grid-cols-3 gap-2 text-xs">
              <div>
                <span className="text-gray-400">Budget</span>
                <p className="font-medium">{day.accommodation_suggestion.budget}</p>
              </div>
              <div>
                <span className="text-gray-400">Mid-range</span>
                <p className="font-medium">{day.accommodation_suggestion.midrange}</p>
              </div>
              <div>
                <span className="text-gray-400">Luxury</span>
                <p className="font-medium">{day.accommodation_suggestion.luxury}</p>
              </div>
            </div>
          </div>
        </CardContent>
      )}
    </Card>
  );
}
