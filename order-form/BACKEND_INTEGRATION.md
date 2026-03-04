# Backend Integration Guide - YOUGENCY

## 📋 Overview

Panduan lengkap untuk mengintegrasikan backend Node.js/Express dengan frontend order system.

---

## 🏗️ Recommended Backend Stack

```
Node.js + Express + MongoDB + JWT
```

---

## 📦 Backend Setup

### 1. Create Backend Project Structure

```bash
mkdir yougency-backend
cd yougency-backend
npm init -y
```

### 2. Install Dependencies

```bash
npm install express cors dotenv mongoose bcryptjs jsonwebtoken
npm install --save-dev nodemon
```

### 3. Create `.env` File

```
PORT=5000
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/yougency
JWT_SECRET=your_jwt_secret_key_here
NODE_ENV=development
FRONTEND_URL=http://localhost:3000
```

---

## 📁 Backend Directory Structure

```
backend/
├── config/
│   └── database.js          # MongoDB connection
├── middleware/
│   ├── auth.js              # JWT authentication
│   └── errorHandler.js      # Error handling
├── models/
│   ├── User.js
│   ├── Order.js
│   ├── Influencer.js
│   └── Payment.js
├── routes/
│   ├── auth.js
│   ├── orders.js
│   ├── influencers.js
│   ├── pricing.js
│   ├── payments.js
│   └── analytics.js
├── controllers/
│   ├── authController.js
│   ├── orderController.js
│   ├── influencerController.js
│   ├── paymentController.js
│   └── analyticsController.js
├── services/
│   ├── paymentService.js    # Payment gateway integration
│   ├── emailService.js      # Send confirmations
│   └── analyticsService.js
├── utils/
│   ├── validators.js
│   └── constants.js
├── app.js                   # Express setup
├── server.js                # Server startup
├── .env                     # Environment variables
└── .gitignore
```

---

## 🔧 Core Backend Files

### 1. `server.js` - Entry Point

```javascript
require('dotenv').config();
const app = require('./app');

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`✅ Server running on port ${PORT}`);
});
```

### 2. `app.js` - Express Setup

```javascript
const express = require('express');
const cors = require('cors');
require('./config/database');

const app = express();

// Middleware
app.use(cors({
    origin: process.env.FRONTEND_URL,
    credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/orders', require('./routes/orders'));
app.use('/api/influencers', require('./routes/influencers'));
app.use('/api/pricing', require('./routes/pricing'));
app.use('/api/payments', require('./routes/payments'));
app.use('/api/analytics', require('./routes/analytics'));

// Error handling
app.use(require('./middleware/errorHandler'));

module.exports = app;
```

### 3. `config/database.js` - MongoDB Connection

```javascript
const mongoose = require('mongoose');

mongoose.connect(process.env.MONGODB_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true
})
.then(() => console.log('✅ MongoDB connected'))
.catch(err => console.error('❌ MongoDB connection error:', err));

module.exports = mongoose;
```

---

## 📊 Database Models

### Order Model

```javascript
const orderSchema = new mongoose.Schema({
    orderId: { type: String, unique: true },
    clientId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    clientName: String,
    clientEmail: String,
    
    // Order Details
    contentTypes: [String],          // ['reels', 'tiktok']
    platforms: [String],             // ['instagram', 'tiktok']
    description: String,
    budget: Number,
    
    // Timeline
    startDate: Date,
    endDate: Date,
    
    // Influencers & Add-ons
    influencers: [{
        influencerId: mongoose.Schema.Types.ObjectId,
        name: String,
        rate: Number
    }],
    addOns: [{
        name: String,
        price: Number
    }],
    
    // Pricing
    subtotal: Number,                // Sum of influencers + add-ons
    platformFee: Number,             // 10% of subtotal
    totalAmount: Number,
    
    // Payment
    paymentMethod: String,           // 'card', 'bank', 'ewallet'
    transactionId: String,
    paymentStatus: {
        type: String,
        enum: ['pending', 'success', 'failed'],
        default: 'pending'
    },
    
    // Status
    status: {
        type: String,
        enum: ['pending', 'in_progress', 'completed', 'cancelled'],
        default: 'pending'
    },
    
    createdAt: { type: Date, default: Date.now },
    updatedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Order', orderSchema);
```

### Influencer Model

```javascript
const influencerSchema = new mongoose.Schema({
    name: String,
    niche: String,
    followers: String,              // '1.5M'
    engagement: String,             // '8.5%'
    rate: Number,                   // Per content
    availability: Boolean,
    bio: String,
    avatar: String,
    socialLinks: {
        instagram: String,
        tiktok: String,
        youtube: String
    },
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Influencer', influencerSchema);
```

### Payment Model

```javascript
const paymentSchema = new mongoose.Schema({
    orderId: mongoose.Schema.Types.ObjectId,
    transactionId: String,
    
    // Payment Details
    method: String,                 // 'card', 'bank', 'ewallet'
    amount: Number,
    currency: { type: String, default: 'IDR' },
    
    // Cardholder/Billing Info
    fullName: String,
    email: String,
    phone: String,
    
    // Card Details (if card payment)
    cardNumber: String,             // Encrypted
    cardExpiry: String,
    cardCVV: String,               // Never store
    
    // Bank Transfer Details (if bank)
    bankName: String,
    bankAccountNumber: String,
    
    // Status
    status: {
        type: String,
        enum: ['pending', 'success', 'failed', 'refunded'],
        default: 'pending'
    },
    
    errorMessage: String,
    
    createdAt: { type: Date, default: Date.now },
    updatedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Payment', paymentSchema);
```

---

## 🔐 Authentication Middleware

```javascript
// middleware/auth.js
const jwt = require('jsonwebtoken');

const auth = (req, res, next) => {
    try {
        const token = req.header('Authorization')?.replace('Bearer ', '');
        
        if (!token) {
            return res.status(401).json({ message: 'No token' });
        }
        
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.userId = decoded.id;
        next();
    } catch (error) {
        res.status(401).json({ message: 'Invalid token' });
    }
};

module.exports = auth;
```

---

## 📡 API Endpoints

### Order Endpoints

```javascript
// routes/orders.js
const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Order = require('../models/Order');

// POST /api/orders - Create new order
router.post('/', auth, async (req, res) => {
    try {
        const {
            contentTypes,
            platforms,
            description,
            budget,
            influencers,
            addOns
        } = req.body;
        
        // Validate
        if (!contentTypes || !platforms || !budget) {
            return res.status(400).json({ message: 'Missing required fields' });
        }
        
        // Calculate total
        const subtotal = influencers.reduce((sum, inf) => sum + inf.rate, 0)
                       + addOns.reduce((sum, addon) => sum + addon.price, 0);
        const platformFee = subtotal * 0.1;
        const totalAmount = subtotal + platformFee;
        
        // Create order
        const order = new Order({
            orderId: `ORD-${Date.now()}`,
            clientId: req.userId,
            contentTypes,
            platforms,
            description,
            budget,
            influencers,
            addOns,
            subtotal,
            platformFee,
            totalAmount
        });
        
        await order.save();
        
        res.status(201).json({
            success: true,
            orderId: order.orderId,
            totalAmount: order.totalAmount,
            order
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// GET /api/orders - Get all orders
router.get('/', auth, async (req, res) => {
    try {
        const orders = await Order.find({ clientId: req.userId })
            .sort({ createdAt: -1 });
        res.json({ success: true, orders });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// GET /api/orders/:orderId - Get single order
router.get('/:orderId', async (req, res) => {
    try {
        const order = await Order.findOne({ orderId: req.params.orderId });
        if (!order) {
            return res.status(404).json({ message: 'Order not found' });
        }
        res.json({ success: true, order });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;
```

### Payment Endpoint

```javascript
// routes/payments.js
router.post('/', auth, async (req, res) => {
    try {
        const {
            orderId,
            amount,
            method,
            fullName,
            email,
            phone,
            cardNumber,     // Only in demo (use Stripe/Midtrans in production)
            cardExpiry,
            cardCVV
        } = req.body;
        
        // Validate payment details
        if (!amount || !method || !fullName) {
            return res.status(400).json({ message: 'Missing payment info' });
        }
        
        // Process payment with gateway (Stripe, Midtrans, etc)
        const paymentResult = await processPaymentWithGateway({
            amount,
            method,
            cardNumber,
            cardExpiry,
            cardCVV
        });
        
        if (!paymentResult.success) {
            return res.status(400).json({
                success: false,
                message: 'Payment failed'
            });
        }
        
        // Save payment record
        const payment = new Payment({
            orderId,
            transactionId: paymentResult.transactionId,
            method,
            amount,
            fullName,
            email,
            phone,
            status: 'success'
        });
        
        await payment.save();
        
        // Update order status
        await Order.updateOne(
            { orderId },
            { 
                status: 'in_progress',
                transactionId: paymentResult.transactionId,
                paymentStatus: 'success'
            }
        );
        
        res.json({
            success: true,
            transactionId: paymentResult.transactionId,
            message: 'Payment successful'
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});
```

### Analytics Endpoint

```javascript
// routes/analytics.js
router.get('/', auth, async (req, res) => {
    try {
        const orders = await Order.find({ status: 'completed' });
        
        const totalRevenue = orders.reduce((sum, order) => 
            sum + order.totalAmount, 0
        );
        
        const totalOrders = orders.length;
        
        // Calculate conversion rate
        const allOrders = await Order.countDocuments();
        const conversionRate = (totalOrders / allOrders * 100).toFixed(2);
        
        res.json({
            success: true,
            analytics: {
                totalRevenue,
                totalOrders,
                conversionRate,
                monthlyData: await getMonthlyData()
            }
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});
```

---

## 🔄 Frontend-Backend Integration

Update `api-service.js` to use real endpoints:

```javascript
const API = {
    BASE_URL: 'http://localhost:5000/api',
    
    ORDERS: {
        createOrder: async (orderData) => {
            return fetch(`${API.BASE_URL}/orders`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${API.getToken()}`
                },
                body: JSON.stringify(orderData)
            }).then(r => r.json());
        },
        
        getOrders: async () => {
            return fetch(`${API.BASE_URL}/orders`, {
                headers: { 'Authorization': `Bearer ${API.getToken()}` }
            }).then(r => r.json());
        }
    },
    
    PAYMENT: {
        initiatePayment: async (paymentData) => {
            return fetch(`${API.BASE_URL}/payments`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${API.getToken()}`
                },
                body: JSON.stringify(paymentData)
            }).then(r => r.json());
        }
    },
    
    ANALYTICS: {
        getAnalytics: async () => {
            return fetch(`${API.BASE_URL}/analytics`, {
                headers: { 'Authorization': `Bearer ${API.getToken()}` }
            }).then(r => r.json());
        }
    },
    
    getToken: () => localStorage.getItem('token')
};
```

---

## 🚀 Running Backend

```bash
# Development
npm run dev

# Production
npm start
```

---

## 🔗 Payment Gateway Integration

### Midtrans (Recommended for Indonesia)

```bash
npm install midtrans-client
```

```javascript
const midtransClient = require('midtrans-client');

const snap = new midtransClient.Snap({
    isProduction: false,
    serverKey: process.env.MIDTRANS_SERVER_KEY,
    clientKey: process.env.MIDTRANS_CLIENT_KEY
});

// Create transaction
const transaction = await snap.createTransaction({
    transaction_details: {
        order_id: orderId,
        gross_amount: totalAmount
    },
    customer_details: {
        email: customerEmail
    }
});
```

---

## 📝 Environment Variables Template

```
# Server
PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:3000

# Database
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/yougency

# Authentication
JWT_SECRET=your_very_secure_secret_key_2024

# Payment Gateway
MIDTRANS_SERVER_KEY=your_midtrans_server_key
MIDTRANS_CLIENT_KEY=your_midtrans_client_key

# Email Service
SENDGRID_API_KEY=your_sendgrid_api_key
ADMIN_EMAIL=admin@yougency.com

# Other
LOG_LEVEL=debug
```

---

## ✅ Testing Checklist

- [ ] MongoDB connection successful
- [ ] All routes responding with 200
- [ ] JWT authentication working
- [ ] Order creation saving to database
- [ ] Payment processing working
- [ ] Analytics calculations correct
- [ ] Error handling working
- [ ] CORS enabled for frontend
- [ ] Environment variables loaded
- [ ] Database indexes created

---

## 🐛 Common Issues

**Issue:** CORS error
- Solution: Add proper CORS headers in app.js

**Issue:** JWT token not found
- Solution: Ensure frontend sends token in Authorization header

**Issue:** MongoDB connection timeout
- Solution: Check MONGODB_URI and network connectivity

**Issue:** Payment fails silently
- Solution: Check payment gateway credentials in .env

---

## 📚 Additional Resources

- [Express.js Docs](https://expressjs.com/)
- [MongoDB Docs](https://docs.mongodb.com/)
- [JWT.io](https://jwt.io/)
- [Midtrans Docs](https://docs.midtrans.com/)

---

**Last Updated:** August 2024
