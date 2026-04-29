# 👗 STYLO — Premium Clothing E-Commerce Website

A fully-featured, visually stunning clothing e-commerce website built with **HTML, CSS & JavaScript**.

---

## 🚀 Project Structure

```
E-Commerce Web/
├── index.html          → Homepage (Hero, Products, Categories)
├── product.html        → Product Detail Page
├── cart.html           → Shopping Cart
├── checkout.html       → Multi-Step Checkout (Razorpay)
├── login.html          → Login / Register
├── .env                → API Keys (DO NOT commit to Git)
├── .gitignore          → Protects .env from Git
├── css/
│   └── style.css       → Full design system
└── js/
    ├── config.js       → Frontend config (Key ID only)
    ├── products-data.js→ 12 clothing products + helpers
    └── app.js          → Cart, Auth, Particles, Toast
```

---

## 🔐 Razorpay Setup

| Key | Value | Where Used |
|-----|-------|-----------|
| Key ID | `rzp_test_SjM0wZi2Kvfw3p` | `js/config.js` ✅ Frontend safe |
| Key Secret | `OaivablNeRNurZogFRBcOCHe` | `.env` only ⚠️ Backend only |

### Test Card Details
| Field | Value |
|-------|-------|
| Card Number | `4111 1111 1111 1111` |
| Expiry | Any future date |
| CVV | `123` |
| OTP | `1234` |

> ⚠️ **Never expose Key Secret in frontend JS!**

---

## 🎨 Pages

| Page | File | Features |
|------|------|---------|
| Home | `index.html` | Hero, Categories, Products Grid, Testimonials, Newsletter |
| Product | `product.html` | Gallery, Size/Color picker, Reviews, Related items |
| Cart | `cart.html` | Qty control, Promo codes, Order summary |
| Checkout | `checkout.html` | 3-step wizard, Razorpay popup, COD, UPI |
| Auth | `login.html` | Login + Register, Password strength, Social auth UI |

---

## ✨ Visual Features

- 🫧 Floating particle bubbles (canvas animation)
- 🌈 Glassmorphism cards with glow on hover
- 🔮 Animated hero orbs background
- 📢 Scrolling marquee banner
- 🎞️ Scroll-reveal animations
- 🎯 Smooth hover effects on all cards
- 🔔 Toast notifications
- 🔍 Live search overlay
- 📱 Fully responsive (mobile-first)

---

## 🔑 Demo Login
- **Email:** `demo@stylo.com`
- **Password:** `demo123`

---

## 🚢 To Go Live

1. Replace `rzp_test_SjM0wZi2Kvfw3p` → your **live key ID** in `js/config.js`
2. Update `.env` with live credentials
3. Host on **Firebase Hosting / Netlify / Vercel**
4. Add a backend (Node.js/Supabase) for order storage

---

© 2025 STYLO Fashion. All rights reserved.
