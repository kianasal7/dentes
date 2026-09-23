-- DENTÉS V1 database schema
-- Run in the Supabase SQL editor for the DENTÉS project.

create extension if not exists pgcrypto;

create type public.member_role as enum ('dentist','practice','hygienist','assistant');
create type public.post_type as enum ('clinical_space','staffing_need','professional_availability','referral_collaboration');

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  role public.member_role not null,
  display_name text not null,
  profession text,
  specialty text,
  location text,
  bio text,
  license_state text,
  license_number text,
  verification_status text not null default 'pending' check (verification_status in ('pending','verified','rejected')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.posts (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references public.profiles(id) on delete cascade,
  type public.post_type not null,
  title text not null,
  location text not null,
  availability text,
  details text not null,
  contact_preference text not null default 'dentes_message',
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.saved_posts (
  user_id uuid not null references public.profiles(id) on delete cascade,
  post_id uuid not null references public.posts(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_id, post_id)
);

alter table public.profiles enable row level security;
alter table public.posts enable row level security;
alter table public.saved_posts enable row level security;

create policy "Authenticated members can view profiles" on public.profiles for select to authenticated using (true);
create policy "Members create own profile" on public.profiles for insert to authenticated with check (auth.uid() = id);
create policy "Members update own profile" on public.profiles for update to authenticated using (auth.uid() = id) with check (auth.uid() = id);

create policy "Authenticated members can view active posts" on public.posts for select to authenticated using (is_active = true or auth.uid() = owner_id);
create policy "Members create own posts" on public.posts for insert to authenticated with check (auth.uid() = owner_id);
create policy "Members update own posts" on public.posts for update to authenticated using (auth.uid() = owner_id) with check (auth.uid() = owner_id);
create policy "Members delete own posts" on public.posts for delete to authenticated using (auth.uid() = owner_id);

create policy "Members view own saved posts" on public.saved_posts for select to authenticated using (auth.uid() = user_id);
create policy "Members save posts for self" on public.saved_posts for insert to authenticated with check (auth.uid() = user_id);
create policy "Members remove own saved posts" on public.saved_posts for delete to authenticated using (auth.uid() = user_id);

create index posts_owner_id_idx on public.posts(owner_id);
create index posts_type_idx on public.posts(type);
create index posts_location_idx on public.posts(location);
create index posts_created_at_idx on public.posts(created_at desc);
