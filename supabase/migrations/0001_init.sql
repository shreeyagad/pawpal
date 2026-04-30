-- PawPal MVP schema: pets, health_records, appointments, supplies.
-- Multi-tenant via auth.users; RLS restricts every row to the pet's owner.

create extension if not exists "pgcrypto";

-- =========================
-- pets
-- =========================
create table if not exists public.pets (
  id          uuid primary key default gen_random_uuid(),
  owner_id    uuid not null references auth.users(id) on delete cascade,
  name        text not null,
  species     text not null check (species in ('dog','cat','bird','rabbit','reptile','fish','other')),
  breed       text,
  birth_date  date,
  photo_url   text,
  created_at  timestamptz not null default now()
);
create index if not exists pets_owner_id_idx on public.pets(owner_id);

-- =========================
-- health_records
-- =========================
create table if not exists public.health_records (
  id           uuid primary key default gen_random_uuid(),
  pet_id       uuid not null references public.pets(id) on delete cascade,
  type         text not null check (type in ('vaccination','medication','weight','note','illness','allergy')),
  title        text not null,
  details      text,
  occurred_at  timestamptz not null default now(),
  created_at   timestamptz not null default now()
);
create index if not exists health_records_pet_id_idx on public.health_records(pet_id);

-- =========================
-- appointments
-- =========================
create table if not exists public.appointments (
  id            uuid primary key default gen_random_uuid(),
  pet_id        uuid not null references public.pets(id) on delete cascade,
  kind          text not null check (kind in ('vet','grooming','training','boarding','other')),
  title         text not null,
  location      text,
  notes         text,
  scheduled_at  timestamptz not null,
  reminder_at   timestamptz,
  created_at    timestamptz not null default now()
);
create index if not exists appointments_pet_id_idx on public.appointments(pet_id);
create index if not exists appointments_scheduled_at_idx on public.appointments(scheduled_at);

-- =========================
-- supplies
-- =========================
create table if not exists public.supplies (
  id          uuid primary key default gen_random_uuid(),
  pet_id      uuid not null references public.pets(id) on delete cascade,
  kind        text not null check (kind in ('food','treat','medication','toy','litter','grooming','other')),
  name        text not null,
  brand       text,
  quantity    numeric,
  unit        text,
  reorder_at  numeric,
  notes       text,
  created_at  timestamptz not null default now()
);
create index if not exists supplies_pet_id_idx on public.supplies(pet_id);

-- =========================
-- Row Level Security
-- =========================
alter table public.pets            enable row level security;
alter table public.health_records  enable row level security;
alter table public.appointments    enable row level security;
alter table public.supplies        enable row level security;

-- pets: owner can do anything with their pets
create policy "pets owner full access"
  on public.pets for all
  using (owner_id = auth.uid())
  with check (owner_id = auth.uid());

-- helper predicate for child tables: pet must belong to caller
-- (inlined per policy because Postgres RLS can't share predicates)

create policy "health_records via pet owner"
  on public.health_records for all
  using (exists (select 1 from public.pets p where p.id = pet_id and p.owner_id = auth.uid()))
  with check (exists (select 1 from public.pets p where p.id = pet_id and p.owner_id = auth.uid()));

create policy "appointments via pet owner"
  on public.appointments for all
  using (exists (select 1 from public.pets p where p.id = pet_id and p.owner_id = auth.uid()))
  with check (exists (select 1 from public.pets p where p.id = pet_id and p.owner_id = auth.uid()));

create policy "supplies via pet owner"
  on public.supplies for all
  using (exists (select 1 from public.pets p where p.id = pet_id and p.owner_id = auth.uid()))
  with check (exists (select 1 from public.pets p where p.id = pet_id and p.owner_id = auth.uid()));
