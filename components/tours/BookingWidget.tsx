"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Minus, Plus, Users } from "lucide-react";
import Link from "next/link";

interface BookingWidgetProps {
  tourSlug: string;
  tourType: "group" | "private";
  pricePerPerson?: number;
  priceBase?: number;
}

export function BookingWidget({
  tourSlug,
  tourType,
  pricePerPerson,
  priceBase,
}: BookingWidgetProps) {
  const [guests, setGuests] = useState(tourType === "private" ? 2 : 1);

  const basePrice = tourType === "group" ? pricePerPerson || 0 : priceBase || 0;
  const total = tourType === "group" ? basePrice * guests : basePrice;

  return (
    <div className="rounded-xl border bg-white p-5 shadow-sm">
      {/* Price */}
      <div className="mb-4">
        <span className="text-sm text-gray-500">
          {tourType === "group" ? "From" : "Starting at"}
        </span>
        <p className="text-2xl font-bold text-primary">
          ${basePrice.toLocaleString()}
          {tourType === "group" && (
            <span className="text-sm font-normal text-gray-500">/person</span>
          )}
        </p>
      </div>

      {/* Date */}
      <div className="mb-3">
        <label className="text-sm font-medium text-gray-700 mb-1 block">
          Travel Date
        </label>
        {tourType === "group" ? (
          <select className="w-full rounded-md border px-3 py-2 text-sm">
            <option>Select departure date</option>
            <option>July 2025</option>
            <option>August 2025</option>
            <option>September 2025</option>
          </select>
        ) : (
          <Input type="date" className="text-sm" />
        )}
      </div>

      {/* Guests */}
      <div className="mb-4">
        <label className="text-sm font-medium text-gray-700 mb-1 block">
          Guests
        </label>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="icon"
            className="h-8 w-8"
            onClick={() => setGuests(Math.max(tourType === "private" ? 2 : 1, guests - 1))}
          >
            <Minus className="h-3 w-3" />
          </Button>
          <span className="w-8 text-center font-medium text-sm">{guests}</span>
          <Button
            variant="outline"
            size="icon"
            className="h-8 w-8"
            onClick={() => setGuests(guests + 1)}
          >
            <Plus className="h-3 w-3" />
          </Button>
          <Users className="h-4 w-4 text-gray-400 ml-1" />
        </div>
      </div>

      {/* Total */}
      <div className="border-t pt-3 mb-4">
        <div className="flex justify-between text-sm mb-1">
          <span className="text-gray-600">
            {tourType === "group"
              ? `${basePrice} × ${guests} guests`
              : "Base price"}
          </span>
          <span className="font-medium">${total.toLocaleString()}</span>
        </div>
        <div className="flex justify-between font-bold text-lg">
          <span>Total</span>
          <span className="text-primary">${total.toLocaleString()}</span>
        </div>
      </div>

      {/* CTAs */}
      <Link href={`/book/${tourSlug}`}>
        <Button className="w-full mb-2" size="lg">
          Book Now
        </Button>
      </Link>
      <Link href={`/plan/chat`}>
        <Button variant="outline" className="w-full" size="lg">
          Ask AI Concierge
        </Button>
      </Link>

      <p className="text-xs text-gray-400 text-center mt-3">
        No payment required to chat. Free cancellation up to 48h.
      </p>
    </div>
  );
}
