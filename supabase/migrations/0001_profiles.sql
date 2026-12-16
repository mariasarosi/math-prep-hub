-- Math Hub · Etapa 1: profiluri și roluri (profesor / elev)
-- Rulează tot fișierul o singură dată în Supabase → SQL Editor → New query → Run.

create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text not null default '',
  email text,
  role text not null default 'elev' check (role in ('profesor', 'elev')),
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

-- Verifică dacă utilizatorul logat este profesor.
create or replace function public.is_teacher()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.profiles where id = auth.uid() and role = 'profesor'
  );
$$;

-- Fiecare își vede propriul profil; profesorul îi vede pe toți.
drop policy if exists "profil propriu sau profesor" on public.profiles;
create policy "profil propriu sau profesor"
  on public.profiles for select
  using (id = auth.uid() or public.is_teacher());

-- Fiecare își poate schimba numele (dar nu și rolul, vezi mai jos).
drop policy if exists "actualizare profil propriu" on public.profiles;
create policy "actualizare profil propriu"
  on public.profiles for update
  using (id = auth.uid())
  with check (id = auth.uid());

-- Nimeni nu își poate da singur rolul de profesor din aplicație.
create or replace function public.protect_role()
returns trigger
language plpgsql
as $$
begin
  if new.role is distinct from old.role and auth.uid() is not null then
    raise exception 'Rolul poate fi schimbat doar din Supabase.';
  end if;
  return new;
end;
$$;

drop trigger if exists protect_role on public.profiles;
create trigger protect_role
  before update on public.profiles
  for each row execute function public.protect_role();

-- La fiecare cont nou se creează automat un profil de „elev”.
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, full_name, email)
  values (new.id, coalesce(new.raw_user_meta_data ->> 'full_name', ''), new.email);
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();
