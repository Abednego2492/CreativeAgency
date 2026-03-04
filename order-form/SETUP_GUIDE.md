# Yougency Order System — Complete Setup Guide

## Overview
This document provides step-by-step instructions to set up the Yougency Creative Order Management System with Supabase database, user authentication, and order workflow.

---

## Phase 1: Database Setup

### Step 1: Initialize Supabase Schema
1. Log in to [Supabase Dashboard](https://app.supabase.com)
2. Navigate to **SQL Editor**
3. Click **"New Query"** and paste the entire content of `order-form/SUPABASE_SETUP.sql`
4. Click **Run** (or press Ctrl+Enter) to execute the full schema setup

This will create:
- 10 tables (users, products, categories, orders, transactions, etc.)
- Relationships and foreign keys
- Row-Level Security (RLS) policies
- Auth trigger for auto-creating user profiles
- Indexes for performance
- Sample categories and products

### Step 2: Verify Database Creation
After the query completes:
1. Go to **Table Editor** in Supabase
2. Verify these tables exist with data:
   - `public.users` (empty initially; populated on first OAuth login)
   - `public.categories` (9 sample categories)
   - `public.products` (3 sample products)
   - `public.payment_methods` (1 QRIS method)

---

## Phase 2: Authentication Setup

### Step 1: Enable Google OAuth in Supabase
1. In Supabase Dashboard, go to **Authentication > Providers**
2. Click **Google**
3. Enable the provider and enter:
   - **Client ID**: Your Google OAuth Client ID
   - **Client Secret**: Your Google OAuth Client Secret
   
   *(If you don't have Google OAuth credentials, generate them at [Google Cloud Console](https://console.cloud.google.com/))*

4. Add Authorized Redirect URIs:
   - `https://<your-supabase-url>/auth/v1/callback`
   - `http://localhost:5500/order-form/auth-callback.html` (for local testing)

### Step 2: Configure App Credentials
1. Open `order-form/config.js`
2. Verify SUPABASE_URL and SUPABASE_ANON_KEY match your Supabase project
   - Find these in Supabase > Settings > API

---

## Phase 3: Testing Workflows

### Test 1: User Registration & Profile Creation

**Goal**: Verify that Google OAuth creates a user profile in `public.users`.

**Steps**:
1. Open `order-form/login.html` in your browser
2. Click **"Sign In with Google"**
3. Complete Google login flow
4. You should be redirected to `auth-callback.html` (loading screen)
5. After ~2 seconds, redirected to `order-form/customer-dashboard.html`

**Verify**:
- In Supabase Dashboard, go to **Table Editor > public.users**
- Find your email; confirm `role = 'customer'` (default)

### Test 2: Customer Order Workflow (Latest)

**Goal**: Test order form (Step 1-4), save draft, payment proof, and monitoring workflow.

**Steps**:
1. On Customer Dashboard, click in **"Catalog"** tab
2. Click a product card
3. Click **"Order Content"** to open the Order Wizard
4. **Step 1 (Content Brief)**:
   - Enter brief text in "Content Description & Brief" field
   - Enter or paste a media URL (optional)
   - Click **"Next Step"**
5. **Step 2 (Specification)**:
   - Select **Duration**: `30 Detik` or `60 Detik`
   - Select **Delivery**: `3 Hari (Standard)` or pick faster option (adds surcharge)
   - Optionally check shipping/return options
   - Click **"Next Step"**
6. **Step 3 (Buyer Guidance)**:
   - Read and check all agreement clauses
7. **Step 4 (Payment)**:
   - Optional: click **Save Draft** (status `draft`, not visible in owner queue)
   - Upload payment proof (optional if business flow allows)
   - Click **Submit Order**
8. You should see success alert and be redirected to **Monitoring** tab

**Verify Order in Database**:
1. In Supabase, go to **Table Editor > public.orders**
2. You should see a new row with:
   - `user_id` = your auth user id
   - `product_id` = the product you selected
   - `selected_duration` = your choice (e.g., "30s")
   - `selected_delivery` = your choice (e.g., "3d")
   - `order_status` = `'draft'` when saving draft
   - `order_status` = `'pending_payment'` after final submit
   - `form_step_1_data`, `form_step_2_data`, `form_step_3_data` = JSON data from your form inputs
   - `base_price` + `delivery_surcharge` = `total_price`

### Test 3: Admin Role & Owner Dashboard

**Goal**: Test owner access to agency dashboard.

**Steps**:
1. In Supabase > Table Editor > public.users, find your profile
2. Edit the row and change `role` from `'customer'` to `'owner'`
3. Sign out from Customer Dashboard (click **Logout**)
4. Re-login with Google (should create another profile or reuse existing one)
5. On redirect, you should be sent to `order-form/agency-dashboard.html` (not customer dashboard)

**Verify**:
- Owner dashboard loads without errors
- You can access owner-only features

### Recommended: Auto-assign Owner Role by Gmail (One-Time Setup)

If you want owner/admin users to sign in with Google directly (without manual role edit each time):

1. Open **SQL Editor** in Supabase
2. Run `order-form/OWNER_GOOGLE_SETUP.sql`
3. Edit the allowlist emails in that file:
   - `owner@yourdomain.com` -> your real owner Gmail
   - `admin@yourdomain.com` -> your real admin Gmail
4. Save and run again if you add new owner/admin emails later

Result:
- If email is in `public.admin_allowlist`, new Google login gets role `owner` / `super_admin` / `agency` automatically
- Other users stay `customer`

---

## Phase 4: Data Seeding (Optional)

### Add More Products Manually

1. In Supabase Dashboard, go to **Table Editor > public.products**
2. Click **"Insert row"** and fill:
   - `category_id`: Pick a category UUID from `public.categories`
   - `name`: Product name (e.g., "Real Estate Tour Video")
   - `base_price`: Price in IDR (e.g., 250000)
   - `image_url`: URL to thumbnail image
   - `preview_video_url`: URL to preview video (optional)
   - `durasi_options`: JSON like `{"30s": true, "60s": true, "90s": false}`
   - `delivery_options`: JSON like `{"12h": false, "1d": true, "2d": true, "3d": true}`
   - `is_top_recommended`: true to add "Top Seller" badge

3. Click **"Save"**

### Example JSON Values
```json
{
  "30s": true,
  "60s": true,
  "90s": false
}
```

```json
{
  "12h": false,
  "1d": false,
  "2d": true,
  "3d": true
}
```

---

## Phase 5: RLS Policies Verification

The SQL setup already created RLS policies. Verify they work:

1. **Customer can view own orders**:
   - Sign in as customer
   - Should only see their own orders

2. **Admin can view all orders**:
   - Sign in as owner/admin (role = 'owner')
   - Should see all customer orders (if agency dashboard is updated to query via Supabase)

3. **Products visible to all authenticated users**:
   - Both customers and admins see the full product catalog

---

## Troubleshooting

### Issue: "User not authenticated" on order submission
**Fix**: 
- Clear browser cache/localStorage
- Sign out and re-login
- Check that your user profile exists in `public.users`

### Issue: Products not showing on Customer Dashboard
**Fix**:
- Verify products exist in `public.products` table
- Check that `is_active = true` for products
- Open browser DevTools > Console and check for fetch errors

### Issue: Cannot access agency-dashboard (404 or wrong path)
**Fix**:
- Verify file exists at `order-form/agency-dashboard.html`
- Check `services/login-session.js` has correct redirect paths

### Issue: OAuth callback keeps looping
**Fix**:
- Clear browser storage: DevTools > Storage > Clear All
- Verify auth-callback.html file exists at correct path
- Check Google OAuth redirect URIs are set correctly

---

## API Field Mappings

### Order Submission
When a customer submits an order, the form data is stored:

```javascript
{
  user_id: auth_user.id,              // Authenticated user
  product_id: selected_product.id,    // Selected product
  selected_duration: "30s" | "60s",   // Form Step 2
  selected_delivery: "3d" | "2d" | "1d" | "12h",  // Form Step 2
  form_step_1_data: {                 // Form Step 1 JSON
    brand_brief: "...",
    media_url: "...",
    uploaded_at: timestamp
  },
  form_step_2_data: {                 // Form Step 2 JSON
    selected_duration: "...",
    selected_delivery: "...",
    sample_shipping_enabled: boolean,
    sample_shipping_resi: "...",
    sample_return_enabled: boolean,
    return_address: "...",
    talent_creator: "..."
  },
  form_step_3_data: {                 // Form Step 3 JSON
    buyer_guidance_clauses: [...],
    agreed_at: timestamp
  },
  base_price: number,                 // Product base price
  duration_surcharge: 0,              // (Future: for duration options)
  delivery_surcharge: number,         // 0, 100000, 200000, 500000
  total_price: base_price + delivery_surcharge,
  order_status: "draft" | "pending_payment"
}
```

### Monitoring Status Workflow

Owner-side:
- `pending_payment` -> owner verifies -> `process`
- owner sends draft link -> `need_action`
- customer accept -> `accepted`
- owner sends final link -> `completed`
- customer request revision -> `request_revision`
- owner sends revision link -> `need_action_revisi`

Customer-side notes:
- Status `draft` is editable in wizard and excluded from Monitoring cards.
- Status `need_action` / `need_action_revisi` must show action buttons `View Link` + `Accept/Revisi`.

---

## Next Steps

1. ✅ **Complete Schema Setup** — Run SUPABASE_SETUP.sql
2. ✅ **Enable Google OAuth** — Configure in Supabase
3. ✅ **Test Sign-in** — Verify user profile creation
4. ✅ **Test Order Submission** — Create test order
5. ⬜ **Implement Owner Dashboard** — Update agency-dashboard.html to query Supabase
6. ⬜ **Order Management UI** — Owner features to update order status & push links
7. ⬜ **Payment Integration** — Wire up payment verification (QRIS proof upload)
8. ⬜ **Revision Workflow** — Implement auto-accept deadline & revision tracking

---

## Support & Additional Resources

- [Supabase Docs](https://supabase.com/docs)
- [Supabase RLS Guide](https://supabase.com/docs/guides/auth/row-level-security)
- [Google OAuth Setup](https://developers.google.com/identity/protocols/oauth2)
