# MAISON — Dress E-Commerce Application

A full-stack, production-ready fashion e-commerce platform built with React, Node.js, MongoDB, and Stripe.

---

## 🗂 Folder Structure

```
dress-shop/
├── backend/
│   ├── config/
│   │   └── db.js                  # MongoDB connection
│   ├── controllers/
│   │   ├── authController.js      # Register, login, profile
│   │   ├── orderController.js     # CRUD orders
│   │   ├── paymentController.js   # Stripe payment intent
│   │   └── productController.js   # CRUD products
│   ├── middleware/
│   │   └── auth.js                # JWT protect + admin guard
│   ├── models/
│   │   ├── Order.js
│   │   ├── Product.js
│   │   └── User.js
│   ├── routes/
│   │   ├── admin.js
│   │   ├── auth.js
│   │   ├── orders.js
│   │   ├── payments.js
│   │   └── products.js
│   ├── utils/
│   │   └── seed.js                # DB seeder (15 products + admin)
│   ├── .env                       # ← Edit this
│   ├── package.json
│   └── server.js
│
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   └── common/
│   │   │       ├── CartDrawer.js
│   │   │       ├── Footer.js
│   │   │       ├── LoadingSpinner.js
│   │   │       ├── Navbar.js
│   │   │       └── ProductCard.js
│   │   ├── context/
│   │   │   ├── AuthContext.js
│   │   │   └── CartContext.js
│   │   ├── pages/
│   │   │   ├── admin/
│   │   │   │   ├── AdminDashboard.js
│   │   │   │   ├── AdminLayout.js
│   │   │   │   ├── AdminOrders.js
│   │   │   │   ├── AdminProductForm.js
│   │   │   │   └── AdminProducts.js
│   │   │   └── user/
│   │   │       ├── CartPage.js
│   │   │       ├── CheckoutPage.js
│   │   │       ├── HomePage.js
│   │   │       ├── LoginPage.js
│   │   │       ├── OrderConfirmationPage.js
│   │   │       ├── OrdersPage.js
│   │   │       ├── ProductDetailPage.js
│   │   │       ├── ProductsPage.js
│   │   │       ├── ProfilePage.js
│   │   │       └── RegisterPage.js
│   │   ├── services/
│   │   │   └── api.js             # All Axios API calls
│   │   ├── App.js
│   │   ├── index.css              # Tailwind + custom styles
│   │   └── index.js
│   ├── .env                       # ← Edit this
│   ├── package.json
│   └── tailwind.config.js
│
└── README.md
```

---

## ⚡ Quick Start

### Prerequisites
- Node.js 18+
- MongoDB (local) or a free [MongoDB Atlas](https://cloud.mongodb.com) cluster
- A free [Stripe](https://stripe.com) account (test mode)

---

### Step 1 — Configure Environment Variables

**Backend** — edit `backend/.env`:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/dressshop
JWT_SECRET=change_this_to_a_long_random_string
STRIPE_SECRET_KEY=sk_test_YOUR_SECRET_KEY_FROM_STRIPE
CLIENT_URL=http://localhost:3000
NODE_ENV=development
```

**Frontend** — edit `frontend/.env`:
```env
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_STRIPE_PUBLISHABLE_KEY=pk_test_YOUR_PUBLISHABLE_KEY_FROM_STRIPE
```

**Getting Stripe keys:**
1. Sign up at https://stripe.com
2. Go to Dashboard → Developers → API Keys
3. Copy the **Publishable key** (pk_test_...) → frontend .env
4. Copy the **Secret key** (sk_test_...) → backend .env

---

### Step 2 — Install Dependencies

```bash
# Backend
cd backend
npm install

# Frontend
cd ../frontend
npm install --legacy-peer-deps
```

---

### Step 3 — Seed the Database

```bash
cd backend
npm run seed
```

This creates:
- **15 real products** with Unsplash images across Women, Men, Kids categories
- **Admin account**: `admin@dressshop.com` / `admin123`

---

### Step 4 — Run the App

Open **two terminals**:

```bash
# Terminal 1 — Backend API
cd backend
npm run dev
# → Running on http://localhost:5000

# Terminal 2 — Frontend
cd frontend
npm start
# → Running on http://localhost:3000
```

Open http://localhost:3000 in your browser.

---

## 🧪 Test Credentials

| Role  | Email                    | Password  |
|-------|--------------------------|-----------|
| Admin | admin@dressshop.com      | admin123  |
| User  | Register a new account   | —         |

**Stripe Test Card:**
```
Card Number:  4242 4242 4242 4242
Expiry:       Any future date (e.g. 12/28)
CVV:          Any 3 digits (e.g. 123)
ZIP:          Any 5 digits (e.g. 12345)
```

---

## 🛍️ Features

### User Side
- ✅ Homepage with hero carousel and featured products
- ✅ Category pages (Women / Men / Kids)
- ✅ Product listing with live filters (price, size, category, search)
- ✅ Product detail page with image gallery, size/color selector
- ✅ Persistent cart (localStorage) with quantity controls
- ✅ Stripe test checkout with address form
- ✅ Order confirmation with status tracker
- ✅ My Orders page
- ✅ User profile & password update
- ✅ JWT authentication (signup / login / logout)

### Admin Panel (`/admin`)
- ✅ Dashboard with revenue, orders, users stats
- ✅ Product management — add, edit, delete, image URL upload
- ✅ Order management — view all orders, change status
- ✅ Protected admin routes

---

## 🔌 API Endpoints

```
POST   /api/auth/register
POST   /api/auth/login
GET    /api/auth/profile       (protected)
PUT    /api/auth/profile       (protected)

GET    /api/products           ?category= &sort= &minPrice= &maxPrice= &size= &search= &page=
GET    /api/products/featured
GET    /api/products/:id
POST   /api/products           (admin)
PUT    /api/products/:id       (admin)
DELETE /api/products/:id       (admin)

POST   /api/orders             (protected)
GET    /api/orders/myorders    (protected)
GET    /api/orders/:id         (protected)
PUT    /api/orders/:id/pay     (protected)
PUT    /api/orders/:id/status  (admin)

POST   /api/payments/create-payment-intent  (protected)

GET    /api/admin/stats        (admin)
GET    /api/admin/orders       (admin)
GET    /api/admin/users        (admin)
```

---

## 🌐 Production Deployment

### Backend (e.g. Railway / Render)
1. Push backend folder to GitHub
2. Set env variables in the host dashboard
3. Start command: `node server.js`

### Frontend (e.g. Vercel / Netlify)
1. Push frontend folder to GitHub
2. Set `REACT_APP_API_URL` to your deployed backend URL
3. Set `REACT_APP_STRIPE_PUBLISHABLE_KEY`
4. Build command: `npm run build`
5. Output directory: `build`

---

## 🏗 Tech Stack

| Layer      | Technology                          |
|------------|-------------------------------------|
| Frontend   | React 18, Tailwind CSS 3, React Router v6 |
| State      | React Context API (Auth + Cart)     |
| HTTP       | Axios                               |
| Payments   | Stripe (React Stripe.js)            |
| Backend    | Node.js, Express.js                 |
| Database   | MongoDB + Mongoose                  |
| Auth       | JWT (jsonwebtoken + bcryptjs)       |
| Toasts     | react-hot-toast                     |
| Icons      | lucide-react                        |
