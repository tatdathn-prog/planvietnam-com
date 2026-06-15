-- Migration: 002_rls_policies
-- Row Level Security policies for PlanVietnam.com

-- ============================================================
-- PROFILES: users can only read/write their own row
-- ============================================================
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own profile"
  ON profiles FOR SELECT
  USING (auth.uid() = id);

CREATE POLICY "Users can update own profile"
  ON profiles FOR UPDATE
  USING (auth.uid() = id);

CREATE POLICY "Users can insert own profile"
  ON profiles FOR INSERT
  WITH CHECK (auth.uid() = id);

-- ============================================================
-- TOURS: public read, authenticated write (admin via service role)
-- ============================================================
ALTER TABLE tours ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view published tours"
  ON tours FOR SELECT
  USING (is_published = true);

-- ============================================================
-- TOUR DEPARTURES: public read
-- ============================================================
ALTER TABLE tour_departures ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view open departures"
  ON tour_departures FOR SELECT
  USING (status IN ('open', 'filling'));

-- ============================================================
-- DESTINATIONS: public read
-- ============================================================
ALTER TABLE destinations ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view destinations"
  ON destinations FOR SELECT
  USING (true);

-- ============================================================
-- BOOKINGS: users see only their own
-- ============================================================
ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own bookings"
  ON bookings FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create bookings"
  ON bookings FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own bookings"
  ON bookings FOR UPDATE
  USING (auth.uid() = user_id);

-- ============================================================
-- ITINERARIES: users see own + public ones
-- ============================================================
ALTER TABLE itineraries ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own itineraries"
  ON itineraries FOR SELECT
  USING (auth.uid() = user_id OR is_public = true);

CREATE POLICY "Users can create itineraries"
  ON itineraries FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own itineraries"
  ON itineraries FOR UPDATE
  USING (auth.uid() = user_id);

-- ============================================================
-- CHAT SESSIONS: users see only their own
-- ============================================================
ALTER TABLE chat_sessions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own chat sessions"
  ON chat_sessions FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can manage own chat sessions"
  ON chat_sessions FOR ALL
  USING (auth.uid() = user_id);

-- ============================================================
-- BLOG POSTS: public read published
-- ============================================================
ALTER TABLE blog_posts ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view published posts"
  ON blog_posts FOR SELECT
  USING (is_published = true);

-- ============================================================
-- REVIEWS: public read published, users create own
-- ============================================================
ALTER TABLE reviews ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view published reviews"
  ON reviews FOR SELECT
  USING (is_published = true);

CREATE POLICY "Users can create own reviews"
  ON reviews FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- ============================================================
-- VISA GUIDES: public read
-- ============================================================
ALTER TABLE visa_guides ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view visa guides"
  ON visa_guides FOR SELECT
  USING (true);
