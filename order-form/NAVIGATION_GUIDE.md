# YOUGENCY - Navigation & Usage Guide

## 🗺️ Complete System Map

### Main Routes

```
┌─────────────────────────────────────────────────────────┐
│                     YOUGENCY PLATFORM                    │
│                     (order-system)                        │
└─────────────────────────────────────────────────────────┘

/               (Home/Default)
    ↓
    Redirects to /dashboard

/dashboard      (📊 OWNER ANALYTICS VIEW)
├─ Button: "Pesanan Baru" → /order
├─ Link: "Lihat Semua" → /orders
└─ Display:
   ├─ KPI Cards (Revenue, Orders, Influencers, Conversion)
   ├─ Revenue Chart (8 months)
   ├─ Top Influencers List
   └─ Recent Orders Table

/order          (📝 STEP 1: ORDER CREATION)
├─ Form Fields:
│  ├─ Content Types (multi-select)
│  ├─ Platforms (multi-select)
│  ├─ Description (textarea)
│  ├─ Budget (number input)
│  └─ Timeline (date picker)
├─ Features:
│  ├─ Auto-save draft
│  ├─ Form validation
│  └─ Next button
└─ Next: /influencer

/influencer     (👥 STEP 2: INFLUENCER SELECTION)
├─ Display:
│  ├─ Influencer Cards (5 options)
│  ├─ Add-ons Menu (5 services)
│  ├─ Budget Tracker
│  └─ Summary Sidebar
├─ Actions:
│  ├─ Toggle Influencer (multi-select)
│  ├─ Remove Influencer
│  ├─ Toggle Add-on
│  └─ Next Step button
└─ Next: /pricing

/pricing        (💰 STEP 3: PRICING REVIEW)
├─ Display:
│  ├─ Order Recap
│  ├─ Influencer List with Rates
│  ├─ Add-ons Summary
│  ├─ Cost Breakdown
│  │  ├─ Subtotal
│  │  ├─ Platform Fee (10%)
│  │  └─ Total
│  └─ Budget Comparison
├─ Actions:
│  ├─ Edit (goes back to previous steps)
│  └─ Proceed button
└─ Next: /payment

/payment        (💳 STEP 4: PAYMENT PROCESSING)
├─ Payment Methods:
│  ├─ Credit/Debit Card
│  │  ├─ Card Number (formatted)
│  │  ├─ Expiry Date (MM/YY format)
│  │  ├─ CVV
│  │  └─ Cardholder Name
│  ├─ Bank Transfer
│  │  ├─ Bank Selection
│  │  ├─ Account Display
│  │  └─ Instructions
│  └─ E-Wallet
│     ├─ Provider Selection
│     └─ Phone Number
├─ Billing Info:
│  ├─ Full Name
│  ├─ Email
│  └─ Phone
├─ Simulation:
│  ├─ 2-second processing
│  └─ Transaction ID generation
└─ Next: /order-success

/order-success  (✅ STEP 5: CONFIRMATION)
├─ Display:
│  ├─ Success Animation
│  ├─ Order Confirmation
│  ├─ Transaction ID
│  ├─ Order Details
│  ├─ Influencer Summary
│  ├─ Next Steps Timeline
│  └─ Support Contact
├─ Actions:
│  ├─ "Kembali ke Dashboard" → /dashboard
│  └─ "Buat Pesanan Baru" → /order
└─ End of workflow

/orders         (📋 ORDERS HISTORY)
├─ Features:
│  ├─ List All Orders
│  ├─ Status Filtering
│  │  ├─ All
│  │  ├─ Completed
│  │  ├─ In Progress
│  │  └─ Pending
│  ├─ Order Cards
│  └─ Order Details Modal
├─ Actions:
│  ├─ Click Order → Show Details
│  ├─ "Tutup" → Close Modal
│  └─ "Buat Pesanan Baru" → /order
└─ Back: /dashboard
```

---

## 🎮 Step-by-Step Walkthrough

### Complete Demo Flow (8-10 minutes)

#### 1️⃣ Start: Dashboard (2 minutes)
```
1. Open index.html in browser
2. App starts → Dashboard loads
3. View:
   - Total Revenue: Rp 45.5M
   - Orders: 23
   - Influencers: 12
   - Conversion: 8.5%
4. Scroll down:
   - See revenue chart
   - Top influencers
   - Recent orders
5. Click "Pesanan Baru" button
```

#### 2️⃣ Order Form (2 minutes)
```
1. Route: /order
2. Form appears
3. Select content types:
   - Click "Reels" ✓
   - Click "Tiktok" ✓
4. Select platforms:
   - Click "Instagram" ✓
   - Click "Tiktok" ✓
5. Description:
   - Type: "Product promotion for summer campaign"
6. Budget:
   - Input: 5,000,000
7. Timeline:
   - Start: Sept 1, 2024
   - End: Sept 30, 2024
8. See "Auto-save draft" message
9. Click "Lanjut" button
```

#### 3️⃣ Influencer Selection (2 minutes)
```
1. Route: /influencer
2. View influencer cards:
   - Sarah Johnson (2.5M followers, 8.5% engagement)
   - Budi Santoso (1.8M followers, 7.2% engagement)
   - Maya Putri (1.2M followers, 9.1% engagement)
   - Rido Nofrian (950K followers, 6.8% engagement)
   - Eka Firmansyah (750K followers, 7.5% engagement)
3. Select influencers:
   - Click on Sarah Johnson card
   - Click on Maya Putri card
   - See budget update: Rp 3,700,000 used
4. Select add-ons:
   - Check "Script Writing" (+Rp 300K)
   - Check "Video Editing" (+Rp 500K)
5. Watch budget:
   - Total becomes: Rp 4,500,000
   - Status: GREEN (still within budget)
6. Review summary:
   - 2 Influencers
   - 2 Add-ons
   - Total: Rp 4,500,000
7. Click "Lanjut" button
```

#### 4️⃣ Pricing Review (2 minutes)
```
1. Route: /pricing
2. See order recap:
   - Content: Reels, Tiktok
   - Platforms: Instagram, Tiktok
   - Budget: Rp 5,000,000
3. See cost breakdown:
   - Sarah Johnson: Rp 2,500,000
   - Maya Putri: Rp 1,200,000
   - Script Writing: Rp 300,000
   - Video Editing: Rp 500,000
   - Subtotal: Rp 4,500,000
   - Platform Fee (10%): Rp 450,000
   - TOTAL: Rp 4,950,000
4. See budget status:
   - Original: Rp 5,000,000
   - Remainder: Rp 50,000
   - Status: ✅ Within budget
5. Click "Lanjut ke Pembayaran" button
```

#### 5️⃣ Payment Processing (2 minutes)
```
1. Route: /payment
2. See order summary:
   - Total: Rp 4,950,000
3. Select payment method:
   - Click "Kartu Kredit" tab
4. Fill payment form:
   - Card Number: 4532015112830366
     (Auto-formats: 4532 0151 1283 0366)
   - Expiry: 1226
     (Auto-formats: 12/26)
   - CVV: 123
   - Name: John Doe
   - Email: john@example.com
   - Phone: +62812345678
5. Accept terms checkbox
6. Click "Proses Pembayaran" button
7. Wait 2 seconds (simulated processing)
8. See success notification
```

#### 6️⃣ Success Confirmation (1 minute)
```
1. Route: /order-success
2. See success animation (green checkmark)
3. View order info:
   - Order ID: TRX-1234567890
   - Status: ✅ Pembayaran Sukses
   - Date: August 25, 2024
   - Amount: Rp 4,950,000
4. See next steps:
   - Hubungi influencer
   - Diskusi konten
   - Influencer buat konten
   - Review & approval
   - Content live!
5. Actions:
   - "Kembali ke Dashboard" → /dashboard
   - "Buat Pesanan Baru" → /order (start over)
```

---

## 🎯 Quick Navigation Commands

### Keyboard-Like Navigation
```
From Any Page:
- Type: /dashboard → Go to dashboard
- Type: /order → Create new order
- Type: /orders → View history
- Browser Back button → Go back

Within Forms:
- Tab key → Move to next field
- Enter on button → Submit
- Esc key → No effect (can add modal close)
```

### Button Navigation

#### Dashboard Buttons
```
[Pesanan Baru]  → /order (Create new order)
[Lihat Semua →] → /orders (View history)
```

#### Order Form Buttons
```
[Lanjut]        → /influencer (Next step)
```

#### Influencer Buttons
```
[Lanjut]        → /pricing (Next step)
[Toggle Cards]  → Select/deselect
[Add/Remove]    → Manage selections
```

#### Pricing Buttons
```
[Edit]          → Go back to previous
[Lanjut ke Pembayaran] → /payment (Next step)
```

#### Payment Buttons
```
[Tab 1/2/3]     → Select payment method
[Proses Pembayaran] → Process payment
```

#### Success Buttons
```
[Kembali ke Dashboard]    → /dashboard
[Buat Pesanan Baru]       → /order
```

#### Orders History Buttons
```
[Filter Buttons] → Change view
[Order Cards]    → Click to see details
[Tutup]          → Close modal
[Buat Pesanan Baru] → /order
```

---

## 🔍 Data & States Viewing

### Using Browser DevTools

#### View State
```javascript
// In Console:
StateStore.getState()
// Returns entire application state
```

#### View Storage
```javascript
// In Console:
localStorage.getItem('current_order')
// Returns saved order draft
Storage.getCache('api_response')
// Returns cached API response
```

#### Listen to Events
```javascript
// In Console:
EventBusInstance.on('ORDER_CREATED', (data) => {
    console.log('Order created:', data);
});
```

#### Debug State Changes
```javascript
// In Console:
StateStore.debug()
// Logs entire state with timestamp
```

---

## 🎮 Interactive Elements Reference

### Form Inputs

#### Text Inputs
- Description field
- Card number
- Cardholder name
- Email address
- Phone number

#### Number Inputs
- Budget
- CVV

#### Date Inputs
- Start date
- End date
- Card expiry (auto-formatted)

#### Select/Multi-Select
- Content types (checkboxes)
- Platforms (checkboxes)
- Influencers (cards/clickable)
- Add-ons (checkboxes)
- Payment methods (tabs)

#### Radio Buttons
- Payment method selection
- Bank selection
- E-wallet provider

#### Dropdowns
- For future use

### Display Elements

#### Cards
- Influencer cards (clickable)
- KPI cards (informational)
- Order cards (clickable)

#### Tables
- Recent orders table
- Orders history table

#### Charts
- Revenue trend chart (visual bar chart)

#### Lists
- Top influencers list
- Order details list
- Filter list

#### Modals
- Order details modal
- Error message modal
- Confirmation modal (future)

---

## 📊 Data Entry Examples

### Order Form
```
Content Types: Reels, Tiktok, Post
Platforms: Instagram, Tiktok, YouTube
Description: "Summer product launch campaign with focus on young audience"
Budget: 7,500,000
Timeline: 2024-09-01 to 2024-09-30
```

### Payment Form (Card)
```
Card Number: 4532015112830366
Expiry: 1226 (December 2026)
CVV: 123
Cardholder: Budi Santoso
Email: budi@example.com
Phone: +62-812-345-6789
```

### Payment Form (Bank)
```
Bank: BCA
Account: 123456789
Amount: Rp 4,950,000
```

### Payment Form (E-Wallet)
```
Provider: OVO
Phone: +62812345678
Amount: Rp 4,950,000
```

---

## 🎯 Use Case Scenarios

### Scenario 1: New User Demo
```
1. Start at Dashboard
2. Explain analytics
3. Create sample order
4. Walk through influencer selection
5. Show pricing calculation
6. Process payment
7. Show confirmation
Time: 10-15 minutes
```

### Scenario 2: Technical Review
```
1. Show architecture in console
2. View state management
3. Check storage
4. Monitor events
5. Review network calls (mock)
6. Check responsive design
Time: 15-20 minutes
```

### Scenario 3: Stakeholder Presentation
```
1. Dashboard with metrics
2. Complete order workflow
3. Highlight calculations
4. Show payment methods
5. Discuss scalability
6. Present next steps
Time: 20-30 minutes
```

---

## 🔗 URL Navigation Reference

### Direct URLs

| Route | Access | Purpose |
|-------|--------|---------|
| /dashboard | Auto-load | Owner analytics view |
| /order | "Pesanan Baru" btn | Create new order |
| /influencer | Order form btn | Select influencers |
| /pricing | Influencer btn | Review pricing |
| /payment | Pricing btn | Process payment |
| /order-success | Payment success | Confirmation |
| /orders | "Lihat Semua" link | View history |

### URL Format
```
All routes: http://localhost:3000#/route-name
OR
File-based: file:///path/to/order-system/index.html#/route-name
```

---

## 📋 Workflow Completion Checklist

### For Demo Success

#### Setup Phase
- [ ] Open index.html in browser
- [ ] Wait for app to load
- [ ] Check Dashboard loads

#### Dashboard Phase
- [ ] View all KPI cards
- [ ] Check revenue chart
- [ ] See top influencers
- [ ] View recent orders

#### Order Creation Phase
- [ ] Select content types
- [ ] Select platforms
- [ ] Enter description
- [ ] Set budget
- [ ] Set timeline
- [ ] Verify auto-save

#### Influencer Selection Phase
- [ ] Select multiple influencers
- [ ] Check budget tracking
- [ ] Add services
- [ ] Verify total calculation

#### Pricing Phase
- [ ] Verify order recap
- [ ] Check cost breakdown
- [ ] See fee calculation
- [ ] Confirm total

#### Payment Phase
- [ ] Try card payment
- [ ] Show format auto-correction
- [ ] Process payment
- [ ] See 2-sec simulation

#### Success Phase
- [ ] View confirmation
- [ ] See transaction ID
- [ ] Review next steps
- [ ] Create another order or return to dashboard

---

## 🎓 Feature Spotlight Points

### When Presenting

**State Management**
- "State is centralized - all modules access same data"
- "Changes automatically notify subscribers"
- "No prop drilling needed"

**Event System**
- "Modules communicate via events"
- "No direct dependencies between modules"
- "Easy to add new features"

**Validation**
- "Real-time form validation"
- "Clear error messages"
- "Input formatting automatic"

**Calculations**
- "Budget tracking real-time"
- "Fee calculations automatic"
- "Total updates instantly"

**Design**
- "Responsive on all devices"
- "Smooth animations"
- "Professional UI"
- "Dark theme optimized"

---

## 🚀 Pro Tips for Demo

1. **Pre-Load Dashboard**
   - Have dashboard open before presenting
   - Gives instant impression

2. **Use Mouse Smoothly**
   - Click, don't drag
   - Click buttons deliberately
   - Let animations complete

3. **Narrate Actions**
   - Explain what you're doing
   - Highlight key features
   - Point out calculations

4. **Use Browser DevTools**
   - Show state changes
   - Demonstrate event firing
   - Prove data persistence

5. **Have Backup Data**
   - Multiple demo orders
   - Different scenarios
   - Edge cases ready

6. **Know Error Handling**
   - Show validation errors
   - Demonstrate recovery
   - Explain error messages

---

## 📱 Responsive Design Testing

### Mobile (< 640px)
```
- Single column layout
- Full-width cards
- Bottom-aligned buttons
- Stacked forms
- Touch-friendly buttons
```

### Tablet (640-1024px)
```
- Two-column layout
- Medium-width cards
- Side-aligned buttons
- Grid forms
- Larger touch areas
```

### Desktop (> 1024px)
```
- Multi-column layout
- Compact cards
- Optimized buttons
- Full-featured UI
- Mouse-optimized
```

---

**Ready to demo!** 🎉

Open `index.html` in your browser and start exploring. Follow the guided workflow or use DevTools to dive deeper into the architecture.

Happy presenting! 🚀
