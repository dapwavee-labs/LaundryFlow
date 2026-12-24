# LaundryFlow — Fullstack Edition (BeliSC / DapCode)

Ready-to-customize laundry business website with Supabase PostgreSQL schema, Row Level Security (RLS), and privacy-protected order tracking.

> **Catatan Indonesia:** Paket ini menggunakan **DapLaundry** hanya sebagai *brand contoh*. Pembeli dapat mengganti seluruh identitas bisnis, layanan, harga, dan kontak untuk usaha laundry milik sendiri.

## Stack

- React 18 + TypeScript + Vite
- Tailwind CSS
- Supabase Auth & PostgreSQL (`@supabase/supabase-js`)

## Quick Start

```bash
npm install
cp .env.example .env
# Fill in your own Supabase URL & anon key
npm run dev
```

## Supabase Setup

1. Create a new Supabase project at [supabase.com](https://supabase.com).
2. Open **SQL Editor** and run `supabase/migrations/0001_initial_schema.sql`.
3. Copy your **Project URL** and **anon public key** into `.env`:
   ```env
   VITE_SUPABASE_URL=https://YOUR_PROJECT_ID.supabase.co
   VITE_SUPABASE_ANON_KEY=YOUR_SUPABASE_ANON_KEY
   ```
4. **Security rule:** Never place a `service_role` key inside frontend code or commit `.env` to Git.

## Privacy-Protected Order Tracking

Public order tracking calls the PostgreSQL RPC `public.track_order_public(p_order_code, p_phone_last4)`:

- Requires **both** the unique order code and the **last 4 digits** of the customer's phone number.
- Returns only initials (e.g. `R***a`), service summary, status stage, payment status, total, and estimated completion.
- Never exposes full customer name, phone number, pickup address, or private notes.

## Current Phase Status

- **Phase 1 (Complete):** Public business website (`DapLaundry`), reusable UI system, centralized branding config, PostgreSQL schema + RLS + tracking RPC, Codespaces setup.
- **Next Phase (Pending Founder Approval):** `/admin` dashboard (Owner & Cashier roles, POS, orders, customers, services, manual payments, digital receipts, reports, live business settings).
