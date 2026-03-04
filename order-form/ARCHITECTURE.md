# YOUGENCY - System Architecture Documentation

## 🏗️ Complete Architecture Overview

### High-Level System Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                          YOUGENCY PLATFORM                       │
└─────────────────────────────────────────────────────────────────┘

┌──────────────────────────────┐        ┌──────────────────────────┐
│    FRONTEND (Browser)        │        │  BACKEND (Node.js)       │
├──────────────────────────────┤        ├──────────────────────────┤
│                              │◄─────►│                          │
│  ┌────────────────────────┐  │ HTTP  │ ┌────────────────────────┐
│  │   User Interface       │  │ REST  │ │  Express Server        │
│  │  (Vanilla JS + CSS)    │  │       │ │                        │
│  │                        │  │       │ │ • /api/orders          │
│  │ • Responsive Design    │  │       │ │ • /api/influencers     │
│  │ • State Management     │  │       │ │ • /api/payments        │
│  │ • Event System         │  │       │ │ • /api/analytics       │
│  │ • Routing              │  │       │ │ • /api/auth            │
│  └────────────────────────┘  │       │ └────────────────────────┘
│                              │       │
│  ┌────────────────────────┐  │       │ ┌────────────────────────┐
│  │   Service Layer        │  │       │ │ Business Logic         │
│  │                        │  │       │ │                        │
│  │ • API Service          │  │       │ │ • Controllers          │
│  │ • Storage Service      │  │       │ │ • Services             │
│  │ • Validation Service   │  │       │ │ • Middleware           │
│  └────────────────────────┘  │       │ └────────────────────────┘
│                              │       │
│  ┌────────────────────────┐  │       │ ┌────────────────────────┐
│  │   Feature Modules      │  │       │ │ Database (MongoDB)     │
│  │                        │  │       │ │                        │
│  │ • Order Form           │  │       │ │ • Collections:         │
│  │ • Influencer Selector  │  │       │ │   - Orders             │
│  │ • Pricing Cart         │  │       │ │   - Users              │
│  │ • Payment              │  │       │ │   - Influencers        │
│  │ • Analytics Dashboard  │  │       │ │   - Payments           │
│  │ • Orders History       │  │       │ │   - Analytics          │
│  └────────────────────────┘  │       │ └────────────────────────┘
│                              │       │
│  ┌────────────────────────┐  │       │ ┌────────────────────────┐
│  │   Core System          │  │       │ │ External Services      │
│  │                        │  │       │ │                        │
│  │ • StateManager         │  │       │ │ • Payment Gateway      │
│  │ • EventBus             │  │       │ │ • Email Service        │
│  │ • Router               │  │       │ │ • SMS Service          │
│  └────────────────────────┘  │       │ └────────────────────────┘
└──────────────────────────────┘       └──────────────────────────┘

    ┌──────────────────────────────┐
    │   Browser Storage            │
    ├──────────────────────────────┤
    │ • localStorage               │
    │   - Order drafts             │
    │   - User preferences         │
    │   - Cache data               │
    │ • sessionStorage             │
    │   - Temporary data           │
    │   - Form state               │
    └──────────────────────────────┘
```

---

## 🔄 Data Flow Architecture

### Complete Order Lifecycle

```
1. ORDER CREATION
   User → OrderFormModule → Validation → StateStore
   ↓
   AutoSave to localStorage
   ↓
   Event: ORDER_CREATED emitted

2. INFLUENCER SELECTION
   StateStore.order + InfluencerSelectorModule
   ↓
   Real-time budget calculation
   ↓
   Add-ons selection
   ↓
   Event: INFLUENCER_SELECTED emitted

3. PRICING REVIEW
   StateStore (order + cart) → PricingCartModule
   ↓
   Calculate:
   - Subtotal (influencers + add-ons)
   - Platform fee (10%)
   - Total amount
   ↓
   Event: PRICING_CONFIRMED emitted

4. PAYMENT PROCESSING
   StateStore (total amount) → PaymentModule
   ↓
   Select method (card/bank/ewallet)
   ↓
   Validation → Simulation (2sec)
   ↓
   Transaction ID generated
   ↓
   StateStore updated with payment info
   ↓
   Event: PAYMENT_SUCCESS emitted
   ↓
   Redirect to /order-success

5. ORDER COMPLETION
   Success page displays
   ↓
   Save full order to:
   - localStorage (draft removal)
   - StateStore orders array
   ↓
   Future: Send to Backend API
   ↓
   Email confirmation sent (future)
```

---

## 🎯 Module Dependency Graph

```
index.html (Entry Point)
    ↓
┌───────────────────────────────────────────────────────────────────┐
│                    Core Infrastructure                             │
├───────────────────────────────────────────────────────────────────┤
│ state-manager.js  ← event-bus.js ← router.js                      │
└─────────────┬──────────────────────┬──────────────────────────────┘
              │                      │
              ↓                      ↓
    ┌─────────────────────┐  ┌──────────────────────┐
    │   Service Layer     │  │  Feature Modules     │
    ├─────────────────────┤  ├──────────────────────┤
    │ api-service.js      │  │ order-form.js        │
    │ storage-service.js  │  │ influencer-sel.js    │
    │ validation-service.js│ │ pricing-cart.js      │
    └─────────────────────┘  │ payment.js           │
              ↑               │ order-success.js     │
              │               │ orders-history.js    │
              │               │ analytics-dash.js    │
              └───────────────┴──────────────────────┘
                              ↓
                        ┌──────────────┐
                        │   app.js     │
                        │ Orchestrator │
                        └──────────────┘
```

---

## 🔐 Security Architecture

### Authentication Flow

```
┌─────────────┐
│   Login     │
└──────┬──────┘
       ↓
┌──────────────────────────┐
│  Validate Credentials    │
│  (Backend)               │
└──────┬───────────────────┘
       ↓
   ✅ Success?
       │
       ├─YES──→ Generate JWT Token
       │              ↓
       │        Store in localStorage
       │              ↓
       │        Set Authorization header
       │              ↓
       │        Redirect to /dashboard
       │
       └─NO───→ Show error message
```

### Protected Routes

```javascript
Protected Routes (/order, /payment, /analytics):
    ↓
Check for token in localStorage
    ↓
If missing → Redirect to /login
    ↓
If present → Send in Authorization header
    ↓
Backend validates JWT
    ↓
If valid → Allow access
If invalid → Refresh token or logout
```

---

## 💾 State Management Architecture

### StateStore Structure

```
StateStore
├── currentUser
│   ├── id
│   ├── name
│   ├── email
│   ├── isAdmin
│   └── token
│
├── order (Current order being created)
│   ├── contentTypes: []
│   ├── platforms: []
│   ├── description: string
│   ├── budget: number
│   ├── startDate: date
│   ├── endDate: date
│   └── totalBudget: number
│
├── cart (Items in current order)
│   ├── influencers: [
│   │   ├── id
│   │   ├── name
│   │   ├── niche
│   │   ├── followers
│   │   ├── engagement
│   │   └── rate
│   ]
│   ├── addOns: [
│   │   ├── id
│   │   ├── name
│   │   └── price
│   ]
│   └── total: number
│
├── payment (Payment info)
│   ├── method: 'card' | 'bank' | 'ewallet'
│   ├── transactionId: string
│   ├── amount: number
│   └── status: 'pending' | 'success' | 'failed'
│
├── orders (Past orders - future)
│   └── [...order objects]
│
└── analytics (Owner dashboard data)
    ├── totalRevenue
    ├── totalOrders
    ├── conversionRate
    └── monthlyData
```

### Observer Pattern Implementation

```javascript
// Subscription
StateStore.subscribe('order', (newOrder) => {
    console.log('Order updated:', newOrder);
    // Trigger re-render or other side effects
});

// Publishing
StateStore.setState('order', { contentTypes: ['reels'] });
// Automatically notifies all subscribers

// Batch updates
StateStore.updateState('cart', (prevCart) => ({
    ...prevCart,
    influencers: [...prevCart.influencers, newInfluencer]
}));
```

---

## 🚀 Event System Architecture

### Event Namespace Convention

```
Events.NAMESPACE_ACTION

Examples:
├── ORDER_CREATED
├── ORDER_UPDATED
├── ORDER_CANCELLED
├── INFLUENCER_SELECTED
├── INFLUENCER_REMOVED
├── CART_UPDATED
├── PAYMENT_INITIATED
├── PAYMENT_SUCCESS
├── PAYMENT_FAILED
├── NAVIGATION_NEXT
├── NAVIGATION_PREV
├── MODAL_OPEN
├── MODAL_CLOSE
├── MODAL_CONFIRMED
├── ERROR_VALIDATION
├── ERROR_API
└── ERROR_PAYMENT
```

### Event Flow

```
Module A emits event
    ↓
EventBusInstance broadcasts
    ↓
All subscribed modules receive
    ↓
├─ Module B: handles & updates state
├─ Module C: logs event
├─ Module D: triggers side effect
└─ Module E: ignores (not subscribed)
```

---

## 🛣️ Routing Architecture

### Route Tree

```
/ (default)
    └─ redirect to /dashboard

/dashboard
    └─ AnalyticsDashboardModule
       (Owner view: revenue, orders, analytics)

/order
    └─ OrderFormModule (Step 1)
       (Create new order)
       └─ Next: /influencer

/influencer
    └─ InfluencerSelectorModule (Step 2)
       (Select influencers & add-ons)
       └─ Next: /pricing

/pricing
    └─ PricingCartModule (Step 3)
       (Review & confirm pricing)
       └─ Next: /payment

/payment
    └─ PaymentModule (Step 4)
       (Process payment)
       └─ Next: /order-success

/order-success
    └─ OrderSuccessPage (Step 5)
       (Confirmation & next steps)
       └─ Actions: /dashboard or /order

/orders
    └─ OrdersHistoryModule
       (View past orders)
```

### Router Implementation

```javascript
// Register route
AppRouter.register('/order', (route) => {
    OrderFormModule.render(route);
});

// Navigate
AppRouter.navigate('/order');
// → URL changes to #/order
// → Route handler called
// → Module renders

// Browser back
AppRouter.goBack();
// → Uses history.back()
// → Popstate event triggered
// → Route updated
```

---

## 🌊 API Service Architecture

### Endpoint Organization

```
APIService
├── AUTH
│   ├── login(email, password)
│   ├── register(userData)
│   ├── logout()
│   └── refreshToken()
│
├── ORDERS
│   ├── createOrder(orderData)
│   ├── getOrders()
│   ├── getOrderById(id)
│   ├── updateOrder(id, updates)
│   └── deleteOrder(id)
│
├── INFLUENCER
│   ├── getInfluencers(filters?)
│   ├── getInfluencerById(id)
│   ├── getInfluencerRates()
│   └── checkInfluencerAvailability(id)
│
├── PRICING
│   ├── calculatePrice(items)
│   ├── getContentTypes()
│   └── getPlatforms()
│
├── PAYMENT
│   ├── initiatePayment(paymentData)
│   ├── confirmPayment(transactionId)
│   └── getPaymentMethods()
│
└── ANALYTICS
    ├── getAnalytics()
    ├── getSalesData(dateRange)
    └── getConversionMetrics()
```

### Request/Response Pattern

```
Frontend (Module)
    ↓
ValidationService.validate(data)
    ├─ Fails → Show error
    └─ Passes ↓
APIService.makeRequest()
    ↓
HTTP Request (fetch)
    ↓
Backend validation
    ├─ Fails → 400 Bad Request
    └─ Passes ↓
Database operation
    ├─ Fails → 500 Server Error
    └─ Success ↓
HTTP Response (200 OK)
    ↓
Frontend handles response
    ├─ Update StateStore
    ├─ Emit EventBusInstance event
    ├─ Show success message
    └─ Re-render UI
```

---

## 📊 Storage Architecture

### Multi-Tier Strategy

```
┌─────────────────────────────────────────────────────────┐
│          IN-MEMORY CACHE (Fastest)                      │
│  └─ Expires after TTL                                   │
│  └─ Used for: Recent API responses                      │
└────────────────────┬────────────────────────────────────┘
                     ↑
┌─────────────────────────────────────────────────────────┐
│        SESSION STORAGE (Temporary)                      │
│  └─ Expires when tab closes                             │
│  └─ Used for: Form state, temp data                     │
└────────────────────┬────────────────────────────────────┘
                     ↑
┌─────────────────────────────────────────────────────────┐
│       LOCAL STORAGE (Persistent)                        │
│  └─ Survives browser restart                            │
│  └─ Used for: Drafts, preferences, user settings        │
│  └─ Approx 5-10MB limit per origin                      │
└──────────────────────────────────────────────────────────┘

Data Never Stored Locally:
❌ Passwords
❌ Payment card details
❌ API tokens (in production)
```

### Storage Keys Convention

```
localStorage keys:
├── order_draft_{timestamp}     // Auto-saved drafts
├── user_preferences            // UI preferences
├── saved_searches              // Previous searches
├── recent_influencers          // Recently viewed
└── cart_{sessionId}            // Current cart

sessionStorage keys:
├── form_state_{formId}         // Temporary form data
├── modal_data                  // Modal content
└── temp_calculations           // Temporary values

Cache (Memory):
├── api_response_{endpoint}     // API responses
└── calculated_values           // Expensive calculations
```

---

## 🧪 Testing Architecture

### Unit Testing Structure

```
tests/
├── unit/
│   ├── state-manager.test.js
│   ├── event-bus.test.js
│   ├── router.test.js
│   ├── validation-service.test.js
│   └── storage-service.test.js
│
├── integration/
│   ├── order-flow.test.js
│   ├── payment-flow.test.js
│   └── full-workflow.test.js
│
└── e2e/
    ├── user-journey.test.js
    └── responsive-design.test.js
```

### Test Coverage

```
Core Infrastructure:
├── StateManager: subscribe, setState, updateState ✓
├── EventBus: on, emit, off, once ✓
├── Router: register, navigate, goBack ✓
└── Services: All CRUD operations ✓

Modules:
├── Order form validation ✓
├── Influencer budget calc ✓
├── Pricing calculations ✓
├── Payment processing ✓
└── State persistence ✓

UI:
├── Responsive layouts ✓
├── Form interactions ✓
├── Navigation flow ✓
└── Error handling ✓
```

---

## 🔄 Scalability Path

### Current (MVP)

```
Frontend (SPA)
    ↓
Mock Data + Local State
    ↓
Single Page Application
```

### Phase 1: Backend Integration

```
Frontend (SPA)
    ↓
Backend (1 server)
    ↓
Database (MongoDB)
```

### Phase 2: Microservices Ready

```
Frontend (Module Federation possible)
    ↓
API Gateway
    ├─ Order Service
    ├─ Influencer Service
    ├─ Payment Service
    └─ Analytics Service
    ↓
Databases (per service)
```

### Phase 3: Full Scale

```
React/Vue (SPAs)
    ↓
API Gateway + Load Balancer
    ├─ Order Microservice (Node + PostgreSQL)
    ├─ Influencer Service (Python + MongoDB)
    ├─ Payment Service (Go + PostgreSQL)
    └─ Analytics Service (Node + ClickHouse)
    ↓
Message Queue (RabbitMQ/Kafka)
    ↓
Cache Layer (Redis)
    ↓
CDN + Cloud Storage
```

---

## 🚀 Deployment Architecture

### Frontend Deployment

```
GitHub → CI/CD Pipeline → Build
    ↓
Minify & Optimize
    ↓
Deploy to:
├─ Vercel (recommended)
├─ Netlify
└─ GitHub Pages
```

### Backend Deployment

```
GitHub → CI/CD Pipeline → Test
    ↓
Build Docker image
    ↓
Push to registry
    ↓
Deploy to:
├─ Railway
├─ Render
├─ AWS ECS
└─ DigitalOcean App Platform
```

### Database Deployment

```
MongoDB Atlas (Cloud)
├─ 0.5GB free tier (dev)
├─ 10GB for production
└─ Automatic backups
```

---

## 📈 Performance Architecture

### Optimization Strategies

```
Frontend:
├─ Code splitting (per module)
├─ Lazy loading (modules load on route)
├─ Debouncing (input events)
├─ Caching (API responses)
└─ Minification (CSS, JS)

Backend:
├─ Database indexing
├─ Query optimization
├─ Caching (Redis)
├─ Rate limiting
└─ Compression (gzip)

Network:
├─ CDN for static assets
├─ HTTP/2 multiplexing
├─ Compression
└─ Keep-alive connections
```

---

## 🎓 Learning Path

### For Developers

1. **Understand Core:**
   - StateManager (Observer pattern)
   - EventBus (Pub/Sub pattern)
   - Router (Client-side routing)

2. **Learn Modules:**
   - Read each module's IIFE structure
   - Understand private vs public methods
   - See how modules interact

3. **Study Services:**
   - API abstraction layer
   - Multi-tier storage
   - Validation patterns

4. **Practice:**
   - Add new module
   - Create new API endpoint
   - Implement new validation rule

5. **Scale:**
   - Connect real backend
   - Implement authentication
   - Add database

---

## 📚 Architecture Principles

### SOLID Principles Applied

```
Single Responsibility:
└─ Each module has one reason to change

Open/Closed:
└─ Open for extension (add modules)
└─ Closed for modification (don't break existing)

Liskov Substitution:
└─ All modules follow same interface pattern

Interface Segregation:
└─ Modules expose minimal needed API

Dependency Inversion:
└─ Depend on abstractions (EventBus, StateStore)
```

### Design Patterns Used

```
Module Pattern          → Encapsulation
IIFE                   → Private scope
Observer Pattern       → State management
Pub/Sub Pattern        → Event system
Adapter Pattern        → API service
Service Locator        → Global services
```

---

**Architecture Version:** 1.0.0
**Last Updated:** August 2024
**Status:** Production-Ready
