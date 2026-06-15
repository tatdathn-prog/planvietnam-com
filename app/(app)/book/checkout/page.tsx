"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { loadStripe } from "@stripe/stripe-js";
import { Elements, PaymentElement, useStripe, useElements } from "@stripe/react-stripe-js";
import { Lock, Shield, ArrowLeft, Loader2 } from "lucide-react";

const stripePromise = loadStripe(
  process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY || ""
);

function CheckoutForm({
  clientSecret,
  bookingData,
  onSuccess,
}: {
  clientSecret: string;
  bookingData: any;
  onSuccess: (id: string) => void;
}) {
  const stripe = useStripe();
  const elements = useElements();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async () => {
    if (!stripe || !elements) return;
    setLoading(true);
    setError("");

    const { error: submitError } = await elements.submit();
    if (submitError) {
      setError(submitError.message || "Payment failed");
      setLoading(false);
      return;
    }

    // Create booking first
    const bookingRes = await fetch("/api/bookings", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        tour_id: bookingData.tourSlug,
        booking_type: "group",
        guests: bookingData.guests,
        total_usd: bookingData.total,
        guest_details: bookingData.guestDetails,
      }),
    });
    const { booking } = await bookingRes.json();

    if (!booking?.id) {
      setError("Failed to create booking");
      setLoading(false);
      return;
    }

    const { error: confirmError } = await stripe.confirmPayment({
      elements,
      clientSecret,
      confirmParams: {
        return_url: `${window.location.origin}/book/confirmation/${booking.id}`,
      },
      redirect: "if_required",
    });

    if (confirmError) {
      setError(confirmError.message || "Payment failed");
    } else {
      onSuccess(booking.id);
    }
    setLoading(false);
  };

  return (
    <div>
      <PaymentElement />
      {error && (
        <p className="text-red-500 text-sm mt-3">{error}</p>
      )}
      <Button
        className="w-full mt-6"
        size="lg"
        onClick={handleSubmit}
        disabled={!stripe || loading}
      >
        {loading ? (
          <Loader2 className="h-4 w-4 animate-spin mr-2" />
        ) : (
          <Lock className="h-4 w-4 mr-2" />
        )}
        Pay ${bookingData?.total?.toLocaleString() || 0}
      </Button>
      <p className="text-xs text-gray-400 text-center mt-2 flex items-center justify-center gap-1">
        <Shield className="h-3 w-3" /> Secured by Stripe
      </p>
    </div>
  );
}

export default function CheckoutPage() {
  const router = useRouter();
  const [bookingData, setBookingData] = useState<any>(null);
  const [clientSecret, setClientSecret] = useState("");

  useEffect(() => {
    const raw = sessionStorage.getItem("booking_data");
    if (!raw) {
      router.push("/tours");
      return;
    }
    const data = JSON.parse(raw);
    setBookingData(data);

    fetch("/api/payments/create-intent", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ amount: data.total }),
    })
      .then((r) => r.json())
      .then((res) => setClientSecret(res.clientSecret));
  }, [router]);

  if (!bookingData || !clientSecret) {
    return (
      <div className="max-w-5xl mx-auto px-4 py-16 text-center">
        <Loader2 className="h-8 w-8 animate-spin mx-auto text-primary" />
        <p className="text-gray-400 mt-4">Loading checkout...</p>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 max-w-2xl">
      <Button variant="ghost" onClick={() => router.back()} className="mb-4 gap-2">
        <ArrowLeft className="h-4 w-4" /> Back
      </Button>

      <h1 className="text-2xl font-bold mb-2">Secure Payment</h1>

      <div className="grid md:grid-cols-5 gap-8 mt-6">
        <div className="md:col-span-3">
          <Elements stripe={stripePromise} options={{ clientSecret }}>
            <CheckoutForm
              clientSecret={clientSecret}
              bookingData={bookingData}
              onSuccess={(bookingId) => router.push(`/book/confirmation/${bookingId}`)}
            />
          </Elements>
        </div>

        <div className="md:col-span-2">
          <div className="bg-gray-50 rounded-xl p-4">
            <h3 className="font-semibold text-sm mb-3">Order Summary</h3>
            <div className="text-sm space-y-2">
              <div className="flex justify-between">
                <span className="text-gray-600">
                  {bookingData.guests} guest{bookingData.guests > 1 ? "s" : ""}
                </span>
                <span>${bookingData.total}</span>
              </div>
              <div className="border-t pt-2">
                <div className="flex justify-between font-bold">
                  <span>Total</span>
                  <span>${bookingData.total}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-4 p-3 bg-blue-50 rounded-lg text-xs text-blue-800">
            <p className="font-medium mb-1">Cancellation Policy</p>
            <p>Free cancellation up to 48 hours before departure. 50% refund within 48 hours.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
