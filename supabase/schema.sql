-- Supabase schema for pre-launch Contact Enquiries & Launch Updates
-- Matches src/services/platformService.ts REST endpoints

create table if not exists public.contact_enquiries (
  id uuid primary key default gen_random_uuid(),
  reference_id text not null,
  name text not null check (char_length(trim(name)) >= 2),
  email text not null,
  enquiry_type text not null check (
    enquiry_type in (
      'general',
      'support',
      'investor',
      'business',
      'airport-mobility'
    )
  ),
  organization text,
  message text not null check (char_length(trim(message)) >= 15),
  created_at timestamptz not null default now()
);

create table if not exists public.launch_updates (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  created_at timestamptz not null default now()
);

alter table public.contact_enquiries enable row level security;
alter table public.launch_updates enable row level security;

-- Allow public anonymous inserts only (no public SELECT/UPDATE/DELETE)
create policy "Allow anonymous enquiry inserts"
  on public.contact_enquiries
  for insert
  to anon
  with check (true);

create policy "Allow anonymous launch update inserts"
  on public.launch_updates
  for insert
  to anon
  with check (true);
