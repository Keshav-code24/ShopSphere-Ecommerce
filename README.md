# ShopSphere — Full-stack E-Commerce

React + Vite frontend, Express + MongoDB backend, JWT authentication, product catalogue, server-side cart, order history, admin management and Razorpay Checkout test-mode integration.

## Requirements
Node.js 18+ (Node 20 LTS recommended), MongoDB Atlas/local MongoDB, Razorpay test account.

## Setup
1. Copy `backend/.env.example` to `backend/.env` and fill in MongoDB URI, JWT secret and Razorpay TEST keys.
2. Copy `frontend/.env.example` to `frontend/.env`.
3. From this project root run:
   ```bash
   npm install
   npm run dev
   ```
4. Frontend: http://localhost:5173 ; API health: http://localhost:5000/api/health
5. In a second terminal run `npm run seed -w backend` to insert sample products.

## Admin account
Register normally in the website. In MongoDB Atlas Data Explorer, open database `shopsphere`, collection `users`, find your account and set `role` to `admin`. Log out and log back in. No public admin registration endpoint is provided.

## Razorpay test mode
Use Razorpay Dashboard **Test Mode** keys in `backend/.env`. The backend creates Razorpay orders and verifies the payment signature before marking an order paid. Never put the secret key in frontend env or commit `.env`. This is a portfolio/local-development implementation; configure Razorpay webhooks and payment reconciliation before production/live payments.

## API
- `POST /api/auth/register`, `POST /api/auth/login`, `GET /api/auth/me`
- `GET /api/products`, `GET /api/products/:id`
- Admin: `POST/PATCH/DELETE /api/products`
- Customer: `GET/POST /api/cart`, `PATCH/DELETE /api/cart/:productId`
- Customer: `POST /api/payments/create-order`, `POST /api/payments/verify`, `POST /api/payments/failed`
- Customer: `GET /api/orders/my`; admin: `GET /api/orders`, `PATCH /api/orders/:id/status`

This is a complete portfolio starter application, not a certified production commerce system. Add automated tests, webhook reconciliation, robust inventory reservation, HTTPS, monitoring, backups and production security review before launch.
