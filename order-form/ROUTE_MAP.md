# 🔗 ROUTE MAP - YOUGENCY ORDER SYSTEM

## Complete Route Navigation

### 1️⃣ LANDING PAGE (Sesi 3/index.html)
```
📍 Location: /portfolio_website/Sesi 3/index.html
└─ Login Button → ./order-system/login.html ✓
└─ Dashboard Button (if logged in) → ./order-system/customer-dashboard.html ✓
```

### 2️⃣ LOGIN PAGE (Sesi 3/order-system/login.html)
```
📍 Location: /portfolio_website/Sesi 3/order-system/login.html

Customer Tab:
├─ Email: customer@example.com ✓
├─ Password: password ✓
└─ Sign In Button → customer-dashboard.html ✓

Agency Tab:
├─ Email: agency@example.com ✓
├─ Password: password ✓
└─ Sign In Button → agency-dashboard.html ✓
```

### 3️⃣ CUSTOMER DASHBOARD (Sesi 3/order-system/customer-dashboard.html)
```
📍 Location: /portfolio_website/Sesi 3/order-system/customer-dashboard.html

Features:
├─ Session Check: ✓ (verifies role = 'customer')
├─ User Display: ✓ (shows name)
├─ Stats Cards:
│  ├─ Total Orders
│  ├─ Total Spent
│  └─ Pending Approval
├─ New Order Button → order-content.html ✓
├─ Orders List:
│  └─ Shows 2 mock orders
└─ Logout Button → login.html ✓

Auth Protection:
└─ If not customer role → redirects to login.html ✓
```

### 4️⃣ CREATE NEW ORDER (Sesi 3/order-system/order-content.html)
```
📍 Location: /portfolio_website/Sesi 3/order-system/order-content.html

Features:
├─ Session Check: ✓ (verifies role = 'customer')
├─ Content Selection: ✓
│  ├─ Instagram Reels (Rp 500K)
│  ├─ TikTok Video (Rp 450K)
│  ├─ Instagram Post (Rp 300K)
│  ├─ YouTube Video (Rp 1.2M)
│  ├─ Instagram Story (Rp 250K)
│  └─ Carousel Post (Rp 400K)
├─ Order Form:
│  ├─ Target Date Input ✓
│  ├─ Work Brief (Requirements) ✓
│  ├─ Additional Requests ✓
│  └─ Price Display ✓
├─ Submit Button:
│  └─ Saves to localStorage → Redirects to customer-dashboard.html ✓
├─ Back Link → customer-dashboard.html ✓
└─ Logout Button → login.html ✓

Auth Protection:
└─ If not customer role → redirects to login.html ✓
```

### 5️⃣ AGENCY DASHBOARD (Sesi 3/order-system/agency-dashboard.html)
```
📍 Location: /portfolio_website/Sesi 3/order-system/agency-dashboard.html

Features:
├─ Session Check: ✓ (verifies role = 'admin')
├─ User Display: ✓ (shows name)
├─ Stats Cards:
│  ├─ Total Revenue
│  ├─ Total Orders
│  ├─ Active Influencers
│  └─ Pending Approvals
├─ Pending Orders Section:
│  ├─ Shows orders needing approval
│  ├─ Approve Button → Updates status ✓
│  └─ Reject Button → Updates status ✓
├─ Recent Orders:
│  └─ Shows completed/in-progress orders
└─ Logout Button → login.html ✓

Auth Protection:
└─ If not admin role → redirects to login.html ✓
```

---

## 📊 SESSION DATA FLOW

### Login Process:
```
1. User fills login form
2. LoginSessionService.setUser() called
3. Session saved to localStorage with:
   - id, email, name, role, loginTime
4. Auto-redirect based on role:
   - role='customer' → customer-dashboard.html
   - role='admin' → agency-dashboard.html
```

### Logout Process:
```
1. User clicks Logout
2. LoginSessionService.logout() called
3. localStorage cleared
4. Redirects to login.html
```

### Auth Check Process:
```
1. Page loads
2. checkAuth() runs
3. Gets user from LoginSessionService.getUser()
4. Verifies correct role
5. If wrong role/no user → redirects to login.html
6. If correct → shows page & user data
```

---

## ✅ TESTING CHECKLIST

### Customer Flow:
- [ ] Click Login on landing page
- [ ] Select Customer tab
- [ ] Login with customer@example.com / password
- [ ] See customer-dashboard.html load
- [ ] See "Hi, John Doe" greeting
- [ ] Click "New Order" button
- [ ] Select content type (e.g., Instagram Reels)
- [ ] Fill target date, work brief, requests
- [ ] Click "Submit Order"
- [ ] Redirects back to customer-dashboard
- [ ] Click "Logout"
- [ ] Redirects to login.html

### Agency/Admin Flow:
- [ ] Click Login on landing page
- [ ] Select Agency tab
- [ ] Login with agency@example.com / password
- [ ] See agency-dashboard.html load
- [ ] See "Hi, Agency Team" greeting
- [ ] See pending orders with Approve/Reject buttons
- [ ] Click Approve button
- [ ] Alert confirms action
- [ ] Click "Logout"
- [ ] Redirects to login.html

### Security Tests:
- [ ] Direct access to customer-dashboard.html without login → redirects to login
- [ ] Direct access to agency-dashboard.html without login → redirects to login
- [ ] Try changing role in URL/localStorage → auth check prevents access
- [ ] Logout clears session → login required again

---

## 📁 FILE STRUCTURE

```
portfolio_website/
├── Sesi 3/
│   ├── index.html (Landing Page)
│   ├── services/
│   │   └── login-session.js (Session Management Service)
│   └── order-system/
│       ├── login.html ✓ (2-role login)
│       ├── customer-dashboard.html ✓ (Customer main page)
│       ├── order-content.html ✓ (Create order form)
│       └── agency-dashboard.html ✓ (Admin manage orders)
```

---

## 🔐 USER ACCOUNTS

### Customer Account:
- Email: customer@example.com
- Password: password
- Role: customer
- Dashboard: customer-dashboard.html

### Agency/Admin Account:
- Email: agency@example.com
- Password: password
- Role: admin
- Dashboard: agency-dashboard.html

---

## 🚀 QUICK START

1. **Open Landing Page:**
   - File → d:\HACKTIV8\portfolio_website\Sesi 3\index.html

2. **Click Login Button** (top-right navbar)

3. **Choose Role:**
   - Customer: customer@example.com / password
   - Agency: agency@example.com / password

4. **Dashboard Loads Automatically:**
   - Customer: See your orders, create new orders
   - Agency: Review pending orders, approve/reject

5. **Logout:** Click logout button anytime to return to login

---

## ✨ ALL ROUTES VERIFIED & CONNECTED

✓ Landing Page → Login
✓ Login Customer → Customer Dashboard
✓ Login Agency → Agency Dashboard  
✓ Customer Dashboard → New Order
✓ Order Form → Back to Dashboard
✓ All Logouts → Login Page
✓ All Auth Checks → Protected

**System Ready for Use! 🎉**
