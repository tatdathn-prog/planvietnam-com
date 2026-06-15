"use client";

import { use, useEffect, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, Calendar, MessageCircle, ArrowRight } from "lucide-react";

interface PageProps {
  params: Promise<{ bookingId: string }>;
}

export default function ConfirmationPage({ params }: PageProps) {
  const { bookingId } = use(params);
  const [booking, setBooking] = useState<any>(null);

  useEffect(() => {
    fetch(`/api/bookings?id=${bookingId}`)
      .then((r) => r.json())
      .then((data) => setBooking(data.booking));
  }, [bookingId]);

  return (
    <div className="container mx-auto px-4 py-16 max-w-lg text-center">
      <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
      <h1 className="text-2xl font-bold mb-2">Booking Confirmed! 🎉</h1>
      <p className="text-gray-600 mb-2">
        Your Vietnam adventure is booked. Check your email for details.
      </p>

      {booking && (
        <Badge variant="outline" className="mb-6 font-mono text-sm">
          Booking ID: {booking.id.slice(0, 8)}...
        </Badge>
      )}

      <div className="bg-gray-50 rounded-xl p-6 text-left mb-8">
        <h3 className="font-semibold mb-4">What happens next?</h3>
        <div className="space-y-3 text-sm">
          <div className="flex items-start gap-3">
            <span className="text-green-500 font-bold">1</span>
            <div>
              <p className="font-medium">Confirmation Email</p>
              <p className="text-gray-500">You&apos;ll receive a confirmation email with all details within 5 minutes.</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <span className="text-green-500 font-bold">2</span>
            <div>
              <p className="font-medium">Guide Assignment</p>
              <p className="text-gray-500">We&apos;ll assign your expert local guide and share their contact info.</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <span className="text-green-500 font-bold">3</span>
            <div>
              <p className="font-medium">Trip Starts!</p>
              <p className="text-gray-500">Pack your bags and get ready for an unforgettable Vietnam experience!</p>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        <Link href="/account/bookings">
          <Button variant="outline" className="gap-2">
            <Calendar className="h-4 w-4" /> View My Bookings
          </Button>
        </Link>
        <Link href="/plan/chat">
          <Button className="gap-2">
            <MessageCircle className="h-4 w-4" /> Talk to AI Concierge
          </Button>
        </Link>
        <Link href="/tours">
          <Button variant="outline" className="gap-2">
            Explore More Tours <ArrowRight className="h-4 w-4" />
          </Button>
        </Link>
      </div>
    </div>
  );
}
