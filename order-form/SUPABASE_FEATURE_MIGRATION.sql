-- YOUGENCY FEATURE MIGRATION
-- Run this once in Supabase SQL Editor after FIXED_SUPABASE_SETUP.sql
-- Covers:
-- 1) Optional wizard fields in orders (step 2)
-- 2) Payment config structured fields in payment_methods
-- 3) Backfill data from existing JSON/config rows

begin;

-- 1) Orders: explicit optional fields for better sync/reporting.
alter table if exists public.orders
  add column if not exists talent_gender varchar(20),
  add column if not exists sample_shipping_resi text,
  add column if not exists sample_shipping_proof text,
  add column if not exists return_address text;

update public.orders
set
  talent_gender = coalesce(talent_gender, form_step_2_data->>'talent_gender'),
  sample_shipping_resi = coalesce(sample_shipping_resi, form_step_2_data->>'sample_shipping_resi'),
  sample_shipping_proof = coalesce(sample_shipping_proof, form_step_2_data->>'sample_shipping_proof'),
  return_address = coalesce(return_address, form_step_2_data->>'return_address')
where form_step_2_data is not null;

-- 2) Payment methods: optional structured bank fields.
alter table if exists public.payment_methods
  add column if not exists account_name text,
  add column if not exists bank_name text,
  add column if not exists account_number text;

-- 3) Backfill payment method from landing_page_config.payment_config.
with cfg as (
  select value_text
  from public.landing_page_config
  where section = 'payment_config'
    and key_name = 'default'
    and is_active = true
  order by updated_at desc
  limit 1
),
parsed as (
  select
    (value_text::jsonb ->> 'account_name') as account_name,
    (value_text::jsonb ->> 'bank_name') as bank_name,
    (value_text::jsonb ->> 'account_number') as account_number,
    (value_text::jsonb ->> 'qris_image_url') as qris_image_url
  from cfg
)
update public.payment_methods pm
set
  account_name = coalesce(pm.account_name, parsed.account_name),
  bank_name = coalesce(pm.bank_name, parsed.bank_name),
  account_number = coalesce(pm.account_number, parsed.account_number),
  qr_code_url = coalesce(pm.qr_code_url, nullif(parsed.qris_image_url, ''))
from parsed
where pm.method_name = 'QRIS Manual';

commit;
