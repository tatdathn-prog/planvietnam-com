export type BookingType = "group" | "private";
export type BookingStatus = "pending" | "confirmed" | "cancelled" | "completed";

export interface GuestDetail {
  name: string;
  email?: string;
  nationality: string;
  passport_number?: string;
}

export interface Booking {
  id: string;
  user_id: string;
  tour_id: string;
  departure_id: string | null;
  booking_type: BookingType;
  guests: number;
  total_usd: number;
  status: BookingStatus;
  stripe_payment_intent_id: string | null;
  guest_details: GuestDetail[];
  special_requests: string | null;
  created_at: string;
}

export interface BookingCreateInput {
  user_id: string;
  tour_id: string;
  departure_id?: string;
  booking_type: BookingType;
  guests: number;
  total_usd: number;
  guest_details: GuestDetail[];
  special_requests?: string;
}
