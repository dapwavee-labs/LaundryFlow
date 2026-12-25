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

## Mock Data Notice

Order requests and tracking codes (`DL-2026-8F4K`, last 4 digits `4821`) use **local mock data only** for visual demonstration. No real backend or personal data is included.

## Payhip Distribution Note

This standalone package is ready to upload to **Payhip** as a downloadable `.zip` template with zero monorepo or backend dependencies. Pair it with your live demo preview URL (e.g. Vercel, Netlify, or GitHub Pages).
