import { createServiceClient } from "@/lib/supabase/server";
import type { Booking, BookingCreateInput } from "@/types/booking";

export async function createBooking(data: BookingCreateInput): Promise<Booking> {
  const supabase = createServiceClient();
  const { data: booking, error } = await supabase
    .from("bookings")
    .insert({
      user_id: data.user_id,
      tour_id: data.tour_id,
      departure_id: data.departure_id || null,
      booking_type: data.booking_type,
      guests: data.guests,
      total_usd: data.total_usd,
      guest_details: data.guest_details,
      special_requests: data.special_requests || null,
      status: "pending",
    })
    .select()
    .single();

  if (error) throw error;
  return booking as Booking;
}

export async function getBookingById(id: string): Promise<Booking | null> {
  const supabase = createServiceClient();
  const { data, error } = await supabase
    .from("bookings")
    .select("*")
    .eq("id", id)
    .single();

  if (error) return null;
  return data as Booking;
}

export async function getUserBookings(userId: string): Promise<Booking[]> {
  const supabase = createServiceClient();
  const { data, error } = await supabase
    .from("bookings")
    .select("*")
    .eq("user_id", userId)
    .order("created_at", { ascending: false });

  if (error) throw error;
  return data as Booking[];
}

export async function updateBookingStatus(
  id: string,
  status: string
): Promise<void> {
  const supabase = createServiceClient();
  const { error } = await supabase
    .from("bookings")
    .update({ status })
    .eq("id", id);

  if (error) throw error;
}
