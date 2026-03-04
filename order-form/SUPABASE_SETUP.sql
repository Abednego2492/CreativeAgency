-- =================================================================
-- !! WARNING: THIS WILL DELETE ALL EXISTING TABLES AND DATA !!
-- YOUGENCY CREATIVE | Full Database Reset Script
-- =================================================================
-- This script will completely wipe and rebuild the public schema
-- based on the application's requirements.
-- RUN THIS SCRIPT WITH CAUTION IN THE SUPABASE SQL EDITOR.
-- =================================================================

-- == Step 1: Drop existing objects to ensure a clean state ==

-- Drop the trigger on auth.users first, as it depends on the function.
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;

-- Drop the function that the trigger calls.
DROP FUNCTION IF EXISTS public.handle_new_auth_user();

-- Drop all tables from the public schema.
-- Using CASCADE to automatically remove dependent objects like policies,
-- indexes, and foreign key constraints from other tables.
DROP TABLE IF EXISTS public.roles CASCADE;
DROP TABLE IF EXISTS public.users CASCADE;
DROP TABLE IF EXISTS public.categories CASCADE;
DROP TABLE IF EXISTS public.products CASCADE;
DROP TABLE IF EXISTS public.payment_methods CASCADE;
DROP TABLE IF EXISTS public.transactions CASCADE;
DROP TABLE IF EXISTS public.orders CASCADE;
DROP TABLE IF EXISTS public.history CASCADE;
DROP TABLE IF EXISTS public.order_reviews CASCADE;
DROP TABLE IF EXISTS public.landing_page_config CASCADE;

-- == End of Cleanup. The setup script begins below. ==

-- ============================================
-- YOUGENCY CREATIVE | Supabase Setup Script
-- ============================================
-- Run this entire script in Supabase SQL Editor
-- To initialize database schema, relationships, RLS, and triggers

-- ============================================
-- 1. ROLES TABLE
-- ============================================
create table if not exists public.roles (
  id uuid primary key default uuid_generate_v4(),
  role_name varchar(50) unique not null,
  description text,
  created_at timestamptz default now()
);

-- Insert default roles
insert into public.roles (role_name, description) values
  ('admin', 'Administrator / Owner'),
  ('customer', 'Customer / Buyer'),
  ('super_admin', 'Super Administrator'),
  ('agency', 'Agency / Team Member')
on conflict (role_name) do nothing;

-- ============================================
-- 2. USERS TABLE (Extends auth.users)
-- ============================================
create table if not exists public.users (
  id uuid primary key references auth.users(id) on delete cascade,
  email text unique not null,
  role varchar(50) not null default 'customer',
  full_name text,
  phone_number varchar(20),
  address text,
  avatar_url text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- ============================================
-- 3. CATEGORIES TABLE
-- ============================================
create table if not exists public.categories (
  id uuid primary key default uuid_generate_v4(),
  name varchar(100) unique not null,
  description text,
  is_active boolean default true,
  created_at timestamptz default now()
);

-- Insert sample categories
insert into public.categories (name, description) values
  ('UGC', 'User Generated Content'),
  ('Edukasi', 'Educational Content'),
  ('Hiburan', 'Entertainment Content'),
  ('Review', 'Product Review Content'),
  ('Storytelling', 'Story-based Content'),
  ('Interactive', 'Interactive Content'),
  ('Cinematic', 'High-Quality Cinematic Content'),
  ('Fashion', 'Fashion & Lifestyle'),
  ('Rekomendasi', 'Product Recommendation')
on conflict (name) do nothing;

-- ============================================
-- 4. PRODUCTS TABLE
-- ============================================
create table if not exists public.products (
  id uuid primary key default uuid_generate_v4(),
  category_id uuid references public.categories(id) on delete set null,
  name varchar(255) not null,
  description text,
  base_price decimal(15, 2) default 200000,
  discounted_price decimal(15, 2),
  is_top_recommended boolean default false,
  durasi_options jsonb default '{"30s": true, "60s": true, "90s": false}'::jsonb,
  delivery_options jsonb default '{"12h": false, "1d": true, "2d": true, "3d": true}'::jsonb,
  image_url text,
  preview_video_url text,
  is_active boolean default true,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Insert sample products
insert into public.products 
  (category_id, name, description, base_price, is_top_recommended, image_url, preview_video_url, durasi_options, delivery_options)
select 
  c.id,
  'Video Lookbook Fashion',
  'Rekam suasana lookbook yang estetik dan menginspirasi.',
  150000,
  false,
  'https://images.unsplash.com/photo-1520975911629-904c0447434b?w=500&q=80',
  'https://example.com/preview-1.mp4',
  '{"30s": true, "60s": true}'::jsonb,
  '{"12h": false, "1d": true, "2d": true}'::jsonb
from public.categories c where c.name = 'Fashion';

insert into public.products 
  (category_id, name, description, base_price, is_top_recommended, image_url, preview_video_url, durasi_options, delivery_options)
select 
  c.id,
  'Unboxing & Rekomendasi',
  'Influencer membuka produkmu sambil memberikan review.',
  200000,
  true,
  'https://images.unsplash.com/photo-1503602642458-232111445657?w=500&q=80',
  'https://example.com/preview-2.mp4',
  '{"30s": false, "45s": true, "60s": true}'::jsonb,
  '{"12h": false, "1d": false, "2d": true, "3d": true}'::jsonb
from public.categories c where c.name = 'Rekomendasi';

insert into public.products 
  (category_id, name, description, base_price, is_top_recommended, image_url, preview_video_url, durasi_options, delivery_options)
select 
  c.id,
  'Storytelling Edukasi',
  'Materi edukatif yang menggugah.',
  300000,
  false,
  'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=500&q=80',
  'https://example.com/preview-3.mp4',
  '{"60s": true, "90s": true}'::jsonb,
  '{"2d": true, "3d": true}'::jsonb
from public.categories c where c.name = 'Edukasi';

-- ============================================
-- 5. PAYMENT METHODS TABLE
-- ============================================
create table if not exists public.payment_methods (
  id uuid primary key default uuid_generate_v4(),
  method_name varchar(100) not null unique,
  description text,
  qr_code_url text,
  is_active boolean default true,
  created_at timestamptz default now()
);

-- Insert default payment method
insert into public.payment_methods (method_name, description, qr_code_url) values
  ('QRIS Manual', 'Manual QRIS Transfer with Proof Upload', null)
on conflict (method_name) do nothing;

-- ============================================
-- 6. TRANSACTIONS / PAYMENTS TABLE
-- ============================================
create table if not exists public.transactions (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references public.users(id) on delete set null,
  amount decimal(15, 2) not null,
  payment_method_id uuid references public.payment_methods(id),
  payment_proof_url text,
  status varchar(50) default 'pending',
  notes text,
  expired_at timestamptz,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- ============================================
-- 7. ORDERS TABLE (Core Project Data)
-- ============================================
create table if not exists public.orders (
  id uuid primary key default uuid_generate_v4(),
  transaction_id uuid references public.transactions(id) on delete set null,
  user_id uuid not null references public.users(id) on delete cascade,
  product_id uuid references public.products(id) on delete set null,
  
  -- Form Step Data (JSON storage for flexibility)
  form_step_1_data jsonb,
  form_step_2_data jsonb,
  form_step_3_data jsonb,
  
  -- Selected Options
  selected_duration varchar(50),
  selected_delivery varchar(50),
  
  -- Pricing
  base_price decimal(15, 2),
  duration_surcharge decimal(15, 2) default 0,
  delivery_surcharge decimal(15, 2) default 0,
  total_price decimal(15, 2),
  
  -- Order Status
  order_status varchar(50) default 'pending_payment',
  
  -- Links & Content
  pre_url_link text,
  pre_revisi_link text,
  final_url_link text,
  final_revisi_url_link text,
  
  -- Revision Tracking
  revision_brief text,
  revision_count integer default 0,
  max_revision_count integer default 1,
  
  -- Timeline
  auto_accept_deadline timestamptz,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- ============================================
-- 8. HISTORY / AUDIT LOG TABLE
-- ============================================
create table if not exists public.history (
  id uuid primary key default uuid_generate_v4(),
  order_id uuid references public.orders(id) on delete cascade,
  action_type varchar(100),
  old_value text,
  new_value text,
  notes text,
  created_by uuid references public.users(id) on delete set null,
  created_at timestamptz default now()
);

-- ============================================
-- 9. ORDER REVIEWS TABLE
-- ============================================
create table if not exists public.order_reviews (
  id uuid primary key default uuid_generate_v4(),
  order_id uuid references public.orders(id) on delete cascade unique,
  rating integer default 5 check (rating >= 1 and rating <= 5),
  comment text,
  is_auto_rated boolean default false,
  created_at timestamptz default now()
);

-- ============================================
-- 10. LANDING PAGE CONFIG TABLE
-- ============================================
create table if not exists public.landing_page_config (
  id uuid primary key default uuid_generate_v4(),
  section varchar(100),
  key_name varchar(255),
  value_text text,
  value_media_url text,
  sort_order integer default 0,
  is_active boolean default true,
  updated_at timestamptz default now(),
  unique(section, key_name)
);

-- ============================================
-- 11. TRIGGER: Auto-create user profile from auth.users
-- ============================================
create or replace function public.handle_new_auth_user()
returns trigger language plpgsql security definer as $$
begin
  insert into public.users (id, email, full_name, role, created_at)
  values (
    new.id,
    new.email,
    coalesce(new.user_metadata->>'full_name', split_part(new.email, '@', 1)),
    'customer',
    now()
  )
  on conflict (email) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_auth_user();

-- ============================================
-- 12. ROW LEVEL SECURITY (RLS) POLICIES
-- ============================================

-- Enable RLS on all tables
alter table public.users enable row level security;
alter table public.products enable row level security;
alter table public.categories enable row level security;
alter table public.orders enable row level security;
alter table public.transactions enable row level security;
alter table public.order_reviews enable row level security;
alter table public.payment_methods enable row level security;
alter table public.history enable row level security;
alter table public.landing_page_config enable row level security;

-- -------- USERS TABLE POLICIES --------
create policy "users_select_self"
  on public.users for select
  using ( auth.uid() = id );

create policy "users_select_admins"
  on public.users for select
  using ( (select role from public.users where id = auth.uid()) in ('admin', 'super_admin', 'owner', 'agency') );

create policy "users_insert_self"
  on public.users for insert
  with check ( auth.uid() = id );

create policy "users_update_self"
  on public.users for update
  using ( auth.uid() = id )
  with check ( auth.uid() = id );

-- -------- PRODUCTS TABLE POLICIES --------
create policy "products_select_active"
  on public.products for select
  using ( is_active = true );

create policy "products_manage_admins"
  on public.products for all
  using ( (select role from public.users where id = auth.uid()) in ('admin', 'super_admin', 'owner', 'agency') );

-- -------- CATEGORIES TABLE POLICIES --------
create policy "categories_select_active"
  on public.categories for select
  using ( is_active = true );

create policy "categories_manage_admins"
  on public.categories for all
  using ( (select role from public.users where id = auth.uid()) in ('admin', 'super_admin', 'owner', 'agency') );

-- -------- PAYMENT METHODS TABLE POLICIES --------
create policy "payment_methods_select_active"
  on public.payment_methods for select
  using ( is_active = true );

-- -------- TRANSACTIONS TABLE POLICIES --------
create policy "transactions_select_own"
  on public.transactions for select
  using ( auth.uid() = user_id );

create policy "transactions_select_admins"
  on public.transactions for select
  using ( (select role from public.users where id = auth.uid()) in ('admin', 'super_admin', 'owner', 'agency') );

create policy "transactions_insert_self"
  on public.transactions for insert
  with check ( auth.uid() = user_id );

-- -------- ORDERS TABLE POLICIES --------
create policy "orders_select_own"
  on public.orders for select
  using ( auth.uid() = user_id );

create policy "orders_select_admins"
  on public.orders for select
  using ( (select role from public.users where id = auth.uid()) in ('admin', 'super_admin', 'owner', 'agency') );

create policy "orders_insert_self"
  on public.orders for insert
  with check ( auth.uid() = user_id );

create policy "orders_update_own"
  on public.orders for update
  using ( auth.uid() = user_id )
  with check ( auth.uid() = user_id );

create policy "orders_update_admins"
  on public.orders for update
  using ( (select role from public.users where id = auth.uid()) in ('admin', 'super_admin', 'owner', 'agency') );

-- -------- ORDER REVIEWS TABLE POLICIES --------
create policy "order_reviews_select_own"
  on public.order_reviews for select
  using ( 
    auth.uid() = (select user_id from public.orders where id = order_id)
    or (select role from public.users where id = auth.uid()) in ('admin', 'super_admin', 'owner', 'agency')
  );

create policy "order_reviews_insert_own"
  on public.order_reviews for insert
  with check ( 
    auth.uid() = (select user_id from public.orders where id = order_id)
  );

create policy "order_reviews_update_own"
  on public.order_reviews for update
  using ( 
    auth.uid() = (select user_id from public.orders where id = order_id)
  );

-- -------- HISTORY TABLE POLICIES --------
create policy "history_select_own_or_admin"
  on public.history for select
  using ( 
    auth.uid() = (select user_id from public.orders where id = order_id)
    or (select role from public.users where id = auth.uid()) in ('admin', 'super_admin', 'owner', 'agency')
  );

create policy "history_insert_admin"
  on public.history for insert
  with check ( (select role from public.users where id = auth.uid()) in ('admin', 'super_admin', 'owner', 'agency') );

-- -------- LANDING PAGE CONFIG POLICIES --------
create policy "landing_page_select_active"
  on public.landing_page_config for select
  using ( is_active = true );

create policy "landing_page_manage_admins"
  on public.landing_page_config for all
  using ( (select role from public.users where id = auth.uid()) in ('admin', 'super_admin', 'owner', 'agency') );

-- ============================================
-- 13. INDEXES (Performance Optimization)
-- ============================================
create index if not exists idx_users_email on public.users(email);
create index if not exists idx_users_role on public.users(role);
create index if not exists idx_products_category on public.products(category_id);
create index if not exists idx_products_active on public.products(is_active);
create index if not exists idx_orders_user on public.orders(user_id);
create index if not exists idx_orders_product on public.orders(product_id);
create index if not exists idx_orders_status on public.orders(order_status);
create index if not exists idx_transactions_user on public.transactions(user_id);
create index if not exists idx_history_order on public.history(order_id);
create index if not exists idx_order_reviews_order on public.order_reviews(order_id);

-- ============================================
-- SETUP COMPLETE
-- ============================================
-- Schema initialized with tables, relationships, RLS policies, and triggers
-- Next steps:
-- 1. Set up auth in Supabase Authentication > Providers
-- 2. Test OAuth flow (Google) to verify trigger creates users
-- 3. Manually assign role='owner' or 'admin' to test accounts
-- 4. Insert more products/categories as needed
