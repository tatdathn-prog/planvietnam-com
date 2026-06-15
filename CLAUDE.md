# PlanVietnam - Project Context

## Overview
AI-Powered Vietnam Travel Planning platform. Next.js 16 + TailwindCSS v4 + shadcn/ui. Deployed on Vercel.

## 🎨 Brand Contract (Open Design DESIGN.md)
This project follows a formal brand contract at `DESIGN.md` (Open Design 9-section format).
**Before writing any UI code, read `DESIGN.md` — it overrides all default assumptions.**

### Quick Brand Reference
- **Background:** Cream `#faf7f2` — NEVER pure white
- **Primary:** Emerald `#0d6b4f` — buttons, accent, active states
- **Text:** Charcoal `#1a1a2e` — headings
- **Accent:** Amber `#c4833f` — decorative only (stars, highlights)
- **Headings:** Playfair Display (serif) — display ONLY, never for interactive
- **Body:** Plus Jakarta Sans — ALL interactive elements
- **Section pattern:** Eyebrow (11px uppercase emerald) → Heading (serif) → Body (sans)
- **Cards:** 12px radius, image-led, 24px padding, subtle shadow
- **Buttons:** 8px radius, Emerald primary, Ghost secondary
- **Hero images:** Full-bleed with dark gradient overlay
- **Section spacing:** ≥48px desktop
- **Anti-patterns:** No pure white background, no gradient text, no serif on buttons

Full spec: `DESIGN.md` (workspace root — read before any visual change)

## Tech Stack
- **Framework:** Next.js 16.2.9 (App Router + RSC)
- **UI:** React 19.2.4, TailwindCSS v4, shadcn/ui, Framer Motion 12, Lucide icons
- **Auth/DB:** Supabase (SSR + realtime)
- **Payments:** Stripe (elements + connect)
- **AI:** Anthropic Claude SDK for itinerary generation + chat
- **Email:** Resend
- **Forms:** React Hook Form + Zod v4 validation
- **State:** Zustand
- **Styling:** class-variance-authority, tailwind-merge, tw-animate-css

## Directory Structure
```
planvietnam-com/
├── app/
│   ├── (marketing)/       # Public pages (home, about, tours, guides, blog)
│   │   ├── page.tsx       # Homepage
│   │   ├── tours/         # Tour listings + compare + [slug]
│   │   ├── guides/        # Travel guides, best-time-to-visit, itinerary
│   │   ├── destinations/
│   │   ├── about/
│   │   ├── blog/
│   │   └── contact/
│   ├── (app)/             # Authenticated pages
│   │   ├── plan/          # AI itinerary planner (chat + [id])
│   │   ├── book/          # Booking flow ([slug] → checkout → confirmation)
│   │   └── account/       # User dashboard, bookings, itineraries
│   └── api/               # API routes
│       ├── ai/chat        # AI chat endpoint
│       ├── ai/itinerary   # AI itinerary generation
│       ├── bookings/      # CRUD bookings
│       ├── payments/create-intent  # Stripe payment intents
│       └── webhooks/stripe         # Stripe webhooks
├── components/
│   ├── ui/                # shadcn UI components
│   ├── layout/            # Navigation, header, footer
│   ├── tours/             # Tour cards, filters, details
│   ├── itinerary/         # Itinerary display components
│   └── ai/                # AI chat interface
├── lib/
│   ├── supabase/          # Supabase client config + helpers
│   ├── stripe/            # Stripe client + server config
│   ├── anthropic/         # Claude AI client config
│   └── utils.ts           # Shared utilities
├── types/
│   ├── tour.ts            # Tour, TourDeparture, TourFilters types
│   ├── itinerary.ts       # ItineraryRequest, ItineraryData, DayPlan types
│   └── booking.ts         # Booking, BookingCreateInput types
├── supabase/
│   ├── migrations/        # Database migrations
│   ├── config.toml        # Supabase config
│   └── seed.sql           # Seed data
└── scripts/               # PowerShell deployment scripts
```

## Key Data Models

### Tour
- Types: group / private
- Pricing: per-person USD, dynamic departure pricing
- Fields: regions (north/central/south), travel_style, difficulty, duration_days
- SEO: meta_title, meta_description, seo_content

### TourDeparture
- Linked to tour via tour_id
- Date-specific: departure_date, slots_available, price_override
- Status: open / filling / full / cancelled

### Itinerary
- AI-generated travel plans
- Fields: duration_days, regions, travel_style, budget_tier, group_size
- Data: ItineraryData (days with activities, accommodations, meals, transport)
- Linked tours, shareable via share_token

### Booking
- Links user + tour + departure
- Payment via Stripe (stripe_payment_intent_id)
- Guest details: name, email, nationality, passport
- Status: pending → confirmed → completed / cancelled

## AI Integration
- **Claude SDK** via `lib/anthropic/`
- AI Chat: `/api/ai/chat` - conversational travel assistant
- AI Itinerary: `/api/ai/itinerary` - structured itinerary generation
- Both endpoints use Anthropic Claude API

## 📐 Component Architecture (Do Not Modify Unless Specified)
- `components/ui/` — shadcn/ui base components (button, card, badge, etc.)
- Components use `class-variance-authority` (cva) for variants
- Tailwind CSS v4 with `@theme` directive — custom tokens in `app/globals.css`
- Dark mode via `next-themes` with `[data-theme="dark"]` selector
- Animations via Framer Motion v12
- Every interactive component must have `:focus-visible` (WCAG AA)

## Key Routes
- `/` - Homepage (marketing)
- `/tours` - All tours with filters
- `/tours/group` - Group tours listing
- `/tours/private` - Private tours listing
- `/tours/[slug]` - Tour detail page
- `/plan/chat` - AI travel planner chat
- `/plan/[id]` - Saved itinerary view
- `/book/[slug]` - Booking page
- `/book/checkout` - Payment checkout
- `/book/confirmation/[bookingId]` - Booking confirmation

## Development
- `npm run dev` - Start dev server
- `npm run build` - Production build
- `npm run start` - Start production server
- Supabase local: `supabase start`
- Env: `.env.local` for local, `.env.vercel` for deployment

## Supabase Database
- Migrations in `supabase/migrations/`
- Seed data in `supabase/seed.sql`
- Tables: tours, tour_departures, itineraries, bookings, users
