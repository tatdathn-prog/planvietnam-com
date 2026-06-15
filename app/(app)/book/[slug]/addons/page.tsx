"use client";

import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { ArrowRight, ArrowLeft } from "lucide-react";
import { useEffect, useState } from "react";

const ADDONS = [
  { id: "transfer", name: "Airport Transfer", price: 35, icon: "🚗" },
  { id: "sim", name: "Vietnam SIM Card", price: 15, icon: "📱" },
  { id: "insurance", name: "Travel Insurance", price: 45, icon: "🛡️" },
  { id: "visa", name: "Visa Assistance", price: 20, icon: "📋" },
] as const;

export default function AddonsPage() {
  const router = useRouter();
  const [bookingData, setBookingData] = useState<any>(null);

  useEffect(() => {
    const raw = sessionStorage.getItem("booking_data");
    if (raw) setBookingData(JSON.parse(raw));
  }, []);

  const toggleAddon = (id: string) => {
    const updated = { ...bookingData };
    updated.selectedAddons = updated.selectedAddons?.includes(id)
      ? updated.selectedAddons.filter((a: string) => a !== id)
      : [...(updated.selectedAddons || []), id];
    updated.total = calculateTotal(updated);
    setBookingData(updated);
    sessionStorage.setItem("booking_data", JSON.stringify(updated));
  };

  const calculateTotal = (data: any) => {
    const addonsTotal = (data.selectedAddons || []).reduce((sum: number, id: string) => {
      const a = ADDONS.find((x) => x.id === id);
      return sum + (a?.price || 0);
    }, 0);
    return (data.total || 0) - (data.addonsTotal || 0) + addonsTotal;
  };

  if (!bookingData) {
    return <div className="container mx-auto px-4 py-16 text-center text-gray-400">Loading...</div>;
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-2xl">
      <h1 className="text-2xl font-bold mb-2">Add Extras to Your Trip</h1>
      <p className="text-gray-600 mb-8">Optional services to make your trip smoother.</p>

      <div className="grid gap-4 mb-8">
        {ADDONS.map((addon) => {
          const selected = bookingData.selectedAddons?.includes(addon.id);
          return (
            <button
              key={addon.id}
              onClick={() => toggleAddon(addon.id)}
              className={`flex items-center justify-between p-4 border rounded-xl text-left transition-all ${
                selected ? "border-primary bg-primary/5" : "hover:border-gray-300"
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="text-2xl">{addon.icon}</span>
                <div>
                  <p className="font-medium">{addon.name}</p>
                  <p className="text-sm text-primary font-semibold">+${addon.price}</p>
                </div>
              </div>
              <div
                className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                  selected ? "bg-primary border-primary text-white" : "border-gray-300"
                }`}
              >
                {selected && "✓"}
              </div>
            </button>
          );
        })}
      </div>

      <div className="flex justify-between">
        <Button variant="outline" onClick={() => router.back()} className="gap-2">
          <ArrowLeft className="h-4 w-4" /> Back
        </Button>
        <Button
          size="lg"
          onClick={() => router.push("/book/checkout")}
          className="gap-2"
        >
          Continue to Payment <ArrowRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
