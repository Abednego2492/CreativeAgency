-- OWNER GOOGLE LOGIN SETUP
-- Goal: allow selected Gmail accounts to auto-get owner/admin role after Google OAuth.
-- Run this once in Supabase SQL Editor.

begin;

create table if not exists public.admin_allowlist (
  email text primary key,
  role varchar(50) not null check (role in ('owner', 'super_admin', 'agency', 'admin', 'editor', 'viewer')),
  created_at timestamptz default now()
);

-- Ensure role constraint supports current app roles even on existing table.
alter table if exists public.admin_allowlist
  drop constraint if exists admin_allowlist_role_check;
alter table if exists public.admin_allowlist
  add constraint admin_allowlist_role_check
  check (role in ('owner', 'super_admin', 'agency', 'admin', 'editor', 'viewer'));

-- Replace these emails with real owner/admin Gmail accounts.
insert into public.admin_allowlist (email, role) values
  ('abednego0492@gmail.com', 'owner'),
  ('creativeyougency@gmail.com', 'super_admin')
on conflict (email) do update set role = excluded.role;

create or replace function public.handle_new_auth_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  assigned_role text;
begin
  select a.role
  into assigned_role
  from public.admin_allowlist a
  where lower(a.email) = lower(new.email)
  limit 1;

  if assigned_role is null then
    assigned_role := 'customer';
  end if;

  insert into public.users (id, email, full_name, role)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data->>'full_name', split_part(new.email, '@', 1)),
    assigned_role
  )
  on conflict (id) do update
    set email = excluded.email,
        full_name = coalesce(excluded.full_name, public.users.full_name),
        role = coalesce(assigned_role, public.users.role);

  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_auth_user();

-- Backfill existing users to match allowlist.
update public.users u
set role = a.role,
    updated_at = now()
from public.admin_allowlist a
where lower(u.email) = lower(a.email);

-- Backfill missing profile rows for users that already exist in auth.users.
insert into public.users (id, email, full_name, role, created_at, updated_at)
select
  au.id,
  au.email,
  coalesce(au.raw_user_meta_data->>'full_name', split_part(au.email, '@', 1)) as full_name,
  coalesce(al.role, 'customer') as role,
  now(),
  now()
from auth.users au
left join public.users pu on pu.id = au.id
left join public.admin_allowlist al on lower(al.email) = lower(au.email)
where pu.id is null;

commit;
