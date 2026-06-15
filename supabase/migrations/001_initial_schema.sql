-- Migration: 001_initial_schema
-- Creates all core tables for PlanVietnam.com

-- ============================================================
-- PROFILES (extends Supabase Auth users)
-- ============================================================
CREATE TABLE IF NOT EXISTS profiles (
  id UUID REFERENCES auth.users PRIMARY KEY,
  full_name TEXT,
  nationality TEXT,
  preferred_language TEXT DEFAULT 'en',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- TOURS
-- ============================================================
CREATE TABLE IF NOT EXISTS tours (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  slug TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  type TEXT CHECK (type IN ('group', 'private')) NOT NULL,
  duration_days INTEGER NOT NULL,
  regions TEXT[] NOT NULL,
  highlights TEXT[] DEFAULT '{}',
  inclusions TEXT[] DEFAULT '{}',
  exclusions TEXT[] DEFAULT '{}',
  min_group_size INTEGER DEFAULT 1,
  max_group_size INTEGER,
  base_price_usd DECIMAL(10,2),
  price_per_person_usd DECIMAL(10,2),
  difficulty TEXT CHECK (difficulty IN ('easy', 'moderate', 'challenging')),
  travel_style TEXT[] DEFAULT '{}',
  thumbnail_url TEXT,
  gallery_urls TEXT[] DEFAULT '{}',
  meta_title TEXT,
  meta_description TEXT,
  seo_content TEXT,
  is_published BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- TOUR DEPARTURES (for group tours)
-- ============================================================
CREATE TABLE IF NOT EXISTS tour_departures (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  tour_id UUID REFERENCES tours(id) ON DELETE CASCADE,
  departure_date DATE NOT NULL,
  slots_total INTEGER NOT NULL,
  slots_available INTEGER NOT NULL,
  price_override_usd DECIMAL(10,2),
  status TEXT CHECK (status IN ('open', 'filling', 'full', 'cancelled')) DEFAULT 'open',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- DESTINATIONS
-- ============================================================
CREATE TABLE IF NOT EXISTS destinations (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  slug TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  region TEXT CHECK (region IN ('north', 'central', 'south')) NOT NULL,
  short_description TEXT,
  long_description TEXT,
  best_months INTEGER[] DEFAULT '{}',
  thumbnail_url TEXT,
  gallery_urls TEXT[] DEFAULT '{}',
  lat DECIMAL(9,6),
  lng DECIMAL(9,6),
  meta_title TEXT,
  meta_description TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- BOOKINGS
-- ============================================================
CREATE TABLE IF NOT EXISTS bookings (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES profiles(id),
  tour_id UUID REFERENCES tours(id),
  departure_id UUID REFERENCES tour_departures(id),
  booking_type TEXT CHECK (booking_type IN ('group', 'private')) NOT NULL DEFAULT 'group',
  guests INTEGER NOT NULL DEFAULT 1,
  total_usd DECIMAL(10,2) NOT NULL,
  status TEXT CHECK (status IN ('pending', 'confirmed', 'cancelled', 'completed')) DEFAULT 'pending',
  stripe_payment_intent_id TEXT,
  guest_details JSONB DEFAULT '[]',
  special_requests TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- ITINERARIES (AI-generated)
-- ============================================================
CREATE TABLE IF NOT EXISTS itineraries (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES profiles(id),
  share_token TEXT UNIQUE DEFAULT gen_random_uuid()::TEXT,
  title TEXT,
  duration_days INTEGER,
  regions TEXT[] DEFAULT '{}',
  travel_style TEXT[] DEFAULT '{}',
  budget_tier TEXT CHECK (budget_tier IN ('budget', 'midrange', 'luxury')),
  group_size INTEGER DEFAULT 1,
  itinerary_data JSONB NOT NULL DEFAULT '{}',
  linked_tours UUID[] DEFAULT '{}',
  is_public BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- CHAT SESSIONS (AI concierge)
-- ============================================================
CREATE TABLE IF NOT EXISTS chat_sessions (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES profiles(id),
  session_data JSONB DEFAULT '[]',
  last_intent TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- BLOG POSTS
-- ============================================================
CREATE TABLE IF NOT EXISTS blog_posts (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  slug TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  excerpt TEXT,
  content TEXT NOT NULL,
  author TEXT DEFAULT 'PlanVietnam.com Team',
  tags TEXT[] DEFAULT '{}',
  category TEXT,
  thumbnail_url TEXT,
  meta_title TEXT,
  meta_description TEXT,
  reading_time_mins INTEGER,
  is_published BOOLEAN DEFAULT false,
  published_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- REVIEWS
-- ============================================================
CREATE TABLE IF NOT EXISTS reviews (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  tour_id UUID REFERENCES tours(id) ON DELETE CASCADE,
  user_id UUID REFERENCES profiles(id),
  booking_id UUID REFERENCES bookings(id),
  rating INTEGER CHECK (rating BETWEEN 1 AND 5),
  title TEXT,
  body TEXT,
  reviewer_name TEXT,
  reviewer_nationality TEXT,
  is_verified BOOLEAN DEFAULT false,
  is_published BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- VISA GUIDES (SEO pages per nationality)
-- ============================================================
CREATE TABLE IF NOT EXISTS visa_guides (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  nationality TEXT UNIQUE NOT NULL,
  country_name TEXT NOT NULL,
  visa_required BOOLEAN,
  visa_on_arrival BOOLEAN,
  e_visa_available BOOLEAN,
  visa_free_days INTEGER,
  e_visa_fee_usd DECIMAL(6,2),
  processing_days INTEGER,
  requirements TEXT[] DEFAULT '{}',
  notes TEXT,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- INDEXES
-- ============================================================
CREATE INDEX IF NOT EXISTS idx_tours_type ON tours(type);
CREATE INDEX IF NOT EXISTS idx_tours_slug ON tours(slug);
CREATE INDEX IF NOT EXISTS idx_tours_published ON tours(is_published);
CREATE INDEX IF NOT EXISTS idx_tours_regions ON tours USING GIN(regions);
CREATE INDEX IF NOT EXISTS idx_tour_departures_tour ON tour_departures(tour_id);
CREATE INDEX IF NOT EXISTS idx_destinations_region ON destinations(region);
CREATE INDEX IF NOT EXISTS idx_destinations_slug ON destinations(slug);
CREATE INDEX IF NOT EXISTS idx_bookings_user ON bookings(user_id);
CREATE INDEX IF NOT EXISTS idx_bookings_status ON bookings(status);
CREATE INDEX IF NOT EXISTS idx_itineraries_user ON itineraries(user_id);
CREATE INDEX IF NOT EXISTS idx_itineraries_token ON itineraries(share_token);
CREATE INDEX IF NOT EXISTS idx_reviews_tour ON reviews(tour_id);
CREATE INDEX IF NOT EXISTS idx_blog_posts_published ON blog_posts(is_published);
CREATE INDEX IF NOT EXISTS idx_blog_posts_slug ON blog_posts(slug);
