# LaundryFlow — UI Template Edition (Payhip Deliverable)

Standalone React + TypeScript + Tailwind CSS laundry business website template and reusable UI component set.

- **Zero backend / database dependencies** — runs entirely with local mock data.
- **Demo brand:** `DapLaundry` (replace from one centralized config file).
- **Language:** English (ready for international buyers).

## Quick Start

```bash
npm install
npm run dev
```

## Customization

Edit `src/config/business.ts` to update:

- `businessName`, `businessTagline`, `logoUrl`
- `primaryColor`, `secondaryColor`
- `heroTitle`, `heroTitleAccent`, `heroDescription`, `heroImage`
- `whatsappNumber`, `contactEmail`, `address`, `openingHours`, `mapsUrl`, `socialLinks`
- Services, pricing tiers, care categories, steps, testimonials, and FAQs

## Included Reusable Components

All components are prop-driven and free of backend imports:

- `Navbar` — Floating rounded sticky header with mobile drawer
- `Hero` — Framed editorial hero with veil gradient and dual CTAs
- `SectionHeading` — Eyebrow, Manrope heading, optional italic Instrument Serif accent word
- `ServiceCard` — Photo card with turnaround pill, pricing, and feature bullets
- `FabricCareSlider` — Accessible drag & keyboard before/after garment care comparison
- `CareTabs` — Tabbed garment category showcase
- `OrderSteps` — Numbered 5-step process grid
- `PricingCard` — Highlighted 3-tier pricing layout
- `Testimonials` — Editorial review cards
- `FAQAccordion` — Smooth animated accessible accordion
- `OrderRequestForm` — Multi-step order request with summary review
- `OrderTracker` — Privacy-protected Order Code + last 4 digits tracker
- `KawaiiIcon` — 16 interactive animated SVG laundry mascots (blinking eyes, hover smile, tap pop)
- `ContactFooter` — Dark navy rounded editorial footer

## Design Tokens

Default palette (CSS variables in `tokens.css`):

- Deep Navy: `#183153`
- Teal: `#287D80`
- Soft Blue: `#DCEAF4`
- Off White: `#F8FAFC`
- Charcoal: `#202B36`
- Fonts: `Manrope` + `Instrument Serif`

## Animations Included

- **Hero 3D cursor-follow parallax** with mascot eye-gaze tracking (mouse/desktop) and arch window scroll reveal
- **Scroll-driven horizontal Services track** stopping cleanly at card `06` + CTA
- **Interactive Before/After Fabric Care slider** with auto-sweep and sparkle particles on the "After" side
- **Animated Track Record bento counters** (`0 → target`), ring fill, and bar chart rise
- **Receipt-printing Pricing cards** sliding out of the dark printer bar
- **16 blinking SVG kawaii mascots** (`<KawaiiIcon />`) with hover smile and click pop + sparkle bursts
- **Accessibility:** respects `prefers-reduced-motion: reduce` automatically

## Deployment Guide

### Option 1: Vercel (Recommended for React/Vite)
1. Push your customized folder to GitHub.
2. Go to [vercel.com](https://vercel.com) → **Add New Project** → import the repo.
3. Keep default Vite settings (`Build command: npm run build`, `Output directory: dist`).
4. Click **Deploy**.

### Option 2: Netlify
1. Run `npm run build` locally (or connect GitHub repo in Netlify).
2. Drag & drop the `dist/` folder into [app.netlify.com/drop](https://app.netlify.com/drop).

### Option 3: Static HTML Preview (`demo-preview/`)
Upload `demo-preview/index.html` and the `demo-preview/images/` folder (or the self-contained single-file HTML) to GitHub Pages, Cloudflare Pages, or any static host.

## Mock Data & WhatsApp Order Notice

- **Order Request Form (no backend):** builds a pre-filled `https://wa.me/...` WhatsApp message so orders are sent directly to your business WhatsApp without claiming automatic database storage.
- **Order Tracking (`DL-2026-8F4K`, last 4 digits `4821`):** interactive **UI demo using sample data only**. Replace with your own backend API or Supabase RPC if you need live tracking.
- **Ratings, review counts, testimonials & stats** shown in the preview are **sample demo content** — replace them with your verified business data before going live.

## Payhip Distribution Note

This standalone package is ready to upload to **Payhip** as a downloadable `.zip` template with zero monorepo or backend dependencies. Pair it with your live demo preview URL (e.g. Vercel, Netlify, or GitHub Pages).
