import { NextRequest, NextResponse } from "next/server";
import { createServiceClient } from "@/lib/supabase/server";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const supabase = createServiceClient();
    const { data: booking, error } = await supabase
      .from("bookings")
      .insert({
        user_id: body.user_id || null,
        tour_id: body.tour_id,
        departure_id: body.departure_id || null,
        booking_type: body.booking_type,
        guests: body.guests,
        total_usd: body.total_usd,
        guest_details: body.guest_details || [],
        special_requests: body.special_requests || null,
        status: "pending",
      })
      .select("*")
      .single();

    if (error) {
      console.error("Create booking error:", error);
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ booking });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const userId = searchParams.get("user_id");
  const bookingId = searchParams.get("id");

  const supabase = createServiceClient();

  if (bookingId) {
    const { data, error } = await supabase
      .from("bookings")
      .select("*, tours(*), tour_departures(*)")
      .eq("id", bookingId)
      .single();

    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    return NextResponse.json({ booking: data });
  }

  if (userId) {
    const { data, error } = await supabase
      .from("bookings")
      .select("*, tours(*)")
      .eq("user_id", userId)
      .order("created_at", { ascending: false });

    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    return NextResponse.json({ bookings: data });
  }

  return NextResponse.json({ error: "Missing user_id or id" }, { status: 400 });
}
