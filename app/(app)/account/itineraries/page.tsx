"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { MapIcon } from "lucide-react";

export default function ItinerariesPage() {
  const [itineraries, setItineraries] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // This would normally fetch from API with auth
    setItineraries([]);
    setLoading(false);
  }, []);

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 max-w-4xl">
      <h1 className="text-2xl font-bold mb-6">Saved Itineraries</h1>

      {loading ? (
        <p className="text-gray-400">Loading...</p>
      ) : itineraries.length === 0 ? (
        <div className="text-center py-16 border rounded-xl">
          <MapIcon className="h-12 w-12 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500 text-lg mb-2">No itineraries yet</p>
          <p className="text-gray-400 text-sm mb-4">
            Create your first AI-powered Vietnam itinerary!
          </p>
          <Link href="/plan/chat">
            <Button>Create Itinerary</Button>
          </Link>
        </div>
      ) : (
        <div className="grid gap-4">
          {itineraries.map((i) => (
            <Link
              key={i.id}
              href={`/plan/${i.share_token}`}
              className="border rounded-lg p-4 hover:shadow-md transition-shadow"
            >
              <p className="font-medium">{i.title}</p>
              <p className="text-sm text-gray-500">
                {i.duration_days} days · {i.budget_tier}
              </p>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
