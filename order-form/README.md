# YOUGENCY - Content Order Platform
## Semi-Microservices Architecture with Professional Demo Workflow

### 🎯 Project Overview

YOUGENCY adalah platform semi-microservices untuk mengelola pemesanan konten dari influencer. Sistem ini dibangun dengan arsitektur yang scalable, menggunakan single server dan single database di backend, namun dengan pemisahan module yang independent di frontend.

**Workflow Lengkap:**
1. **Dashboard Analytics** - Owner melihat penjualan & performa
2. **Order Form** - Customer membuat pesanan konten
3. **Influencer Selector** - Pilih influencer + add-ons
4. **Pricing Review** - Review harga & konfirmasi
5. **Payment** - Proses pembayaran (3 metode)
6. **Order Success** - Konfirmasi & next steps
7. **Orders History** - Riwayat pesanan

---

## 📁 Project Structure

```
order-system/
├── index.html                 # Entry point aplikasi
├── app.js                     # Main orchestrator
├── styles.css                 # Design system & utilities
│
├── services/                  # Service layer (API abstraction)
│   ├── api-service.js         # HTTP adapter dengan typed endpoints
│   ├── storage-service.js     # Multi-tier storage (localStorage, sessionStorage, cache)
│   └── validation-service.js  # Form validation & sanitization
│
├── modules/                   # Independent feature modules
│   ├── order-form.js          # Step 1: Order creation
│   ├── influencer-selector.js # Step 2: Influencer selection
│   ├── pricing-cart.js        # Step 3: Pricing review
│   ├── payment.js             # Step 4: Payment processing
│   ├── order-success.js       # Step 5: Success confirmation
│   ├── orders-history.js      # Orders history list
│   └── analytics/
│       └── analytics-dashboard.js  # Owner analytics dashboard
│
├── core/                      # Core infrastructure
│   ├── state-manager.js       # Centralized state (Observer pattern)
│   ├── event-bus.js           # Pub/Sub event system
│   └── router.js              # Client-side SPA router
│
└── api/                       # Backend API endpoints (placeholder)
    └── README.md              # Backend setup instructions
```

---

## 🏗️ Architecture Decisions

### Semi-Microservices Pattern
- **Frontend:** Independent, self-contained modules dengan minimal coupling
- **Backend:** Single server, single database (Node.js + Express + MongoDB recommended)
- **Communication:** REST API dengan typed endpoints
- **State Management:** Centralized StateManager dengan Observer pattern

### Technology Stack
- **Frontend:** Vanilla JavaScript (ES6+), Tailwind CSS, Phosphor Icons
- **State:** Custom Observer pattern (no Redux/Zustand)
- **Routing:** Client-side SPA with HTML5 History API
- **Storage:** Multi-tier (localStorage, sessionStorage, in-memory cache)
- **Styling:** Tailwind + custom CSS utilities

---

## 🚀 Getting Started

### 1. Open in Browser
```bash
# Simply open index.html in a modern browser
# Recommended: Chrome, Firefox, Edge (latest versions)
```

### 2. Structure
- All modules follow IIFE pattern for encapsulation
- Global objects: `StateStore`, `EventBusInstance`, `AppRouter`, `API`, `Storage`
- Event-driven communication between modules

### 3. Main Components

#### State Manager (`state-manager.js`)
```javascript
StateStore.subscribe('order', (newOrder) => {
    console.log('Order updated:', newOrder);
});

StateStore.setState('order', { contentTypes: ['reels', 'tiktok'] });
```

#### Event Bus (`event-bus.js`)
```javascript
EventBusInstance.on(Events.ORDER_CREATED, (data) => {
    console.log('Order created:', data);
});

EventBusInstance.emit(Events.ORDER_CREATED, { orderId: 123 });
```

#### Router (`router.js`)
```javascript
AppRouter.register('/order', (route) => {
    OrderFormModule.render(route);
});

AppRouter.navigate('/order');
```

---

## 📊 Key Features

### 1. Dashboard Analytics
- Total revenue metrics
- Order statistics
- Influencer performance
- Revenue trends (8 months)
- Recent orders table
- Real-time KPIs

### 2. Order Form
- Content type selection (7 types)
- Multi-platform selection (6 platforms)
- Budget input with validation
- Timeline selection
- Auto-save draft functionality

### 3. Influencer Selector
- 5 mock influencers with realistic data
- Budget tracking in real-time
- 5 add-on services with pricing
- Cost breakdown
- Multi-select with summary

### 4. Pricing Review
- Order details recap
- Cost breakdown (influencers + add-ons + platform fee)
- Budget comparison
- Edit functionality

### 5. Payment Processing
- 3 payment methods (card, bank transfer, e-wallet)
- Dynamic form based on method
- Real-time input formatting
- Order summary display
- Simulated 2-second processing

### 6. Order Success
- Success confirmation with animation
- Order details display
- Influencer summary
- Next steps timeline
- Support contact information

### 7. Orders History
- List of all orders with filters
- Order status indicators
- Quick details modal
- Detailed information display

---

## 🔄 Data Flow

```
User Action
    ↓
Module Event Listener
    ↓
Validation (ValidationService)
    ↓
State Update (StateStore)
    ↓
Event Emission (EventBusInstance)
    ↓
Other Modules React
    ↓
API Call (if needed)
    ↓
Response → State Update
    ↓
UI Re-render
```

---

## 💾 State Shape

```javascript
{
    currentUser: {
        id: 'user123',
        name: 'John Doe',
        email: 'john@example.com'
    },
    order: {
        contentTypes: ['reels', 'tiktok'],
        platforms: ['instagram', 'tiktok'],
        description: 'Product promotion',
        budget: 5000000,
        startDate: '2024-09-01',
        endDate: '2024-09-30',
        totalBudget: 5000000
    },
    cart: {
        influencers: [
            { id: 'inf1', name: 'Sarah Johnson', rate: 2500000 }
        ],
        addOns: [
            { id: 'addon1', name: 'Script Writing', price: 300000 }
        ],
        total: 2800000
    },
    payment: {
        method: 'card',
        transactionId: 'TRX-1234567890',
        status: 'success'
    },
    orders: [],
    analytics: {}
}
```

---

## 🎨 Design System

### Colors
- **Primary:** `#6D28D9` (Purple)
- **Secondary:** `#fdfbf7` (Off-white)
- **Dark:** `#0f0f0f` (Black)
- **Success:** `#10b981` (Green)
- **Warning:** `#f59e0b` (Orange)
- **Error:** `#ef4444` (Red)

### Typography
- **Font:** Space Grotesk
- **Sizes:** 12px, 14px, 16px, 18px, 20px, 24px, 32px, 48px

### Components
- Cards, Buttons, Forms, Modals, Tables, Badges
- Animations: fadeIn, slideUp, spin
- Responsive grid (1, 2, 3, 4 columns)

---

## 🔐 Security Considerations

1. **Form Validation:**
   - Client-side: All inputs validated before submission
   - Server-side: Additional validation required (backend)

2. **Storage:**
   - Sensitive data (payment info): Never stored in localStorage
   - Draft data: Encrypted if handling sensitive info

3. **API Communication:**
   - HTTPS required in production
   - Token-based authentication (JWT recommended)
   - CORS properly configured

4. **Input Sanitization:**
   - HTML special characters escaped
   - SQL injection prevention on backend
   - XSS protection via Content Security Policy

---

## 📱 Responsive Design

- **Mobile:** Single column layout
- **Tablet:** 2-column grid
- **Desktop:** 3-4 column grid

All components tested on:
- Mobile: iPhone 12, Pixel 5
- Tablet: iPad Air
- Desktop: 1920x1080, 2560x1440

---

## 🔌 API Integration

Currently using mock data. To integrate real backend:

1. **Update `api-service.js`** with actual endpoints
2. **Implement backend** (Node.js + Express recommended)
3. **Database schema:**
   ```javascript
   // Orders
   - id, clientId, influencers[], contentTypes[], 
   - platforms[], budget, status, createdAt, updatedAt
   
   // Influencers
   - id, name, niche, followers, engagement, rate, availability
   
   // Payments
   - id, orderId, method, amount, transactionId, status
   
   // Analytics
   - id, month, revenue, ordersCount, conversionRate
   ```

---

## 🧪 Testing Workflow

**Test Order Creation:**
1. Go to `/order`
2. Select content types & platforms
3. Enter budget: 5,000,000
4. Set timeline
5. Auto-saves draft ✓

**Test Influencer Selection:**
1. Navigate to `/influencer`
2. Select multiple influencers
3. Add optional add-ons
4. Budget tracking updates ✓

**Test Payment:**
1. Select payment method (card/bank/e-wallet)
2. Fill payment form
3. Submit (2-second simulation)
4. Navigate to success page ✓

**Test Analytics:**
1. Navigate to `/dashboard`
2. View KPI cards
3. Check revenue chart
4. Review recent orders ✓

---

## 🚀 Deployment

### Production Checklist
- [ ] Backend API implemented
- [ ] Database configured
- [ ] Environment variables set
- [ ] HTTPS enabled
- [ ] CORS configured
- [ ] Error logging setup
- [ ] Analytics tracking added
- [ ] Performance optimized
- [ ] Security headers configured
- [ ] Tested on production environment

### Deployment Steps
```bash
# 1. Build backend
npm run build

# 2. Deploy to hosting (Vercel, Railway, etc)
# 3. Configure environment variables
# 4. Run database migrations
# 5. Test all workflows
```

---

## 📝 Module Documentation

### OrderFormModule
- Creates new order with content type, platforms, budget
- Auto-saves draft
- Validates all inputs
- Emits `ORDER_CREATED` event

### InfluencerSelectorModule
- Displays 5 mock influencers
- Allows multi-select
- Tracks budget in real-time
- Supports add-on services
- Emits `INFLUENCER_SELECTED` event

### PricingCartModule
- Reviews order details
- Shows cost breakdown
- Calculates platform fee
- Enables editing previous steps

### PaymentModule
- 3 payment methods
- Real-time input formatting
- Form validation
- Simulates payment processing
- Emits `PAYMENT_SUCCESS` event

### AnalyticsDashboardModule
- Owner-only dashboard
- Shows revenue metrics
- Displays charts & trends
- Lists recent orders
- Top influencers ranking

---

## 🐛 Troubleshooting

**Issue: Module not loading?**
- Check script order in index.html
- Verify file paths are correct
- Check browser console for errors

**Issue: State not updating?**
- Ensure using `StateStore.setState()` not direct mutation
- Check subscription paths match
- Verify event emissions

**Issue: Navigation not working?**
- Verify routes registered in app.js
- Check router initialization
- Verify module render functions exist

**Issue: Styling looks off?**
- Clear browser cache
- Verify styles.css loaded
- Check Tailwind CDN connection

---

## 📞 Support

For questions or issues:
- 📧 support@yougency.com
- 📱 +62-800-YOUGENCY
- 🐛 GitHub Issues (when open-sourced)

---

## 📄 License

This project is confidential for demo purposes.

---

## 👨‍💻 Developer Notes

**Architecture Highlights:**
1. **Zero dependencies** (except Tailwind & Phosphor icons)
2. **Modular design** - easy to add/remove features
3. **Event-driven** - loose coupling between modules
4. **Scalable** - ready for backend integration
5. **Performance** - no unnecessary re-renders
6. **Maintainable** - clear structure & conventions

**Code Patterns:**
- IIFE for module encapsulation
- Observer pattern for state
- Pub/Sub for events
- Router with pattern matching
- Multi-tier storage strategy

**Future Enhancements:**
- Real payment gateway integration
- Influencer profile ratings/reviews
- Multi-language support (i18n)
- Dark/light theme toggle
- Real-time notifications
- Admin panel
- Reporting & export
- API documentation (OpenAPI/Swagger)

---

**Last Updated:** August 2024
**Version:** 1.0.0 (Demo)
