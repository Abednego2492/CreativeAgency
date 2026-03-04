-- HOTFIX: resolve "infinite recursion detected in policy for relation users" (42P17)
-- Run this in Supabase SQL Editor for the affected project.

begin;

create or replace function public.is_admin_user()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.users u
    where u.id = auth.uid()
      and u.role in ('admin', 'super_admin', 'owner', 'agency', 'editor', 'viewer')
  );
$$;

drop policy if exists users_select_admins on public.users;
create policy "users_select_admins" on public.users for select
  using ( public.is_admin_user() );

drop policy if exists products_manage_admins on public.products;
create policy "products_manage_admins" on public.products for all
  using ( public.is_admin_user() );

drop policy if exists categories_manage_admins on public.categories;
create policy "categories_manage_admins" on public.categories for all
  using ( public.is_admin_user() );

drop policy if exists transactions_select_admins on public.transactions;
create policy "transactions_select_admins" on public.transactions for select
  using ( public.is_admin_user() );

drop policy if exists orders_select_admins on public.orders;
create policy "orders_select_admins" on public.orders for select
  using ( public.is_admin_user() );

drop policy if exists orders_update_own on public.orders;
create policy "orders_update_own" on public.orders for update
  using ( auth.uid() = user_id ) with check ( auth.uid() = user_id );

drop policy if exists orders_update_admins on public.orders;
create policy "orders_update_admins" on public.orders for update
  using ( public.is_admin_user() );

drop policy if exists history_select_own_or_admin on public.history;
create policy "history_select_own_or_admin" on public.history for select
  using (
    auth.uid() = (select user_id from public.orders where id = order_id)
    or public.is_admin_user()
  );

drop policy if exists landing_page_manage_admins on public.landing_page_config;
create policy "landing_page_manage_admins" on public.landing_page_config for all
  using ( public.is_admin_user() );

commit;
