# 🛒 ShopSphere – Full Stack E-Commerce Platform

A modern full-stack e-commerce application built using **React.js, Node.js, Express.js, and MongoDB** with secure authentication, product management, shopping cart, order management, and Razorpay payment integration.

## 🚀 Features

- 🔐 User Registration & Login with JWT Authentication
- 🛍️ Product Catalogue and Product Details
- 🛒 Shopping Cart Management
- 📦 Order Placement and Order History
- 👨‍💼 Admin Dashboard and Product Management
- 💳 Razorpay Payment Gateway Integration (Test Mode)
- 🔒 Password Hashing and Protected Routes
- 📱 Responsive React Frontend

## 🛠️ Tech Stack

**Frontend**
- React.js
- Vite
- React Router
- CSS
- Lucide React

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- bcryptjs

**Payment Integration**
- Razorpay (Test Mode)

## 📁 Project Structure

```text
ShopSphere-Ecommerce/
│
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── app.js
│   │   ├── server.js
│   │   └── seed.js
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── api.js
│   │   ├── main.jsx
│   │   ├── store.jsx
│   │   └── style.css
│   └── package.json
│
├── .gitignore
├── package.json
└── README.md
```

## ⚙️ Installation & Setup

### 1. Clone Repository

```bash
git clone https://github.com/Keshav-code24/ShopSphere-Ecommerce.git
```

### 2. Navigate to Project

```bash
cd ShopSphere-Ecommerce
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create `backend/.env` using `backend/.env.example`.

Add your configuration:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_long_random_secret
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
RAZORPAY_KEY_ID=your_razorpay_test_key
RAZORPAY_KEY_SECRET=your_razorpay_test_secret
```

Create `frontend/.env` using `frontend/.env.example`.

```env
VITE_API_URL=http://localhost:5000/api
```

### 5. Start the Application

```bash
npm run dev
```

Frontend: http://localhost:5173

Backend API: http://localhost:5000

### 6. Seed Sample Products

In a separate terminal, run:

```bash
npm run seed -w backend
```

## 👨‍💻 Admin Setup

1. Register a normal user account.
2. Open your MongoDB database.
3. Find the `users` collection.
4. Change your account's `role` field to `admin`.
5. Log out and log in again.

## 💳 Payment Integration

ShopSphere integrates Razorpay Checkout in test mode.

- Backend creates payment orders.
- Payment signatures are verified on the server.
- Orders are marked paid after successful verification.

**Note:** Use Razorpay test credentials for development. Never expose secret keys in frontend code or commit environment files.

## 🔒 Security

- JWT-based authentication
- Password hashing with bcrypt
- Protected API routes
- Helmet security middleware
- Rate limiting
- Environment-based configuration

## 🚧 Future Improvements

- Product Reviews & Ratings
- Wishlist Functionality
- Advanced Product Search & Filters
- Order Tracking
- Email Notifications
- Automated Testing
- Production Payment Webhooks

## 👨‍💻 Developer

**Keshav Thakur**

GitHub: https://github.com/Keshav-code24

Project Repository: https://github.com/Keshav-code24/ShopSphere-Ecommerce

---

⭐ If you like this project, consider giving it a star!

**Built with ❤️ using React, Node.js, Express & MongoDB.**

*Note: This is a portfolio/local-development project. Production deployment requires additional security review, payment webhook reconciliation, inventory handling, monitoring and testing.*
