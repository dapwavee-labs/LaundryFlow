-- LaundryFlow Fullstack Edition — Initial PostgreSQL Schema (Supabase)
-- Multi-tenant ready, Row Level Security enabled, privacy-protected public tracking RPC.

create extension if not exists "pgcrypto";

-- 1. Businesses (each buyer runs their own brand / outlet)
create table if not exists public.businesses (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  tagline text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 2. User profiles (extends auth.users)
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text,
  phone text,
  created_at timestamptz not null default now()
);

-- 3. Business members (Owner / Cashier roles)
create table if not exists public.business_members (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null references public.businesses (id) on delete cascade,
  user_id uuid not null references auth.users (id) on delete cascade,
  role text not null check (role in ('owner', 'cashier')),
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  unique (business_id, user_id)
);

-- 4. Business settings (branding & contact customization via Admin)
create table if not exists public.business_settings (
  business_id uuid primary key references public.businesses (id) on delete cascade,
  logo_url text,
  favicon_url text,
  primary_color text not null default '#287D80',
  secondary_color text not null default '#183153',
  hero_title text not null default 'Pakaian bersih.',
  hero_description text,
  hero_image_url text,
  whatsapp_number text,
  contact_email text,
  address text,
  opening_hours text,
  maps_url text,
  social_links jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

-- 5. Customers
create table if not exists public.customers (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null references public.businesses (id) on delete cascade,
  full_name text not null,
  phone text not null,
  phone_last4 text generated always as (right(regexp_replace(phone, '\D', '', 'g'), 4)) stored,
  address text,
  notes text,
  created_at timestamptz not null default now()
);

create index if not exists idx_customers_business_phone on public.customers (business_id, phone_last4);

-- 6. Services
create table if not exists public.services (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null references public.businesses (id) on delete cascade,
  slug text not null,
  title text not null,
  short_description text,
  description text,
  price numeric(12, 2) not null check (price >= 0),
  unit_label text not null default 'kg',
  turnaround text,
  image_url text,
  features jsonb not null default '[]'::jsonb,
  is_active boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  unique (business_id, slug)
);

-- 7. Orders
create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null references public.businesses (id) on delete cascade,
  customer_id uuid not null references public.customers (id) on delete restrict,
  order_code text not null unique,
  status text not null default 'received'
    check (status in ('received', 'washing', 'drying', 'ironing', 'ready', 'completed')),
  payment_status text not null default 'unpaid'
    check (payment_status in ('unpaid', 'partial', 'paid')),
  pickup_requested boolean not null default false,
  pickup_address text,
  estimated_weight_label text,
  final_total numeric(12, 2) not null default 0 check (final_total >= 0),
  estimated_ready_at timestamptz,
  notes text,
  created_by uuid references auth.users (id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_orders_business_status on public.orders (business_id, status);
create index if not exists idx_orders_code on public.orders (order_code);

-- 8. Order items
create table if not exists public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders (id) on delete cascade,
  service_id uuid references public.services (id) on delete set null,
  service_name_snapshot text not null,
  quantity numeric(10, 2) not null default 1 check (quantity > 0),
  unit_price numeric(12, 2) not null default 0 check (unit_price >= 0),
  subtotal numeric(12, 2) generated always as (quantity * unit_price) stored
);

-- 9. Payments (manual records: cash, transfer, other)
create table if not exists public.payments (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null references public.businesses (id) on delete cascade,
  order_id uuid not null references public.orders (id) on delete cascade,
  amount numeric(12, 2) not null check (amount > 0),
  method text not null check (method in ('cash', 'transfer', 'other')),
  notes text,
  recorded_by uuid references auth.users (id) on delete set null,
  paid_at timestamptz not null default now()
);

-- 10. Order status history
create table if not exists public.order_status_history (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders (id) on delete cascade,
  status text not null check (status in ('received', 'washing', 'drying', 'ironing', 'ready', 'completed')),
  note text,
  changed_by uuid references auth.users (id) on delete set null,
  created_at timestamptz not null default now()
);

-- Helper functions for RLS
create or replace function public.is_business_member(p_business_id uuid)
returns boolean
language sql
stable
security definer
as $$
  select exists (
    select 1
    from public.business_members bm
    where bm.business_id = p_business_id
      and bm.user_id = auth.uid()
      and bm.is_active = true
  );
$$;

create or replace function public.is_business_owner(p_business_id uuid)
returns boolean
language sql
stable
security definer
as $$
  select exists (
    select 1
    from public.business_members bm
    where bm.business_id = p_business_id
      and bm.user_id = auth.uid()
      and bm.role = 'owner'
      and bm.is_active = true
  );
$$;

-- Enable Row Level Security on all tables
alter table public.businesses enable row level security;
alter table public.profiles enable row level security;
alter table public.business_members enable row level security;
alter table public.business_settings enable row level security;
alter table public.customers enable row level security;
alter table public.services enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;
alter table public.payments enable row level security;
alter table public.order_status_history enable row level security;

-- Public read access ONLY for safe storefront data (services & business branding)
create policy "Public read active services"
  on public.services for select
  using (is_active = true or public.is_business_member(business_id));

create policy "Public read business info"
  on public.businesses for select
  using (true);

create policy "Public read business settings"
  on public.business_settings for select
  using (true);

-- Owner-only writes for settings, services, and staff management
create policy "Owner manage business settings"
  on public.business_settings for all
  using (public.is_business_owner(business_id))
  with check (public.is_business_owner(business_id));

create policy "Owner manage services"
  on public.services for all
  using (public.is_business_owner(business_id))
  with check (public.is_business_owner(business_id));

create policy "Owner manage members"
  on public.business_members for all
  using (public.is_business_owner(business_id))
  with check (public.is_business_owner(business_id));

-- Members (Owner & Cashier) manage customers, orders, items, payments, history
create policy "Members manage customers"
  on public.customers for all
  using (public.is_business_member(business_id))
  with check (public.is_business_member(business_id));

create policy "Members manage orders"
  on public.orders for all
  using (public.is_business_member(business_id))
  with check (public.is_business_member(business_id));

create policy "Members manage order items"
  on public.order_items for all
  using (exists (
    select 1 from public.orders o
    where o.id = order_id and public.is_business_member(o.business_id)
  ))
  with check (exists (
    select 1 from public.orders o
    where o.id = order_id and public.is_business_member(o.business_id)
  ));

create policy "Members manage payments"
  on public.payments for all
  using (public.is_business_member(business_id))
  with check (public.is_business_member(business_id));

create policy "Members manage status history"
  on public.order_status_history for all
  using (exists (
    select 1 from public.orders o
    where o.id = order_id and public.is_business_member(o.business_id)
  ))
  with check (exists (
    select 1 from public.orders o
    where o.id = order_id and public.is_business_member(o.business_id)
  ));

-- Own profile policy
create policy "Users manage own profile"
  on public.profiles for all
  using (auth.uid() = id)
  with check (auth.uid() = id);

-- Privacy-protected public order tracking RPC
-- Requires BOTH random order_code AND last 4 digits of customer's phone.
-- Never exposes full name, phone number, pickup address, or private notes.
create or replace function public.track_order_public(
  p_order_code text,
  p_phone_last4 text
)
returns table (
  order_code text,
  customer_initial text,
  service_summary text,
  status text,
  payment_status text,
  final_total numeric,
  estimated_ready_at timestamptz,
  updated_at timestamptz
)
language sql
stable
security definer
set search_path = public
as $$
  select
    o.order_code,
    left(c.full_name, 1) || '***' || right(c.full_name, 1) as customer_initial,
    coalesce(
      (select string_agg(oi.service_name_snapshot, ', ')
       from public.order_items oi
       where oi.order_id = o.id),
      'Laundry Order'
    ) as service_summary,
    o.status,
    o.payment_status,
    o.final_total,
    o.estimated_ready_at,
    o.updated_at
  from public.orders o
  join public.customers c on c.id = o.customer_id
  where upper(o.order_code) = upper(trim(p_order_code))
    and c.phone_last4 = trim(p_phone_last4)
  limit 1;
$$;

grant execute on function public.track_order_public(text, text) to anon, authenticated;
