-- Nexora database foundation for Supabase
-- Run this file in Supabase Dashboard -> SQL Editor.
-- Admin roles are assigned manually by the project owner; users cannot promote themselves.

create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  role text not null default 'user' check (role in ('user', 'admin')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.games (
  id uuid primary key default gen_random_uuid(),
  creator_id uuid references auth.users(id) on delete set null,
  title text not null check (char_length(title) between 1 and 80),
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  description text not null default '' check (char_length(description) <= 2000),
  genre text not null default 'Other',
  cover_url text,
  game_url text,
  status text not null default 'draft' check (status in ('draft', 'published', 'archived')),
  featured boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  published_at timestamptz
);

create index if not exists games_status_created_at_idx
  on public.games (status, created_at desc);
create index if not exists games_creator_id_idx
  on public.games (creator_id);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = public
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists profiles_set_updated_at on public.profiles;
create trigger profiles_set_updated_at
before update on public.profiles
for each row execute function public.set_updated_at();

drop trigger if exists games_set_updated_at on public.games;
create trigger games_set_updated_at
before update on public.games
for each row execute function public.set_updated_at();

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, display_name)
  values (new.id, coalesce(new.raw_user_meta_data ->> 'name', split_part(new.email, '@', 1)))
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
after insert on auth.users
for each row execute function public.handle_new_user();

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.profiles
    where id = (select auth.uid()) and role = 'admin'
  );
$$;

alter table public.profiles enable row level security;
alter table public.games enable row level security;

drop policy if exists "Users can read their own profile" on public.profiles;
create policy "Users can read their own profile"
on public.profiles for select
to authenticated
using (id = (select auth.uid()));

drop policy if exists "Admins can read all profiles" on public.profiles;
create policy "Admins can read all profiles"
on public.profiles for select
to authenticated
using (public.is_admin());

drop policy if exists "Public can read published games" on public.games;
create policy "Public can read published games"
on public.games for select
to anon, authenticated
using (status = 'published' or public.is_admin());

drop policy if exists "Admins can insert games" on public.games;
create policy "Admins can insert games"
on public.games for insert
to authenticated
with check (public.is_admin());

drop policy if exists "Admins can update games" on public.games;
create policy "Admins can update games"
on public.games for update
to authenticated
using (public.is_admin())
with check (public.is_admin());

drop policy if exists "Admins can delete games" on public.games;
create policy "Admins can delete games"
on public.games for delete
to authenticated
using (public.is_admin());

-- After creating your own account in Supabase Auth, replace the email below
-- with the exact email used for that account, then run this statement separately:
-- update public.profiles
-- set role = 'admin'
-- where id = (select id from auth.users where email = 'YOUR_LOGIN_EMAIL');
