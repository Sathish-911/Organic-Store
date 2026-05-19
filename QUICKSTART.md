# Quick Start Guide - Organic Store

## 🎯 Getting Started

### Step 1: Open the Website
Open the `index.html` file in your web browser. The organic store will load with products displayed.

---

## 👤 Customer Setup

### Register a New Account
1. Click the **"Account"** button in the top-right header
2. In the popup modal, click **"Sign Up"** tab
3. Fill in the form:
   - **Full Name**: Your name
   - **Email**: Your email address
   - **Phone**: Format like `+91-9876543210`
   - **Password**: Your password
   - **Confirm Password**: Repeat password
4. Click **"Create Account"**

### Login Options
You have 3 ways to login:
1. **Email & Password**: Traditional login
2. **Sign Up with Google**: Click the Google button (simulated - will ask for email)
3. **Sign Up with Phone**: Get OTP (simulated - enter any 6 digits)

---

## 🛒 Shopping & Ordering

### Browse Products
- Products are displayed with prices, ratings, and descriptions
- Use filters on the left side to narrow down:
  - By Category (Fruits, Vegetables, Leafy Greens)
  - By Price Range (drag the slider)
  - By Rating (4 star, 5 star, etc.)
  - By Discount percentage

### Add to Cart
1. Click **"Add to Cart"** button on any product
2. A cart sidebar opens showing your items
3. Adjust quantity using **+** and **-** buttons
4. Click **"Proceed to Checkout"**

### Place Order
1. A checkout modal appears
2. **If not logged in**: Click "Login" and use your credentials
3. **If logged in**: Order is placed automatically
4. You'll see: **Order ID**, **Success message**, and **Delivery date**

### Track Your Order
1. Click **"Account"** button (should show your name if logged in)
2. View your order history
3. See order status: Pending → Accepted → Completed

---

## 👨‍💼 Owner/Admin Setup

### Owner Login
1. Click **"Account"** button
2. Click **"Login"** tab
3. Enter these credentials:
   - **Email**: `owner@organicstore.com`
   - **Password**: `owner123`
4. Click **"Login"**

### Owner Dashboard Features
After login, the owner can:

#### 📋 Manage Orders
- Click **Account** → Opens **Owner Dashboard**
- See tabs for:
  - **Pending Orders** - New orders waiting approval
  - **Accepted Orders** - Orders ready for delivery
  - **Completed Orders** - Successfully delivered
  - **Cancelled Orders** - Rejected orders

#### ✅ Accept an Order
1. Go to **"Pending Orders"** tab
2. See customer details and items
3. Click **"Accept"** button
4. Automatic **Tracking ID** is generated
5. Order moves to **"Accepted Orders"**

#### 📦 Mark as Delivered
1. Go to **"Accepted Orders"** tab
2. Click **"Mark Delivered"** button
3. Order moves to **"Completed Orders"**

#### ❌ Reject an Order
1. Go to **"Pending Orders"** tab
2. Click **"Reject"** button
3. Enter reason for rejection
4. Order moves to **"Cancelled Orders"**

#### 👁️ View Order Details
1. Any order card has **"View"** button
2. Click to see:
   - Customer name, email, phone
   - All items ordered with quantities
   - Total amount
   - Delivery information
   - Tracking ID (if assigned)

---

## 📊 Order Status Flow

```
Customer Places Order
          ↓
    [PENDING] ← Waiting for owner approval
          ↓
    [ACCEPTED] ← Owner approved, tracking ID assigned
          ↓
  [COMPLETED] ← Delivered to customer
  
OR

    [CANCELLED] ← Owner rejected or customer cancelled
```

---

## 💾 Data Storage

### How Data is Saved
- All data is saved automatically in your **browser's localStorage**
- Data persists even if you close the browser
- Each browser has separate data

### Clear Data
- Open browser developer tools (F12)
- Go to **Application** → **Local Storage**
- Find "organicStoreDB" and delete it
- Refresh the page to start fresh

---

## 🔄 Sample Workflow

### For Testing
1. **Register** as a customer
2. **Add** some products to cart
3. **Checkout** and place an order
4. **Logout** (Account → Logout button)
5. **Login** as owner (`owner@organicstore.com` / `owner123`)
6. **View** pending orders
7. **Accept** the order
8. **Mark** as delivered
9. **Logout** and **login** as customer
10. **Check** your order status changed to completed

---

## ⚙️ Troubleshooting

### Problem: Can't Login
- **Solution**: Check that email and password are correct
- For owner: Use `owner@organicstore.com` / `owner123`

### Problem: Orders Not Showing
- **Solution**: Make sure you're logged in as the correct user
- Each user has their own orders

### Problem: Data Disappeared
- **Solution**: Browser data might have been cleared
- localStorage was deleted - create a new account
- You'll need to re-register and place new orders

### Problem: Can't Checkout
- **Solution**: You must be logged in to place an order
- Click Account → Login/Signup first

---

## 📱 Mobile Usage

The website is fully responsive and works on:
- ✅ Desktop computers
- ✅ Tablets
- ✅ Mobile phones

All features work the same on mobile with adjusted layout.

---

## 🔐 Important Notes

### For Customers
- Your account is stored locally in your browser
- Anyone with access to your computer can view your orders
- Passwords are not encrypted (demo only)
- For production, use proper server-side authentication

### For Owners
- Make sure to accept or reject orders promptly
- Once marked as delivered, order can't be changed
- Owner account is shared (demo purposes)

### For Developers
- All code is in:
  - `scripts.js` - All logic
  - `style.css` - All styling
  - `index.html` - All HTML structure
- Search for comments like `// AUTHENTICATION SYSTEM` for features

---

## 📞 Need Help?

Refer to:
1. **FEATURES.md** - Detailed feature documentation
2. **Code comments** in scripts.js
3. **This guide** for common tasks

---

**Happy Shopping! 🌿**
