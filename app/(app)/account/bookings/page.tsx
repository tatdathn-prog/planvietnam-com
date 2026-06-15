"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export default function BookingsPage() {
  const [bookings, setBookings] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/bookings?user_id=me")
      .then((r) => r.json())
      .then((data) => setBookings(data.bookings || []))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 max-w-4xl">
      <h1 className="text-2xl font-bold mb-6">My Bookings</h1>

      {loading ? (
        <p className="text-gray-400">Loading...</p>
      ) : bookings.length === 0 ? (
        <div className="text-center py-16 border rounded-xl">
          <p className="text-gray-500 text-lg mb-2">No bookings yet</p>
          <p className="text-gray-400 text-sm mb-4">
            Start planning your Vietnam adventure!
          </p>
          <Link href="/tours">
            <Button>Browse Tours</Button>
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {bookings.map((b) => (
            <div
              key={b.id}
              className="border rounded-lg p-4 flex items-center justify-between"
            >
              <div>
                <p className="font-medium">{b.tours?.title || "Tour"}</p>
                <div className="flex gap-2 mt-1">
                  <Badge
                    variant={
                      b.status === "confirmed"
                        ? "default"
                        : b.status === "cancelled"
                        ? "destructive"
                        : "secondary"
                    }
                  >
                    {b.status}
                  </Badge>
                  <span className="text-sm text-gray-500">
                    {b.guests} guest{b.guests > 1 ? "s" : ""} · $
                    {b.total_usd}
                  </span>
                </div>
              </div>
              <Link href={`/book/confirmation/${b.id}`}>
                <Button variant="outline" size="sm" className="gap-1">
                  Details <ArrowRight className="h-3 w-3" />
                </Button>
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
