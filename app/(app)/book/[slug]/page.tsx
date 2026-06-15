"use client";

import { useState, useEffect, use } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Users, Clock, MapPin } from "lucide-react";
import Link from "next/link";

const ADDONS = [
  {
    id: "transfer",
    name: "Airport Transfer",
    description: "Private car pickup from airport to hotel",
    price: 35,
    icon: "🚗",
  },
  {
    id: "sim",
    name: "Vietnam SIM Card",
    description: "10GB data, 30 days validity",
    price: 15,
    icon: "📱",
  },
  {
    id: "insurance",
    name: "Travel Insurance",
    description: "Medical + trip cancellation coverage",
    price: 45,
    icon: "🛡️",
  },
  {
    id: "visa",
    name: "Visa Assistance",
    description: "E-visa application support",
    price: 20,
    icon: "📋",
  },
] as const;

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default function BookTourPage({ params }: PageProps) {
  const { slug } = use(params);
  const router = useRouter();
  const [tour, setTour] = useState<any>(null);
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);
  const [guests, setGuests] = useState(1);
  const [guestDetails, setGuestDetails] = useState([
    { name: "", email: "", nationality: "", passport: "" },
  ]);

  // Load tour from URL param (in production, fetch from API)
  useEffect(() => {
    fetch(
      `https://oxbzrxvcidjxogauhplh.supabase.co/rest/v1/tours?slug=eq.${slug}&select=*`,
      {
        headers: {
          apikey:
            "sb_publishable_y8JHJ3iUIUeTXtwbr2i3Xg_QCye2GgZ",
        },
      }
    )
      .then((r) => r.json())
      .then((data) => setTour(data[0] || null));
  }, [slug]);

  const updateGuest = (index: number, field: string, value: string) => {
    const updated = [...guestDetails];
    updated[index] = { ...updated[index], [field]: value };
    setGuestDetails(updated);
  };

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((a) => a !== id) : [...prev, id]
    );
  };

  const addonsTotal = selectedAddons.reduce((sum, id) => {
    const addon = ADDONS.find((a) => a.id === id);
    return sum + (addon?.price || 0);
  }, 0);

  const basePrice = tour?.type === "group" ? tour?.price_per_person_usd || 0 : (tour?.base_price_usd || 0) / Math.max(guests, 1);
  const tourTotal = tour?.type === "group" ? basePrice * guests : (tour?.base_price_usd || 0);
  const total = tourTotal + addonsTotal;

  if (!tour) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <p className="text-gray-400">Loading tour...</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-gray-500 mb-8">
        <Link href="/tours" className="hover:text-primary">
          Tours
        </Link>
        <span>/</span>
        <Link href={`/tours/${slug}`} className="hover:text-primary">
          {tour.title}
        </Link>
        <span>/</span>
        <span className="text-gray-900">Book</span>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Main Form */}
        <div className="flex-1">
          <h1 className="text-2xl font-bold mb-2">Complete Your Booking</h1>
          <p className="text-gray-600 mb-8">
            {tour.title} — {tour.duration_days} days in{" "}
            {tour.regions?.map((r: string) => r).join(", ")}
          </p>

          {/* Guest Count */}
          <div className="mb-8">
            <h2 className="font-semibold text-lg mb-3 flex items-center gap-2">
              <Users className="h-5 w-5" /> Guests
            </h2>
            <div className="flex items-center gap-3">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setGuests(Math.max(1, guests - 1))}
              >
                -
              </Button>
              <span className="w-8 text-center font-bold">{guests}</span>
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  setGuests(guests + 1);
                  setGuestDetails([
                    ...guestDetails,
                    { name: "", email: "", nationality: "", passport: "" },
                  ]);
                }}
              >
                +
              </Button>
            </div>
          </div>

          {/* Guest Details */}
          {guestDetails.map((guest, i) => (
            <div key={i} className="mb-6 p-4 border rounded-lg">
              <h3 className="font-medium mb-3">
                {i === 0 ? "Lead Guest" : `Guest ${i + 1}`}
              </h3>
              <div className="grid sm:grid-cols-2 gap-3">
                <Input
                  placeholder="Full name"
                  value={guest.name}
                  onChange={(e) => updateGuest(i, "name", e.target.value)}
                />
                <Input
                  placeholder="Email"
                  type="email"
                  value={guest.email}
                  onChange={(e) => updateGuest(i, "email", e.target.value)}
                />
                <Input
                  placeholder="Nationality"
                  value={guest.nationality}
                  onChange={(e) => updateGuest(i, "nationality", e.target.value)}
                />
                <Input
                  placeholder="Passport number"
                  value={guest.passport}
                  onChange={(e) => updateGuest(i, "passport", e.target.value)}
                />
              </div>
            </div>
          ))}

          {/* Special Requests */}
          <div className="mb-8">
            <h3 className="font-medium mb-2">Special Requests</h3>
            <Textarea
              placeholder="Dietary requirements, accessibility needs, etc."
              className="text-sm"
              rows={3}
            />
          </div>

          {/* Add-ons */}
          <div className="mb-8">
            <h2 className="font-semibold text-lg mb-3">Add-ons (Optional)</h2>
            <div className="grid sm:grid-cols-2 gap-3">
              {ADDONS.map((addon) => (
                <button
                  key={addon.id}
                  onClick={() => toggleAddon(addon.id)}
                  className={`flex items-start gap-3 p-3 border rounded-lg text-left transition-all ${
                    selectedAddons.includes(addon.id)
                      ? "border-primary bg-primary/5"
                      : "hover:border-gray-300"
                  }`}
                >
                  <span className="text-xl">{addon.icon}</span>
                  <div>
                    <p className="font-medium text-sm">
                      {addon.name}
                      {selectedAddons.includes(addon.id) && " ✓"}
                    </p>
                    <p className="text-xs text-gray-500">{addon.description}</p>
                    <p className="text-sm font-semibold text-primary mt-1">
                      +${addon.price}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Continue Button */}
          <div className="flex justify-end">
            <Button
              size="lg"
              onClick={() => {
                // Store in sessionStorage and continue to checkout
                const bookingData = {
                  tourSlug: slug,
                  guests,
                  guestDetails,
                  selectedAddons,
                  total,
                };
                sessionStorage.setItem("booking_data", JSON.stringify(bookingData));
                router.push(`/book/${slug}/addons`);
              }}
              className="gap-2"
            >
              Continue to Add-ons
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Sidebar Summary */}
        <div className="lg:w-80 shrink-0">
          <div className="rounded-xl border p-5 sticky top-20 bg-white">
            <h3 className="font-bold text-lg mb-4">Booking Summary</h3>
            <div className="text-sm space-y-2">
              <div className="flex items-center gap-2">
                <Badge variant="secondary">{tour.type}</Badge>
                <Badge variant="outline" className="flex items-center gap-1">
                  <Clock className="h-3 w-3" /> {tour.duration_days}d
                </Badge>
              </div>
              <p className="font-semibold">{tour.title}</p>
              <div className="flex justify-between text-gray-600 pt-2 border-t">
                <span>
                  {tour.type === "group" ? `$${basePrice} × ${guests}` : "Base price"}
                </span>
                <span>${tourTotal.toLocaleString()}</span>
              </div>
              {selectedAddons.map((id) => {
                const a = ADDONS.find((x) => x.id === id);
                return a ? (
                  <div key={id} className="flex justify-between text-gray-500">
                    <span>{a.name}</span>
                    <span>+${a.price}</span>
                  </div>
                ) : null;
              })}
              <div className="flex justify-between font-bold text-lg pt-2 border-t">
                <span>Total</span>
                <span className="text-primary">${total.toLocaleString()}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
