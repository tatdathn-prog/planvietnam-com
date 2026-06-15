-- Seed data: Tours & Destinations for PlanVietnam.com

-- ============================================================
-- DESTINATIONS (8 key locations)
-- ============================================================
INSERT INTO destinations (slug, name, region, short_description, lat, lng, best_months, meta_title, meta_description)
VALUES
  ('hanoi', 'Hanoi', 'north',
   'Vietnam''s thousand-year-old capital — where ancient temples meet buzzing street life.',
   21.0278, 105.8342, ARRAY[10,11,12,1,2,3],
   'Hanoi Travel Guide 2025 | PlanVietnam.com',
   'Discover Hanoi — Vietnam''s capital city. Explore the Old Quarter, Hoan Kiem Lake, Temple of Literature, and world-famous street food.'),

  ('ha-long-bay', 'Ha Long Bay', 'north',
   'UNESCO World Heritage site with emerald waters and thousands of limestone islands.',
   20.9101, 107.1839, ARRAY[10,11,12,1,2,3,4],
   'Ha Long Bay Travel Guide 2025 | PlanVietnam.com',
   'Explore Ha Long Bay — cruises, kayaking, floating villages, and stunning limestone karsts.'),

  ('sapa', 'Sapa', 'north',
   'Mountain town with terraced rice fields, ethnic minority villages, and epic trekking.',
   22.3364, 103.8438, ARRAY[9,10,11,3,4,5],
   'Sapa Travel Guide 2025 | PlanVietnam.com',
   'Trek through Sapa''s rice terraces, visit ethnic villages, and climb Fansipan — Indochina''s highest peak.'),

  ('ninh-binh', 'Ninh Binh', 'north',
   '"Ha Long Bay on land" — dramatic limestone cliffs, rivers, and ancient temples.',
   20.2519, 105.9745, ARRAY[11,12,1,2,3,4],
   'Ninh Binh Travel Guide 2025 | PlanVietnam.com',
   'Explore Ninh Binh — Tam Coc boat rides, Hang Mua viewpoint, and ancient capital Hoa Lu.'),

  ('hoi-an', 'Hoi An', 'central',
   'Ancient trading port with lantern-lit streets, tailor shops, and incredible food.',
   15.8801, 108.3380, ARRAY[2,3,4,5,6,7,8],
   'Hoi An Travel Guide 2025 | PlanVietnam.com',
   'Discover Hoi An — UNESCO heritage town, Japanese Bridge, tailor shops, cooking classes, and lantern festival.'),

  ('da-nang', 'Da Nang', 'central',
   'Modern coastal city — Golden Bridge, Marble Mountains, and My Khe Beach.',
   16.0544, 108.2022, ARRAY[2,3,4,5,6,7,8],
   'Da Nang Travel Guide 2025 | PlanVietnam.com',
   'Visit Da Nang — Golden Bridge at Ba Na Hills, Marble Mountains, My Khe Beach, and Dragon Bridge.'),

  ('hue', 'Hue', 'central',
   'Former imperial capital with the Forbidden Purple City and royal tombs.',
   16.4637, 107.5909, ARRAY[1,2,3,4,5,6,7],
   'Hue Travel Guide 2025 | PlanVietnam.com',
   'Explore Hue — Imperial Citadel, royal tombs, Perfume River cruise, and authentic royal cuisine.'),

  ('ho-chi-minh-city', 'Ho Chi Minh City', 'south',
   'Vietnam''s largest city — dynamic, modern, with deep history and unbeatable food.',
   10.8231, 106.6297, ARRAY[11,12,1,2,3,4],
   'Ho Chi Minh City Travel Guide 2025 | PlanVietnam.com',
   'Discover Saigon — Cu Chi Tunnels, War Remnants Museum, Ben Thanh Market, and rooftop bars.'),

  ('mekong-delta', 'Mekong Delta', 'south',
   'The rice bowl of Vietnam — floating markets, lush orchards, and river life.',
   10.0344, 105.7900, ARRAY[11,12,1,2,3,4],
   'Mekong Delta Travel Guide 2025 | PlanVietnam.com',
   'Explore the Mekong Delta — floating markets, fruit orchards, boat trips, and village homestays.'),

  ('phu-quoc', 'Phu Quoc', 'south',
   'Tropical island paradise with white sand beaches and world-class seafood.',
   10.2896, 103.9850, ARRAY[11,12,1,2,3,4],
   'Phu Quoc Travel Guide 2025 | PlanVietnam.com',
   'Relax on Phu Quoc Island — pristine beaches, night markets, snorkeling, and pepper farms.');

-- ============================================================
-- GROUP TOURS (6)
-- ============================================================
INSERT INTO tours (slug, title, type, duration_days, regions, highlights, inclusions, exclusions, min_group_size, max_group_size, base_price_usd, price_per_person_usd, difficulty, travel_style, is_published, meta_title, meta_description)
VALUES
  ('classic-vietnam-discovery-10-days', 'Classic Vietnam Discovery', 'group', 10, ARRAY['north', 'central', 'south'],
   ARRAY['Hanoi Old Quarter', 'Ha Long Bay cruise', 'Hoi An Ancient Town', 'Cu Chi Tunnels', 'Mekong Delta boat trip'],
   ARRAY['9 nights accommodation (3-star)', 'All transport within Vietnam', 'Ha Long Bay overnight cruise', 'English-speaking guide', 'Daily breakfast', 'Airport transfers', 'Entrance fees'],
   ARRAY['International flights', 'Visa fees', 'Travel insurance', 'Personal expenses', 'Tips for guide/driver'],
   1, 16, null, 599.00, 'moderate', ARRAY['cultural', 'foodie'], true,
   'Classic Vietnam Discovery — 10 Day Group Tour | PlanVietnam.com',
   'Discover Vietnam from Hanoi to Ho Chi Minh City on this 10-day group tour. Ha Long Bay cruise, Hoi An, and Mekong Delta included. From $599/person.'),

  ('northern-highlights-7-days', 'Northern Highlights', 'group', 7, ARRAY['north'],
   ARRAY['Hanoi Old Quarter', 'Ha Long Bay overnight cruise', 'Sapa trekking', 'Ninh Binh boat ride'],
   ARRAY['6 nights accommodation', 'Ha Long Bay cruise (1 night)', 'Sapa trek with local guide', 'Ninh Binh day trip', 'Daily breakfast', 'All transfers', 'Entrance fees'],
   ARRAY['International flights', 'Visa fees', 'Travel insurance', 'Drinks', 'Tips'],
   1, 14, null, 399.00, 'moderate', ARRAY['adventure', 'cultural'], true,
   'Northern Vietnam Highlights — 7 Day Group Tour | PlanVietnam.com',
   'Explore Northern Vietnam: Hanoi, Ha Long Bay, Sapa trekking, and Ninh Binh. 7-day group tour from $399/person.'),

  ('ha-long-bay-hanoi-4-days', 'Ha Long Bay & Hanoi Explorer', 'group', 4, ARRAY['north'],
   ARRAY['Ha Long Bay overnight cruise', 'Hanoi city tour', 'Water puppet show', 'Street food tour'],
   ARRAY['3 nights accommodation', 'Ha Long Bay cruise (1 night)', 'Hanoi city tour', 'Street food walking tour', 'Water puppet show', 'Airport transfers'],
   ARRAY['Flights', 'Visa', 'Travel insurance', 'Personal expenses'],
   2, 16, null, 299.00, 'easy', ARRAY['cultural', 'foodie'], true,
   'Ha Long Bay & Hanoi — 4 Day Group Tour | PlanVietnam.com',
   'Ha Long Bay cruise + Hanoi city tour in 4 days. Perfect short Vietnam trip. From $299/person.'),

  ('central-vietnam-explorer-5-days', 'Central Vietnam Explorer', 'group', 5, ARRAY['central'],
   ARRAY['Hoi An Ancient Town', 'Da Nang Golden Bridge', 'Hue Imperial City', 'Marble Mountains'],
   ARRAY['4 nights accommodation', 'Hoi An walking tour', 'Da Nang Ba Na Hills', 'Hue Imperial City tour', 'Daily breakfast', 'All transfers', 'Entrance fees'],
   ARRAY['Flights', 'Visa', 'Insurance', 'Drinks', 'Tips'],
   1, 14, null, 349.00, 'easy', ARRAY['cultural', 'photography'], true,
   'Central Vietnam Explorer — 5 Day Group Tour | PlanVietnam.com',
   'Discover Central Vietnam: Hoi An, Da Nang, and Hue. Golden Bridge, ancient towns, and imperial history. From $349/person.'),

  ('southern-vietnam-mekong-6-days', 'Southern Vietnam & Mekong', 'group', 6, ARRAY['south'],
   ARRAY['Ho Chi Minh City tour', 'Cu Chi Tunnels', 'Mekong Delta boat trip', 'Floating markets', 'Local food tour'],
   ARRAY['5 nights accommodation', 'HCMC city tour', 'Cu Chi Tunnels visit', 'Mekong Delta day trip', 'Floating market visit', 'Daily breakfast', 'All transfers'],
   ARRAY['Flights', 'Visa', 'Insurance', 'Personal expenses'],
   1, 16, null, 379.00, 'easy', ARRAY['cultural', 'foodie'], true,
   'Southern Vietnam & Mekong Delta — 6 Day Group Tour | PlanVietnam.com',
   'Explore Southern Vietnam: Ho Chi Minh City, Cu Chi Tunnels, and the Mekong Delta. From $379/person.'),

  ('vietnam-complete-journey-14-days', 'Vietnam Complete Journey', 'group', 14, ARRAY['north', 'central', 'south'],
   ARRAY['Hanoi & Ha Long Bay', 'Sapa trekking', 'Hoi An lantern town', 'Hue Imperial City', 'HCMC & Cu Chi', 'Mekong Delta cruise'],
   ARRAY['13 nights accommodation', 'Ha Long Bay overnight cruise', 'Sapa trek (2 days)', 'Domestic flights (Hanoi→Da Nang, Hue→HCMC)', 'English-speaking guide throughout', 'Daily breakfast + 5 lunches', 'All entrance fees', 'Airport transfers'],
   ARRAY['International flights', 'Visa fees', 'Travel insurance', 'Personal expenses', 'Tips'],
   1, 12, null, 849.00, 'moderate', ARRAY['cultural', 'adventure', 'foodie'], true,
   'Vietnam Complete Journey — 14 Day Group Tour | PlanVietnam.com',
   'The ultimate Vietnam experience: Hanoi, Ha Long Bay, Sapa, Hoi An, Hue, HCMC, and Mekong Delta. 14 days from $849/person.');

-- ============================================================
-- PRIVATE TOURS (6)
-- ============================================================
INSERT INTO tours (slug, title, type, duration_days, regions, highlights, inclusions, exclusions, min_group_size, max_group_size, base_price_usd, price_per_person_usd, difficulty, travel_style, is_published, meta_title, meta_description)
VALUES
  ('vietnam-family-adventure-12-days', 'Vietnam Family Adventure', 'private', 12, ARRAY['north', 'central', 'south'],
   ARRAY['Kid-friendly activities', 'Ha Long Bay family cruise', 'Hoi An lantern making', 'Beach time Da Nang', 'Mekong Delta boat trip'],
   ARRAY['11 nights family-friendly accommodation', 'Private guide throughout', 'Private transport', 'Ha Long Bay cruise', 'All activities listed', 'Daily breakfast', 'Airport transfers'],
   ARRAY['International flights', 'Visa fees', 'Travel insurance', 'Meals not listed', 'Tips'],
   2, 8, 2400.00, null, 'easy', ARRAY['cultural', 'relaxation', 'foodie'], true,
   'Vietnam Family Adventure — 12 Day Private Tour | PlanVietnam.com',
   'Perfect Vietnam family vacation: kid-friendly activities, private guide, and comfortable pace. 12 days from $2,400 for 2 people.'),

  ('honeymoon-vietnam-8-days', 'Honeymoon Vietnam', 'private', 8, ARRAY['central', 'south'],
   ARRAY['Luxury resorts', 'Hoi An lantern boat ride', 'Private beach dinner', 'Spa treatments', 'Phu Quoc island escape'],
   ARRAY['7 nights luxury accommodation', 'Private guide', 'Private car throughout', 'Romantic experiences', 'Daily breakfast', 'Spa package', 'Airport VIP transfers'],
   ARRAY['International flights', 'Visa fees', 'Travel insurance', 'Personal expenses'],
   2, 2, 1800.00, null, 'easy', ARRAY['relaxation', 'foodie', 'cultural'], true,
   'Honeymoon Vietnam — 8 Day Private Luxury Tour | PlanVietnam.com',
   'Romantic Vietnam honeymoon: luxury resorts, Hoi An lanterns, and Phu Quoc beaches. 8 days from $1,800/couple.'),

  ('north-vietnam-trekking-7-days', 'North Vietnam Trekking Adventure', 'private', 7, ARRAY['north'],
   ARRAY['Sapa valley treks', 'Fansipan cable car', 'Bac Ha market', 'Homestay experience', 'Terraced rice fields'],
   ARRAY['6 nights accommodation + homestay', 'Private trekking guide', 'Private transport', 'Fansipan cable car', 'All meals during trek', 'Permits & entrance fees'],
   ARRAY['Flights', 'Visa', 'Travel insurance', 'Drinks', 'Tips'],
   2, 6, 1500.00, null, 'challenging', ARRAY['adventure', 'photography'], true,
   'North Vietnam Trekking — 7 Day Private Tour | PlanVietnam.com',
   'Trek Sapa''s rice terraces, climb Fansipan, and stay with ethnic families. 7-day private adventure from $1,500 for 2 people.'),

  ('foodie-vietnam-tour-9-days', 'Foodie Vietnam Tour', 'private', 9, ARRAY['north', 'central', 'south'],
   ARRAY['Hanoi street food tour', 'Cooking class Hoi An', 'Hue royal cuisine', 'Saigon foodie night ride', 'Local market visits'],
   ARRAY['8 nights accommodation', 'Private foodie guide', '3 cooking classes', 'Street food tours (3 cities)', 'Market visits', 'Private transport', 'Daily breakfast'],
   ARRAY['Flights', 'Visa', 'Insurance', 'Alcoholic drinks', 'Tips'],
   2, 6, 1900.00, null, 'easy', ARRAY['foodie', 'cultural'], true,
   'Foodie Vietnam Tour — 9 Day Private Culinary Experience | PlanVietnam.com',
   'Taste Vietnam: street food tours, cooking classes in Hoi An, and Hue royal cuisine. 9-day private foodie tour from $1,900 for 2.'),

  ('photography-vietnam-12-days', 'Photography Vietnam', 'private', 12, ARRAY['north', 'central'],
   ARRAY['Golden hour shoots', 'Ha Long Bay sunrise', 'Sapa terraces', 'Hoi An lanterns at dusk', 'Local portrait sessions'],
   ARRAY['11 nights accommodation', 'Photography guide', 'Private transport at photo-friendly times', 'Model/location fees', 'All entry permits', 'Daily breakfast'],
   ARRAY['International flights', 'Visa', 'Travel insurance', 'Camera equipment', 'Tips'],
   1, 4, 2200.00, null, 'moderate', ARRAY['photography', 'adventure'], true,
   'Photography Vietnam — 12 Day Private Tour | PlanVietnam.com',
   'Capture Vietnam through your lens: golden hour shoots, Ha Long Bay sunrise, Sapa terraces, and Hoi An lanterns. From $2,200 for 2.'),

  ('custom-vietnam-tour', 'Custom Vietnam Tour', 'private', 7, ARRAY['north', 'central', 'south'],
   ARRAY['Fully customized itinerary', 'Flexible duration', 'Your choice of destinations', 'Your travel style', 'Your budget level'],
   ARRAY['Private guide throughout', 'Private transport', 'Accommodation (your preference)', 'Customized activities', 'Airport transfers'],
   ARRAY['International flights', 'Visa fees', 'Travel insurance', 'Personal expenses'],
   1, 10, null, null, 'easy', ARRAY['cultural', 'adventure', 'foodie', 'relaxation'], true,
   'Custom Vietnam Private Tour — Tailor-Made | PlanVietnam.com',
   'Design your perfect Vietnam tour. Fully customized private itinerary with expert local guides. Request a free quote today.');
