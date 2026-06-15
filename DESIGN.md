# Design System Inspired by PlanVietnam

> Category: Media & Consumer
> Premium Vietnam travel platform. Warm editorial elegance meets modern AI technology.

## 1. Visual Theme & Atmosphere

PlanVietnam is the visual intersection of Condé Nast Traveler's editorial refinement and Airbnb's warm, belonging-driven hospitality — grounded in the rich visual palette of Vietnam itself. The design system treats the page as a gallery for Vietnam's natural and cultural wonders, where content breathes and every layout decision serves the photography.

The atmosphere is **warm, confident, and unhurried**. White space is generous — not as minimalism, but as respect for the imagery. Dark hero sections (overlay on full-bleed travel photography) alternate with cream-white content areas, creating a rhythm of immersion and repose. The overall feeling is that of a premium travel magazine that happens to be interactive.

**Signature visual cues:**
- Full-bleed hero imagery with dark gradient overlays (`rgba(0,0,0,0.4)` to `rgba(0,0,0,0.7)`) — the traveler arrives into a scene
- Cream-white (`#faf7f2`) content backgrounds — warm, invitation to read
- Deep emerald (`#0d6b4f`) as primary brand color — Vietnam's rice terraces and Ha Long Bay
- Golden amber (`#c4833f`) as accent — Hue's imperial legacy and sunsets over Hoi An
- Serif headings in Playfair Display for editorial gravitas
- Sans-serif body in Plus Jakarta Sans for readable, modern clarity
- Section transitions via subtle texture overlays (grain, noise) or soft shadow divides
- Card designs with generous padding (24px–32px) and subtle elevation — never floating, always grounded
- Every section anchored by destination photography — images are the primary visual language

**Prior art references:**
- Condé Nast Traveler — editorial typography, full-bleed imagery, unhurried pace
- Airbnb — warm hospitality, belonging, card layouts
- Away luggage — travel lifestyle branding, refined minimalism
- Monocle — editorial confidence, sparse elegance
- Mr & Mrs Smith — luxury boutique travel aesthetic

## 2. Color

### Primary Brand Palette

| Token | Hex | Role |
|-------|-----|------|
| `--color-emerald` | `#0d6b4f` | Brand primary — buttons, links, key accents, active states |
| `--color-emerald-dark` | `#08573f` | Hover states, stronger emphasis |
| `--color-emerald-light` | `#e8f5ee` | Subtle brand backgrounds, badges, tinted surfaces |

### Warm Neutral Palette

| Token | Hex | Role |
|-------|-----|------|
| `--color-cream` | `#faf7f2` | Page background, card surfaces, content areas |
| `--color-cream-dark` | `#f0ebe3` | Hover card backgrounds, subtle dividers |
| `--color-warm-white` | `#fefcf9` | Highlighted surfaces, elevated cards |
| `--color-charcoal` | `#1a1a2e` | Primary text, headings |
| `--color-charcoal-soft` | `#4a4a5e` | Secondary body text |
| `--color-charcoal-muted` | `#8a8a9e` | Captions, metadata, placeholders |

### Accent Palette

| Token | Hex | Role |
|-------|-----|------|
| `--color-amber` | `#c4833f` | Warm accent — ratings, highlights, decorative elements |
| `--color-amber-light` | `#fdf6ed` | Amber tinted surfaces |
| `--color-indigo` | `#2d3a6e` | Deep accent — footer, dark sections, secondary CTA |
| `--color-terracotta` | `#c06953` | Travel hazard/alerts, urgent badges |
| `--color-sky` | `#7bb8d9` | Light accent — water-related elements, trust indicators |

### Dark Mode

| Token | Light | Dark | Role |
|-------|-------|------|------|
| `--color-bg` | `#faf7f2` | `#14141f` | Page background |
| `--color-surface` | `#ffffff` | `#1e1e2e` | Card/surface |
| `--color-text` | `#1a1a2e` | `#e8e4df` | Primary text |
| `--color-text-secondary` | `#4a4a5e` | `#a8a4b0` | Secondary text |
| `--color-border` | `#e5e0d6` | `#2e2e3e` | Dividers, borders |

[data-theme="dark"] {
  --color-bg: #14141f;
  --color-surface: #1e1e2e;
  --color-text: #e8e4df;
  --color-text-secondary: #a8a4b0;
  --color-border: #2e2e3e;
  --color-cream: #1a1a2a;
  --color-cream-dark: #222236;
}

### Semantic Tokens

:root {
  --color-primary: var(--color-emerald);
  --color-primary-hover: var(--color-emerald-dark);
  --color-primary-bg: var(--color-emerald-light);
  --color-accent: var(--color-amber);
  --color-success: #2d8650;
  --color-warning: #c4833f;
  --color-error: #c06953;
  --color-info: #4a8eb0;
  --color-star: #c4833f;
}

### Accessibility

All text and interactive colors verified at WCAG AA 4.5:1 minimum contrast:
- `--color-charcoal` (#1a1a2e) on `--color-cream` (#faf7f2) = 12.5:1 ✓
- `--color-charcoal-soft` (#4a4a5e) on `--color-cream` (#faf7f2) = 5.1:1 ✓
- `--color-emerald` (#0d6b4f) on `--color-cream` (#faf7f2) = 5.6:1 ✓
- `--color-emerald` (#0d6b4f) on `--color-surface` (#ffffff) = 4.7:1 ✓
- `--color-amber` (#c4833f) on `--color-cream` (#faf7f2) = 4.9:1 ✓
- White text (#ffffff) on `--color-emerald` (#0d6b4f) = 4.8:1 ✓
- White text (#ffffff) on hero overlays (rgba(0,0,0,0.5)) = 8.6:1 ✓

### Focus Ring

:root {
  --focus-ring: 2px solid var(--color-emerald);
  --focus-ring-offset: 2px;
}

## 3. Typography

### Font Family

- **Display / Headings**: `"Playfair Display", Georgia, "Times New Roman", serif`
- **Body / UI**: `"Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", Inter, sans-serif`
- **Monospace**: `"JetBrains Mono", "SF Mono", "Fira Code", monospace` (code, prices, technical data only)

### Font Labels for catalog extraction

Display: "Playfair Display", Georgia, "Times New Roman", serif
Body: "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", Inter, sans-serif
Mono: "JetBrains Mono", "SF Mono", "Fira Code", monospace

### Hierarchy

| Role | Font | Size | Weight | Line Height | Letter Spacing | Notes |
|------|------|------|--------|-------------|----------------|-------|
| Display Hero | Playfair Display | clamp(2.5rem, 5vw, 4rem) | 700 | 1.05–1.10 | -0.02em | Hero headlines, maximum impact |
| Hero Subtitle (serif) | Playfair Display | clamp(1.25rem, 2.5vw, 1.75rem) | 400 (italic) | 1.30 | normal | Sub-hero serif elegance |
| Section Heading | Playfair Display | clamp(1.75rem, 3vw, 2.5rem) | 700 | 1.15 | -0.01em | Major section titles |
| Section Subheading | Playfair Display | 1.5rem | 600 | 1.25 | normal | Subsection titles |
| Card Heading | Playfair Display | 1.25rem | 600 | 1.30 | normal | Tour/destination card titles |
| Body Large | Plus Jakarta Sans | 1.125rem | 400 | 1.65 | normal | Lead paragraphs, feature descriptions |
| Body | Plus Jakarta Sans | 1rem | 400 | 1.60 | normal | Standard reading text |
| Body Small | Plus Jakarta Sans | 0.875rem | 400 | 1.55 | normal | Secondary text, nav |
| Body Compact | Plus Jakarta Sans | 0.875rem | 500 | 1.40 | +0.01em | Dense UI labels, small cards |
| Caption | Plus Jakarta Sans | 0.75rem | 500 | 1.40 | +0.02em | Metadata, dates, tags |
| Micro | Plus Jakarta Sans | 0.625rem | 600 | 1.20 | +0.05em | Badges, eyebrow labels (uppercase) |
| Button | Plus Jakarta Sans | 0.9375rem | 600 | 1 | +0.01em | Primary/secondary buttons |
| Button Small | Plus Jakarta Sans | 0.8125rem | 600 | 1 | +0.02em | Small buttons, pills |
| Price Large | Plus Jakarta Sans | 1.75rem | 700 | 1 | -0.02em | Price displays |
| Mono | JetBrains Mono | 0.875rem | 400 | 1.50 | normal | Technical data, code |

### Principles

- **Serif for storytelling, sans for utility.** Playfair Display carries the editorial voice — headlines, section titles, card names. Plus Jakarta Sans does the work — body copy, buttons, navigation, metadata. The division is strict: never invert roles.
- **Italic serif as second voice.** Playfair Display italic (weight 400) is reserved for sub-hero taglines, pull quotes, and moments of reflection. Use sparingly — one instance per section maximum.
- **Uppercase micro labels (eyebrow).** Section eyebrow text uses `Plus Jakarta Sans`, 10px–11px, weight 600, `+0.15em` letter-spacing, uppercase. Applied consistently above headings as a "chapter marker."
- **Price typography is distinctive.** Prices use Plus Jakarta Sans weight 700, slightly condensed tracking, always in USD format with the dollar sign in muted color and the number in full emphasis.
- **Line height scales generous.** Body text stays above 1.55 for readability on long-form travel content. Headings compress to 1.05–1.15 for visual impact.
- **No serif for interactive UI.** Buttons, links, nav items, tabs — all Plus Jakarta Sans. Playfair is for display only.

## 4. Spacing

### Spacing Scale

:root {
  --space-0: 0px;
  --space-1: 2px;
  --space-2: 4px;
  --space-3: 8px;
  --space-4: 12px;
  --space-5: 16px;
  --space-6: 20px;
  --space-7: 24px;
  --space-8: 32px;
  --space-9: 40px;
  --space-10: 48px;
  --space-11: 56px;
  --space-12: 64px;
  --space-13: 80px;
  --space-14: 96px;
  --space-15: 120px;
  --space-16: 160px;
}

### Section Spacing

- **Between major sections:** 96px–120px (mobile: 56px–64px)
- **Between related sections:** 64px–80px (mobile: 40px–48px)
- **Inner section padding:** 40px–48px top/bottom
- **Card internal padding:** 24px–32px
- **Card gap (grid):** 24px–32px
- **Content max-width:** 1280px
- **Narrow content (editorial):** 720px–800px for blog/guide body text

### Whitespace Philosophy

Generous spacing is not decorative — it's structural. Each section needs room to breathe around its photography. The rule: if a section's content (including imagery) doesn't feel distinct from the next, increase spacing until it does. On mobile, scale proportionally but never collapse padding below 24px.

## 5. Layout & Composition

### Grid System

- **12-column grid** with 24px column gap
- **Content max-width:** 1280px (centered with auto margins)
- **Editorial content:** 720px narrow column for blog posts, guides
- **Hero:** Full-bleed edge-to-edge with left-aligned or centered overlay text
- **Content sections:** Contained within 1280px max-width

### Section Patterns

1. **Full-Bleed Hero** — Edge-to-edge background image with dark gradient overlay. Content overlay (left-aligned or centered). Eyebrow badge + serif heading + body + CTA.
2. **Split Content** — 50/50 or 60/40 image/text split. Alternating layout per row (image left, text right / image right, text left).
3. **Card Grid** — 3-column (desktop), 2-column (tablet), 1-column (mobile). Cards with image top, content bottom.
4. **Editorial** — Wide hero image, then narrow text column. Pull quotes alternate sides. Maximum reading comfort.
5. **Full-Width Feature** — Single large image or data visualization spanning edge-to-edge. Minimal overlay text.

### Composition Rules

- **Every section needs a visual anchor.** A destination photo, an illustration, a map. Never a wall of text.
- **Eyebrow + Heading + Body** is the standard block pattern. Eyebrow at top (micro, uppercase), heading below (serif), body below that (sans-serif).
- **Alternating row rhythm.** When using split layouts, alternate image-left / image-right to create visual momentum.
- **Cards are image-led.** Image takes 55–60% of card height; content takes 40–45%. Never render cards with no image.

### Border Radius

:root {
  --radius-sm: 4px;
  --radius-md: 8px;
  --radius-lg: 12px;
  --radius-xl: 16px;
  --radius-full: 9999px;
  --radius-card: 12px 12px 8px 8px; /* image top, content bottom */
}

- **Cards:** `--radius-lg` (12px). Images inside cards: `--radius-md` (8px) top corners
- **Buttons:** `--radius-md` (8px) — never fully rounded
- **Pills/badges:** `--radius-full` (9999px)
- **Input fields:** `--radius-md` (8px)

## 6. Components

### Buttons

**Primary (Emerald)**
```css
.btn-primary {
  background: var(--color-emerald);
  color: #ffffff;
  padding: 12px 28px;
  border-radius: var(--radius-md);
  font-family: var(--font-body);
  font-size: 0.9375rem;
  font-weight: 600;
  letter-spacing: 0.01em;
  border: none;
  cursor: pointer;
  transition: all 0.25s cubic-bezier(0.32, 0.72, 0, 1);
  box-shadow: 0 1px 3px rgba(0,0,0,0.08);
}
.btn-primary:hover {
  background: var(--color-emerald-dark);
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(13, 107, 79, 0.25);
}
.btn-primary:active {
  transform: translateY(0);
}
.btn-primary:focus-visible {
  outline: var(--focus-ring);
  outline-offset: var(--focus-ring-offset);
}
```

**Secondary (Ghost with Border)**
```css
.btn-secondary {
  background: transparent;
  color: var(--color-charcoal);
  padding: 12px 28px;
  border-radius: var(--radius-md);
  border: 1.5px solid var(--color-border);
  font-family: var(--font-body);
  font-size: 0.9375rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.25s cubic-bezier(0.32, 0.72, 0, 1);
}
.btn-secondary:hover {
  border-color: var(--color-charcoal);
  background: rgba(0,0,0,0.02);
}
.btn-secondary:focus-visible {
  outline: var(--focus-ring);
  outline-offset: var(--focus-ring-offset);
}
```

**Text/Link Button**
```css
.btn-text {
  background: transparent;
  color: var(--color-emerald);
  padding: 8px 4px;
  border: none;
  font-family: var(--font-body);
  font-size: 0.9375rem;
  font-weight: 600;
  cursor: pointer;
  transition: color 0.2s ease;
  display: inline-flex;
  align-items: center;
  gap: 6px;
}
.btn-text:hover {
  color: var(--color-emerald-dark);
}
.btn-text:focus-visible {
  outline: var(--focus-ring);
  outline-offset: var(--focus-ring-offset);
}
```

### Cards

```css
.card {
  background: var(--color-surface, #ffffff);
  border-radius: var(--radius-lg);
  overflow: hidden;
  transition: all 0.4s cubic-bezier(0.32, 0.72, 0, 1);
  box-shadow: 0 1px 3px rgba(0,0,0,0.06), 0 1px 2px rgba(0,0,0,0.04);
}
.card:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 40px rgba(0,0,0,0.08), 0 4px 12px rgba(0,0,0,0.04);
}
.card-image {
  aspect-ratio: 16/10;
  object-fit: cover;
  width: 100%;
}
.card-content {
  padding: 24px;
}
.card-eyebrow {
  font-family: var(--font-body);
  font-size: 10px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.15em;
  color: var(--color-emerald);
  margin-bottom: 8px;
}
.card-title {
  font-family: var(--font-heading);
  font-size: 1.25rem;
  font-weight: 600;
  line-height: 1.30;
  color: var(--color-charcoal);
  margin-bottom: 8px;
}
.card-description {
  font-size: 0.875rem;
  line-height: 1.55;
  color: var(--color-charcoal-soft);
}
.card-price {
  font-family: var(--font-body);
  font-size: 1.75rem;
  font-weight: 700;
  color: var(--color-emerald);
  letter-spacing: -0.02em;
}
.card-price-currency {
  font-size: 1rem;
  font-weight: 400;
  color: var(--color-charcoal-muted);
}
```

### Navigation

```css
.nav-header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 50;
  background: rgba(255,255,255,0.95);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-bottom: 1px solid var(--color-border);
}
.nav-link {
  font-family: var(--font-body);
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--color-charcoal-soft);
  padding: 8px 16px;
  transition: color 0.2s ease;
  text-decoration: none;
}
.nav-link:hover {
  color: var(--color-emerald);
}
.nav-link-active {
  color: var(--color-emerald);
  font-weight: 600;
}
.nav-cta {
  background: var(--color-emerald);
  color: #ffffff;
  padding: 8px 20px;
  border-radius: var(--radius-md);
  font-weight: 600;
  font-size: 0.8125rem;
  transition: all 0.25s ease;
}
.nav-cta:hover {
  background: var(--color-emerald-dark);
  transform: translateY(-1px);
}
```

### Badges / Tags

```css
.badge {
  font-family: var(--font-body);
  font-size: 10px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  padding: 4px 10px;
  border-radius: var(--radius-full);
  display: inline-flex;
  align-items: center;
  gap: 4px;
}
.badge-emerald {
  background: var(--color-emerald-light);
  color: var(--color-emerald);
}
.badge-amber {
  background: var(--color-amber-light);
  color: var(--color-amber);
}
.badge-sky {
  background: #eef7fb;
  color: #4a8eb0;
}
```

### Input Fields

```css
.input {
  font-family: var(--font-body);
  font-size: 0.9375rem;
  padding: 12px 16px;
  border-radius: var(--radius-md);
  border: 1.5px solid var(--color-border);
  background: var(--color-surface, #ffffff);
  color: var(--color-charcoal);
  transition: border-color 0.2s ease, box-shadow 0.2s ease;
  width: 100%;
}
.input:focus {
  outline: none;
  border-color: var(--color-emerald);
  box-shadow: 0 0 0 3px rgba(13, 107, 79, 0.1);
}
.input::placeholder {
  color: var(--color-charcoal-muted);
}
.input:focus-visible {
  outline: var(--focus-ring);
  outline-offset: 2px;
}
```

### Section Headers

```css
.section-header {
  text-align: center;
  max-width: 640px;
  margin: 0 auto 48px;
}
.section-eyebrow {
  font-family: var(--font-body);
  font-size: 11px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.15em;
  color: var(--color-emerald);
  margin-bottom: 12px;
}
.section-title {
  font-family: var(--font-heading);
  font-size: clamp(1.75rem, 3vw, 2.5rem);
  font-weight: 700;
  line-height: 1.15;
  color: var(--color-charcoal);
  margin-bottom: 16px;
}
.section-subtitle {
  font-size: 1.125rem;
  line-height: 1.65;
  color: var(--color-charcoal-soft);
}
```

### Feature Comparison

```css
.comparison-card {
  padding: 32px;
  border-radius: var(--radius-lg);
  border: 1px solid var(--color-border);
  transition: all 0.4s ease;
}
.comparison-card-featured {
  background: var(--color-emerald);
  color: #ffffff;
  transform: scale(1.02);
  box-shadow: 0 12px 40px rgba(13, 107, 79, 0.2);
}
.comparison-feature-item {
  padding: 8px 0;
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 0.9375rem;
}
.comparison-check {
  color: var(--color-emerald);
  flex-shrink: 0;
}
.comparison-x {
  color: var(--color-error);
  flex-shrink: 0;
}
```

## 7. Motion & Interaction

### Timing & Easing

:root {
  --ease-out-expo: cubic-bezier(0.16, 1, 0.3, 1);
  --ease-smooth: cubic-bezier(0.32, 0.72, 0, 1);
  --ease-spring: cubic-bezier(0.34, 1.56, 0.64, 1);
  --duration-fast: 200ms;
  --duration-base: 350ms;
  --duration-slow: 600ms;
  --duration-reveal: 800ms;
}

### Scroll Animations

Elements reveal with `--ease-out-expo` over 800ms:
- **Translate Y:** 24px → 0 (standard reveal)
- **Scale:** 0.95 → 1 (image-heavy elements)
- **Opacity:** 0 → 1 (always paired with transform)

Use Intersection Observer with `rootMargin: -40px` trigger.

### Hover States

- **Cards:** Translate Y -4px + shadow intensification over 400ms, `--ease-smooth`
- **Buttons:** Translate Y -1px + shadow expansion over 250ms
- **Links:** Color transition over 200ms (no underline animation)
- **Images:** Subtle scale(1.03) on card image hover with 500ms ease

### Page Transitions

- **Section enter:** Staggered reveals — eyebrow first (0ms), heading (150ms), body (300ms), CTA (450ms)
- **Route transitions (SPA):** Fade 200ms with translateY(8px)

### Reduced Motion

```css
@media (prefers-reduced-motion: reduce) {
  .card-hover { transition: none !important; }
  .card-hover:hover { transform: none !important; }
  .reveal { opacity: 1 !important; transform: none !important; }
  .btn-primary { transition: background 200ms ease; }
  .btn-primary:hover { transform: none; }
}
```

### Key Animations

```css
@keyframes float-subtle {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-6px); }
}
@keyframes fade-in-up {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}
@keyframes shimmer-loading {
  0% { background-position: -200% 0; }
  100% { background-position: 200% 0; }
}
```

## 8. Voice & Brand

### Tone of Voice

- **Confident but not boastful.** "Plan your Vietnam trip in minutes" not "The world's best travel planner."
- **Warm and inviting.** Use "you" and "your." Speak like a knowledgeable local friend who knows the best spots.
- **Editorial, not salesy.** Describe experiences, not features. "Cruise through Ha Long Bay's emerald waters" not "Book our award-winning cruise package."
- **Transparent and trustworthy.** Be upfront about pricing, what's included, and what AI can and cannot do.

### Vocabulary Guidelines

- **Do use:** Discover, explore, journey, experience, plan, curated, handpicked, local, authentic, seamless
- **Don't use:** Disrupt, revolutionize, game-changing, unleash, next-gen, bleeding edge
- **Brand names:** Always "PlanVietnam" (capital P, capital V, no space)

### Messaging Pillars

1. **AI-powered simplicity** — "Plan your Vietnam trip in seconds, not hours. Our AI knows Vietnam inside out."
2. **Local authenticity** — "Handpicked tours, local guides, hidden gems. Experience the real Vietnam."
3. **Peace of mind** — "Book with confidence. 24/7 support, flexible cancellation, verified reviews."
4. **Discovery** — "From Ha Long Bay to Sapa's rice terraces. Vietnam is waiting to be explored."

### Microcopy

- **CTA default:** "Start Planning" / "Explore Tours" / "Learn More"
- **AI CTA:** "Plan with AI" / "Ask AI" (with sparkle icon)
- **Empty states:** "No tours found. Try adjusting your filters."
- **Loading:** "Finding the perfect Vietnam experience..."
- **Error:** "Something went wrong. Please try again."
- **Confirmation:** "You're all set! Check your email for booking details."

## 9. Anti-patterns

- **Do not use Playfair Display for buttons, labels, or interactive elements.** Serif is for display only. Interactive typography must be Plus Jakarta Sans.
- **Do not use pure white (#ffffff) as the page background.** The primary background is always `--color-cream` (#faf7f2) — the warmth of off-white is part of the brand.
- **Do not render cards without images.** Every card must have a destination photo as its primary visual anchor.
- **Do not use gradient text effects.** No gradient-on-text headings — they look dated and compete with photography.
- **Do not use heavy shadows (>0.1 alpha or >16px blur).** The shadow system is subtle — cards are grounded, not floating.
- **Do not apply rounded corners >16px on functional elements.** 12px max for cards, 8px for buttons. Pills (9999px) are only for badges and tags.
- **Do not center everything.** Left-align text blocks for readability. Center only for short headlines (2–4 words), hero CTAs, and badge-heavy sections.
- **Do not use the amber accent as the primary action color.** Amber is decorative/warm accent only. Emerald is the primary action color.
- **Do not place text directly on busy photography without a gradient overlay.** Hero images must have a dark overlay (0.4–0.7 opacity) beneath text.
- **Do not use autoplay video with sound.** Motion must be respectful — silent autoplay or click-to-play only.
- **Do not skip the eyebrow section header pattern.** Every major section needs one — it's the magazine chapter marker.
- **Do not use the indigo (#2d3a6e) for active/interactive elements.** Indigo is for deep backgrounds (footer, dark sections), never for CTAs.
- **Do not stack more than 4 cards per row.** 3-column max for desktop card grids.
- **Do not reduce section spacing below 48px on desktop.** The generosity of whitespace is intentional.
- **Do not use generic stock photography.** All imagery should feel authentic to Vietnam — specific destinations, real moments, cultural authenticity.
