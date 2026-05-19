# TECHLOGY Organic Store - Updated Features

## 🔐 Customer Authentication System

### Login Methods
1. **Email & Password Login**
   - Traditional email/password authentication
   - Secure password storage

2. **Google Authentication**
   - Quick sign-up/login with Google
   - Simulated for demo purposes

3. **Phone Number Authentication**
   - Register with phone number
   - OTP verification system (simulated)
   - Format: +91-9876543210

### Account Features
- User profile management
- Order history tracking
- Persistent login (stored in localStorage)
- Easy logout functionality

---

## 📦 Order Management System

### Customer Features
- **Place Orders**: Login required before checkout
- **Order Tracking**: View order status and details
- **Order History**: Access all past orders
- **Delivery Information**: Estimated delivery dates and tracking IDs

### Order Status Tracking
1. **Pending** - Order placed, awaiting owner approval
2. **Accepted** - Owner approved, ready for delivery
3. **Completed** - Order delivered
4. **Cancelled** - Order rejected or cancelled

---

## 👨‍💼 Owner Dashboard

### Owner Credentials (Demo)
- **Email**: owner@organicstore.com
- **Password**: owner123

### Dashboard Tabs

#### 1. **Pending Orders**
   - View new customer orders
   - Accept or reject orders
   - See customer details and order items

#### 2. **Accepted Orders**
   - Orders ready for delivery
   - Mark as delivered
   - View tracking information

#### 3. **Completed Orders**
   - Delivered orders history
   - View delivery confirmation

#### 4. **Cancelled Orders**
   - Rejected or cancelled orders
   - View rejection reasons

### Owner Actions
- **Accept Order**: Generate tracking ID automatically
- **Reject Order**: Provide rejection reason
- **Mark Delivered**: Update status to completed
- **View Details**: See full order and customer information

---

## 💾 Database System

### Data Storage
- **localStorage**: Used for persistent data storage
- **database.json**: Template structure for database
- All data is stored locally in the browser

### Database Structure
```
{
  "users": [...],          // Customer and owner accounts
  "orders": [...],         // All orders
  "ownerDashboard": {
    "pendingOrders": [...],
    "acceptedOrders": [...],
    "completedOrders": [...],
    "cancelledOrders": [...]
  }
}
```

---

## 🔄 User Workflow

### Customer Journey
1. **Browse Products** → Add to Cart
2. **Click Account** → Login/Signup
3. **Checkout** → Order is created
4. **View Status** → Click Account to see orders

### Owner Journey
1. **Login** as owner@organicstore.com
2. **View Pending Orders** in dashboard
3. **Accept/Reject** orders
4. **Track Delivery** in Accepted Orders tab
5. **Confirm Delivery** when products reach customer

---

## 📱 Features Breakdown

### Authentication Features
✅ Email/Password registration and login
✅ Google authentication integration (simulated)
✅ Phone number authentication with OTP (simulated)
✅ Session persistence
✅ Secure logout

### Order Management Features
✅ Login-required checkout
✅ Automatic order ID generation
✅ Order item tracking
✅ Customer information capture
✅ Delivery status updates
✅ Tracking ID generation
✅ Order history access

### Dashboard Features
✅ Multi-tab order management
✅ Accept/reject orders
✅ Mark as delivered
✅ View detailed order information
✅ Track pending and completed orders
✅ Order count indicators

---

## 🛠️ Technical Details

### Technologies Used
- **Frontend**: HTML5, CSS3, JavaScript (Vanilla)
- **Storage**: Browser localStorage
- **Icons**: Font Awesome 6.4.0
- **Responsive**: Mobile-friendly design

### File Structure
```
organic store/
├── index.html          # Main page with modals
├── scripts.js          # All logic including auth
├── style.css           # All styling
├── database.json       # Database template
├── FEATURES.md         # This file
└── images/             # Product images
```

### LocalStorage Keys
- `organicStoreDB`: Main database with users, orders, and dashboard
- `currentUser`: Currently logged-in user information

---

## 🚀 How to Use

### First Time Setup
1. Open the website in a browser
2. Click "Account" button in the top header
3. Choose to "Sign Up" or "Login"

### Customer Registration
1. Click "Create Account"
2. Enter: Name, Email, Phone Number, Password
3. Or use "Sign Up with Google" or "Sign Up with Phone"
4. Account created successfully

### Making an Order
1. Add items to cart
2. Click "Proceed to Checkout"
3. Login if not already logged in
4. Order is automatically placed
5. Order status is "Pending" until owner accepts

### Owner Login
1. Click Account → Login
2. Email: `owner@organicstore.com`
3. Password: `owner123`
4. Access owner dashboard
5. Manage incoming orders

### Accepting an Order
1. Go to "Pending Orders" tab
2. Click "Accept" button
3. Automatic tracking ID generated
4. Order moves to "Accepted Orders"

### Delivering an Order
1. Go to "Accepted Orders" tab
2. Click "Mark Delivered" button
3. Order moves to "Completed Orders"
4. Customer can see order as delivered

---

## 📝 Notes for Users

- All data is stored locally in your browser
- Clearing browser data will clear all orders and accounts
- Each browser/device has separate data
- Demo accounts are automatically created on first load
- OTP and Google authentication are simulated for demo purposes

---

## 🔒 Security Notes

- This is a demo application
- Passwords are stored in localStorage (not secure for production)
- For production, use:
  - Backend server with encrypted databases
  - Secure API endpoints
  - OAuth2 for social authentication
  - Real OTP services (Twilio, etc.)
  - HTTPS only
  - Password hashing (bcrypt, argon2)

---

## 📞 Support

For questions or issues, refer to this documentation or check the code comments in:
- `scripts.js` - Authentication and order management logic
- `style.css` - UI styling for modals and components
- `index.html` - Modal and dashboard HTML structure

---

**Last Updated**: May 18, 2026
**Version**: 2.0 (With Authentication & Order Management)
