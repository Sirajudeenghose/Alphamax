-- Alphamax Lead Persistence Schema
-- =============================================================================
-- How to apply:
--   1. Open your Supabase project dashboard -> SQL Editor -> New query.
--   2. Paste and run this entire script.
--   3. Add these environment variables to .env.local (and your host env):
--        NEXT_PUBLIC_SUPABASE_URL=<your-project-url>
--        NEXT_PUBLIC_SUPABASE_ANON_KEY=<your-anon-key>
--        SUPABASE_SERVICE_ROLE_KEY=<your-service-role-key>  -- optional, preferred for /admin reads & updates
--        ADMIN_DASHBOARD_SECRET=<long-random-secret>        -- required to unlock /admin
--
-- Security model:
--   - Anonymous website visitors can INSERT new enquiries only (never SELECT/UPDATE/DELETE).
--   - The /admin API uses SUPABASE_SERVICE_ROLE_KEY (server-only, never exposed to the browser)
--     to list and update enquiries after verifying ADMIN_DASHBOARD_SECRET.
-- =============================================================================

create extension if not exists pgcrypto;

create table if not exists public.enquiries (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  status text not null default 'new'
    check (status in ('new', 'contacted', 'quoted', 'booked', 'archived')),
  client_name text not null,
  phone text not null,
  email text,
  event_type text not null,
  services text[] not null default '{}',
  package_tier text,
  event_date text,
  date_flexible boolean not null default false,
  city text,
  custom_city text,
  venue_name text,
  guest_count text,
  budget text,
  source text,
  notes text,
  internal_notes text not null default '',
  estimator_summary jsonb
);

create index if not exists enquiries_created_at_desc_idx
  on public.enquiries (created_at desc);

create index if not exists enquiries_status_idx
  on public.enquiries (status);

alter table public.enquiries enable row level security;

-- Allow public website visitors to submit new enquiries (INSERT only).
drop policy if exists "Allow anonymous enquiry inserts" on public.enquiries;
create policy "Allow anonymous enquiry inserts"
  on public.enquiries
  for insert
  to anon, authenticated
  with check (true);

-- Explicit full access for server-side service role operations.
drop policy if exists "Allow service role full access" on public.enquiries;
create policy "Allow service role full access"
  on public.enquiries
  for all
  to service_role
  using (true)
  with check (true);
