// PRODUCT REPOSITORY DATABASE WITH RATINGS & DISCOUNTS - INDIAN PRICING (UNIQUE PRODUCTS ONLY)
const products = [
    // FRUITS - WITH UNIT PRICING
    { id: 1, name: "Organic Red Apples", price: 120, originalPrice: 140, discount: 14, category: "Fruits", image: "images/red apples.jpg", rating: 4.5, reviews: 234, desc: "Freshly picked, sweet, and crunchy red apples grown organically.", unit: "per kg", related: [] },
    { id: 2, name: "Fresh Organic Bananas", price: 45, originalPrice: 55, discount: 18, category: "Fruits", image: "images/p-banana.jpg", rating: 4.6, reviews: 198, desc: "Golden, creamy, and naturally sweet bananas perfect for healthy snacks.", unit: "per 12-pieces", related: [] },
    { id: 3, name: "Premium Organic Strawberries", price: 280, originalPrice: 320, discount: 12, category: "Fruits", image: "images/p-strawberry.jpg", rating: 4.8, reviews: 287, desc: "Antioxidant-rich organic strawberries, perfect for smoothies and desserts.", unit: "per kg", related: [] },
    { id: 4, name: "Juicy Sweet Mango - Alphonso", price: 150, originalPrice: 180, discount: 17, category: "Fruits", image: "images/p-mango.jpg", rating: 4.9, reviews: 312, desc: "Premium Alphonso mangoes with exceptional taste and fragrance.", unit: "per kg", related: [] },
    { id: 5, name: "Sweet Green Grapes", price: 200, originalPrice: 240, discount: 17, category: "Fruits", image: "images/black grapes.jpg", rating: 4.4, reviews: 128, desc: "Refreshing, seedless green grapes with natural sweetness.", unit: "per kg", related: [] },
    { id: 6, name: "Fresh Citrus Oranges", price: 80, originalPrice: 100, discount: 20, category: "Fruits", image: "images/orange.jpg", rating: 4.5, reviews: 145, desc: "Juicy, tangy organic oranges rich in vitamin C.", unit: "per kg", related: [] },
    { id: 7, name: "Ripe Organic Papaya", price: 60, originalPrice: 75, discount: 20, category: "Fruits", image: "images/papaya.jpg", rating: 4.6, reviews: 112, desc: "Sweet and creamy ripe papaya loaded with enzymes and nutrients.", unit: "per kg", related: [] },
    { id: 8, name: "Fresh Pineapple Chunks", price: 90, originalPrice: 110, discount: 18, category: "Fruits", image: "images/pine apple.jpg", rating: 4.4, reviews: 98, desc: "Golden, juicy pineapple chunks perfect for snacking.", unit: "per piece", related: [] },
    
    // VEGETABLES - WITH PER KG PRICING
    { id: 9, name: "Farm-Fresh Carrots", price: 40, originalPrice: 50, discount: 20, category: "Vegitables", image: "images/p-carrot.jpg", rating: 4.5, reviews: 176, desc: "Crisp, sweet organic carrots packed with beta-carotene and nutrients.", unit: "per kg", related: [] },
    { id: 10, name: "Vibrant Organic Broccoli", price: 80, originalPrice: 100, discount: 20, category: "Vegitables", image: "images/p-broccoli.jpg", rating: 4.7, reviews: 212, desc: "Fresh organic broccoli crowns rich in fiber, vitamins, and minerals.", unit: "per kg", related: [] },
    { id: 11, name: "Fresh Tomatoes", price: 55, originalPrice: 80, discount: 25, category: "Vegitables", image: "images/p-tomato.jpg", rating: 4.6, reviews: 254, desc: "Vine-ripened organic tomatoes with rich, vibrant flavor.", unit: "per kg", related: [] },
    { id: 12, name: "Premium Cherry Tomatoes", price: 60, originalPrice: 80, discount: 25, category: "Vegitables", image: "images/p-tomato.jpg", rating: 4.8, reviews: 189, desc: "Sweet cherry tomatoes perfect for salads, packed with nutrition.", unit: "per kg", related: [] },
    { id: 13, name: "Crisp Okra (Lady Finger)", price: 50, originalPrice: 65, discount: 23, category: "Vegitables", image: "images/p-okra.jpg", rating: 4.4, reviews: 112, desc: "Tender, fresh organic okra with perfect crispness.", unit: "per kg", related: [] },
    { id: 14, name: "Purple Brinjal (Eggplant)", price: 35, originalPrice: 45, discount: 22, category: "Vegitables", image: "images/p-brinjal.jpg", rating: 4.3, reviews: 87, desc: "Fresh, tender organic eggplant perfect for cooking.", unit: "per kg", related: [] },
    { id: 15, name: "Fresh Beetroot", price: 45, originalPrice: 60, discount: 25, category: "Vegitables", image: "images/beetroot.jpg", rating: 4.4, reviews: 89, desc: "Organic beetroot rich in iron and antioxidants.", unit: "per kg", related: [] },
    { id: 16, name: "Cauliflower (Gobi)", price: 45, originalPrice: 60, discount: 25, category: "Vegitables", image: "images/cauli-flower.jpg", rating: 4.6, reviews: 134, desc: "Fresh, tender cauliflower packed with nutrients.", unit: "per kg", related: [] },
    { id: 17, name: "Green Bell Peppers", price: 55, originalPrice: 70, discount: 21, category: "Vegitables", image: "images/green chille.jpg", rating: 4.5, reviews: 105, desc: "Crisp green peppers rich in vitamin C.", unit: "per kg", related: [] },
    { id: 18, name: "Fresh Cucumber", price: 25, originalPrice: 35, discount: 29, category: "Vegitables", image: "images/cucumber.jpg", rating: 4.4, reviews: 78, desc: "Cool, refreshing organic cucumber perfect for salads.", unit: "per kg", related: [] },
    { id: 19, name: "Fresh Onion", price: 30, originalPrice: 40, discount: 25, category: "Vegitables", image: "images/onion.jpg", rating: 4.3, reviews: 156, desc: "Premium quality fresh onions essential for daily cooking.", unit: "per kg", related: [] },
    { id: 20, name: "Fresh Potato", price: 35, originalPrice: 50, discount: 30, category: "Vegitables", image: "images/potato.jpg", rating: 4.4, reviews: 198, desc: "Nutritious fresh potatoes perfect for all curry dishes.", unit: "per kg", related: [] },
    
    // LEAFY VEGETABLES - WITH PER KG PRICING
    { id: 21, name: "Fresh Spinach Leaves", price: 30, originalPrice: 40, discount: 25, category: "Leafy", image: "images/p-spinach.jpg", rating: 4.7, reviews: 198, desc: "Tender, nutrient-dense organic spinach leaves packed with iron and vitamins.", unit: "per kg", related: [] },
    { id: 23, name: "Gongura Leaves", price: 50, originalPrice: 70, discount: 29, category: "Leafy", image: "images/Gongura.jpg", rating: 4.6, reviews: 134, desc: "Authentic Gongura leaves with tangy flavor, rich in iron.", unit: "per kg", related: [] },
    { id: 24, name: "Fresh Pudiena (Mint)", price: 25, originalPrice: 35, discount: 29, category: "Leafy", image: "images/Pudiena.jpg", rating: 4.4, reviews: 112, desc: "Fresh aromatic mint leaves for garnishing and flavoring.", unit: "per bunch", related: [] },
    { id: 25, name: "Chukka Kura Leaves", price: 40, originalPrice: 55, discount: 27, category: "Leafy", image: "images/Chukka kura.jpg", rating: 4.5, reviews: 98, desc: "Traditional leafy green with unique taste and nutrients.", unit: "per kg", related: [] },
    { id: 26, name: "Fresh Beans", price: 55, originalPrice: 75, discount: 27, category: "Vegitables", image: "images/beens.jpg", rating: 4.6, reviews: 145, desc: "Fresh, tender green beans perfect for stir-fries and curries.", unit: "per kg", related: [] },
    { id: 27, name: "Fresh Green Grapes", price: 220, originalPrice: 280, discount: 21, category: "Fruits", image: "images/green grapes.jpg", rating: 4.5, reviews: 167, desc: "Sweet and juicy green grapes grown organically.", unit: "per kg", related: [] }
];

let cart = [];
let wishlist = [];

// DOM ELEMENTS
const productsGrid = document.getElementById('products-grid');
const cartSidebar = document.getElementById('cart-sidebar');
const cartIcon = document.querySelector('#cart-icon');
const closeCartBtn = document.getElementById('close-cart');
const cartItems = document.getElementById('cart-items');
const checkoutBtn = document.getElementById('checkout-btn');
const checkoutModal = document.getElementById('checkout-modal');
const closeCheckoutBtn = document.getElementById('close-checkout-modal');
const checkoutForm = document.getElementById('checkout-form');
const sortSelect = document.getElementById('sort-select');
const wishlistToggle = document.getElementById('wishlist-toggle');
const wishlistSidebar = document.getElementById('wishlist-sidebar');
const closeWishlistBtn = document.getElementById('close-wishlist');
const priceMinInput = document.getElementById('price-min');
const priceMaxInput = document.getElementById('price-max');
const categoryFilters = document.querySelectorAll('.category-filter');
const categoryButtons = document.querySelectorAll('.category-item');
const searchInput = document.getElementById('search-input');

// RENDER PRODUCTS
function renderProducts(productsToRender) {
    productsGrid.innerHTML = '';
    
    productsToRender.forEach(product => {
        const isInWishlist = wishlist.some(item => item.id === product.id);
        
        const productHTML = `
            <div class="product-card">
                <div class="product-image-container">
                    <img src="${product.image}" alt="${product.name}" class="product-image">
                    <span class="product-discount">-${product.discount}%</span>
                    <button class="wishlist-btn ${isInWishlist ? 'active' : ''}" onclick="toggleWishlist(${product.id})">
                        <i class="fas fa-heart"></i>
                    </button>
                    <span class="delivery-badge"><i class="fas fa-shipping-fast"></i> Next Day</span>
                </div>
                <div class="product-info">
                    <h3 class="product-name">${product.name}</h3>
                    <div class="product-rating">
                        <span class="rating-value">${product.rating} ⭐</span>
                        <span class="rating-count">(${product.reviews})</span>
                    </div>
                    <div class="product-unit">
                        <span class="unit-badge">${product.unit}</span>
                    </div>
                    <div class="product-pricing">
                        <span class="current-price">₹${product.price}</span>
                        <span class="original-price">₹${product.originalPrice}</span>
                    </div>
                    <button class="add-to-cart-btn" onclick="addToCart(${product.id})">
                        <i class="fas fa-shopping-cart"></i> Add to Cart
                    </button>
                </div>
            </div>
        `;
        
        productsGrid.innerHTML += productHTML;
    });
}

// FILTER AND SORT PRODUCTS
function applyFiltersAndSort() {
    let filtered = [...products];
    
    // Category filter
    const selectedCategories = Array.from(categoryFilters)
        .filter(f => f.checked)
        .map(f => f.value);
    
    if (selectedCategories.length > 0) {
        filtered = filtered.filter(p => selectedCategories.includes(p.category));
    }
    
    // Price filter
    const minPrice = parseFloat(priceMinInput.value);
    const maxPrice = parseFloat(priceMaxInput.value);
    filtered = filtered.filter(p => p.price >= minPrice && p.price <= maxPrice);
    
    // Search filter
    const searchTerm = searchInput.value.toLowerCase();
    if (searchTerm) {
        filtered = filtered.filter(p => 
            p.name.toLowerCase().includes(searchTerm) || 
            p.desc.toLowerCase().includes(searchTerm)
        );
    }
    
    // Sort
    const sortBy = sortSelect.value;
    switch(sortBy) {
        case 'price-low':
            filtered.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            filtered.sort((a, b) => b.price - a.price);
            break;
        case 'rating':
            filtered.sort((a, b) => b.rating - a.rating);
            break;
        case 'newest':
            filtered.reverse();
            break;
    }
    
    renderProducts(filtered);
}

// WISHLIST FUNCTIONS
function toggleWishlist(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = wishlist.find(item => item.id === productId);
    
    if (existingItem) {
        wishlist = wishlist.filter(item => item.id !== productId);
    } else {
        wishlist.push(product);
    }
    
    updateWishlistUI();
    applyFiltersAndSort();
}

function updateWishlistUI() {
    const wishlistItems = document.getElementById('wishlist-items');
    const wishlistEmpty = document.getElementById('wishlist-empty');
    const wishlistCount = document.getElementById('wishlist-count');
    
    wishlistCount.innerText = wishlist.length;
    
    if (wishlist.length === 0) {
        wishlistItems.innerHTML = '';
        wishlistEmpty.style.display = 'flex';
        return;
    }
    
    wishlistEmpty.style.display = 'none';
    wishlistItems.innerHTML = '';
    
    wishlist.forEach(item => {
        wishlistItems.innerHTML += `
            <div class="wishlist-item">
                <div class="wishlist-item-image">
                    <img src="${item.image}" alt="${item.name}">
                </div>
                <div class="wishlist-item-content">
                    <div class="wishlist-item-name">${item.name}</div>
                    <div class="wishlist-item-unit">${item.unit}</div>
                    <div class="wishlist-item-price">₹${item.price}</div>
                    <div class="wishlist-item-actions">
                        <button class="add-from-wishlist" onclick="addToCart(${item.id})">Add to Cart</button>
                        <button class="remove-from-wishlist" onclick="toggleWishlist(${item.id})">Remove</button>
                    </div>
                </div>
            </div>
        `;
    });
}

// CART FUNCTIONS
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    
    updateCartUI();
    cartSidebar.classList.add('open');
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartUI();
}

function updateQuantity(productId, newQuantity) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity = Math.max(1, newQuantity);
        updateCartUI();
    }
}

function updateCartUI() {
    const cartEmpty = document.getElementById('cart-empty');
    const cartCount = document.getElementById('cart-count');
    let total = 0;
    let count = 0;
    
    cartCount.innerText = cart.length;
    
    if (cart.length === 0) {
        cartItems.innerHTML = '';
        cartEmpty.style.display = 'flex';
        document.getElementById('subtotal').innerText = '₹0';
        document.getElementById('cart-total').innerText = '₹0';
        return;
    }
    
    cartEmpty.style.display = 'none';
    cartItems.innerHTML = '';
    
    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        count += item.quantity;
        
        cartItems.innerHTML += `
            <div class="cart-item">
                <div class="cart-item-image">
                    <img src="${item.image}" alt="${item.name}">
                </div>
                <div class="cart-item-content">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-unit">${item.unit}</div>
                    <div class="cart-item-price">₹${item.price} ${item.unit}</div>
                    <div class="quantity-control">
                        <button class="qty-btn" onclick="updateQuantity(${item.id}, ${item.quantity - 1})">−</button>
                        <span class="qty-display">${item.quantity}</span>
                        <button class="qty-btn" onclick="updateQuantity(${item.id}, ${item.quantity + 1})">+</button>
                    </div>
                </div>
                <button class="remove-item" onclick="removeFromCart(${item.id})">Remove</button>
            </div>
        `;
    });
    
    document.getElementById('subtotal').innerText = `₹${total}`;
    
    // Calculate delivery charge
    const deliveryCharge = total > 500 ? 0 : 49;
    document.getElementById('delivery-charge').innerText = deliveryCharge === 0 ? 'Free' : `₹${deliveryCharge}`;
    
    document.getElementById('cart-total').innerText = `₹${total + deliveryCharge}`;
}

// EVENT LISTENERS
cartIcon.addEventListener('click', () => cartSidebar.classList.add('open'));
closeCartBtn.addEventListener('click', () => cartSidebar.classList.remove('open'));

wishlistToggle.addEventListener('click', () => wishlistSidebar.classList.add('open'));

// Ensure close wishlist button is properly attached
if (closeWishlistBtn) {
    closeWishlistBtn.addEventListener('click', () => wishlistSidebar.classList.remove('open'));
}

// Close wishlist by clicking outside
document.addEventListener('click', (event) => {
    if (!wishlistSidebar.contains(event.target) && !wishlistToggle.contains(event.target)) {
        wishlistSidebar.classList.remove('open');
    }
});

// Close cart by clicking outside
document.addEventListener('click', (event) => {
    if (!cartSidebar.contains(event.target) && !cartIcon.contains(event.target)) {
        cartSidebar.classList.remove('open');
    }
});

checkoutBtn.addEventListener('click', () => {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }
    checkoutModal.classList.add('open');
});

closeCheckoutBtn.addEventListener('click', () => checkoutModal.classList.remove('open'));

// Filter and sort listeners
sortSelect.addEventListener('change', applyFiltersAndSort);
priceMinInput.addEventListener('input', applyFiltersAndSort);
priceMaxInput.addEventListener('input', applyFiltersAndSort);
categoryFilters.forEach(filter => filter.addEventListener('change', applyFiltersAndSort));
searchInput.addEventListener('input', applyFiltersAndSort);

// Category nav
categoryButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        categoryButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        const category = btn.dataset.category;
        
        // Uncheck all filters
        categoryFilters.forEach(f => f.checked = false);
        
        // Check selected category or show all
        if (category !== 'all' && category !== 'deals') {
            const filter = Array.from(categoryFilters).find(f => f.value === category);
            if (filter) filter.checked = true;
        }
        
        applyFiltersAndSort();
    });
});

// Clear filters
document.getElementById('clear-filters').addEventListener('click', () => {
    categoryFilters.forEach(f => f.checked = false);
    priceMinInput.value = 0;
    priceMaxInput.value = 500;
    document.getElementById('min-price').innerText = '0';
    document.getElementById('max-price').innerText = '500';
    searchInput.value = '';
    applyFiltersAndSort();
});

// Update price display
priceMinInput.addEventListener('input', () => {
    document.getElementById('min-price').innerText = priceMinInput.value;
});

priceMaxInput.addEventListener('input', () => {
    document.getElementById('max-price').innerText = priceMaxInput.value;
});

// INITIAL LOAD
document.addEventListener('DOMContentLoaded', () => {
    applyFiltersAndSort();
    updateCartUI();
    updateWishlistUI();
    initializeAuthSystem();
});

// ===================================
// AUTHENTICATION SYSTEM
// ===================================

let currentUser = null;
let authDatabase = {
    users: [],
    orders: [],
    ownerDashboard: {
        pendingOrders: [],
        acceptedOrders: [],
        completedOrders: [],
        cancelledOrders: []
    }
};

// Initialize auth system and load data from localStorage
function initializeAuthSystem() {
    const savedDB = localStorage.getItem('organicStoreDB');
    if (savedDB) {
        authDatabase = JSON.parse(savedDB);
    }
    
    // Check if user is already logged in
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
        currentUser = JSON.parse(savedUser);
        updateUserUI();
    }
    
    setupAuthEventListeners();
}

// Setup all auth event listeners
function setupAuthEventListeners() {
    const accountBtn = document.getElementById('account-btn');
    const authModal = document.getElementById('auth-modal');
    const closeAuthModal = document.getElementById('close-auth-modal');
    
    accountBtn.addEventListener('click', () => {
        if (currentUser) {
            // Show owner dashboard or user profile
            if (currentUser.isOwner) {
                showOwnerDashboard();
            } else {
                showUserProfile();
            }
        } else {
            authModal.classList.add('open');
        }
    });
    
    closeAuthModal.addEventListener('click', () => authModal.classList.remove('open'));
    
    // Auth forms
    const loginForm = document.getElementById('login-form');
    const signupForm = document.getElementById('signup-form');
    const googleLoginBtn = document.getElementById('google-login');
    const googleSignupBtn = document.getElementById('google-signup');
    const phoneLoginBtn = document.getElementById('phone-login');
    const phoneSignupBtn = document.getElementById('phone-signup');
    
    loginForm.addEventListener('submit', handleLogin);
    signupForm.addEventListener('submit', handleSignup);
    googleLoginBtn.addEventListener('click', handleGoogleAuth);
    googleSignupBtn.addEventListener('click', handleGoogleAuth);
    phoneLoginBtn.addEventListener('click', () => handlePhoneAuth('login'));
    phoneSignupBtn.addEventListener('click', () => handlePhoneAuth('signup'));
    
    // Owner dashboard
    const closeOwnerDashboard = document.getElementById('close-owner-dashboard');
    const ownerLogout = document.getElementById('owner-logout');
    
    closeOwnerDashboard.addEventListener('click', () => {
        document.getElementById('owner-dashboard-modal').classList.remove('open');
    });
    
    ownerLogout.addEventListener('click', handleLogout);
    
    // Dashboard tabs
    const tabButtons = document.querySelectorAll('.tab-btn');
    tabButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const tabName = btn.dataset.tab;
            document.querySelectorAll('.tab-content').forEach(tab => tab.classList.remove('active'));
            document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
            document.getElementById(tabName + '-tab').classList.add('active');
            btn.classList.add('active');
        });
    });
}

// Handle login
function handleLogin(e) {
    e.preventDefault();
    
    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;
    
    const user = authDatabase.users.find(u => u.email === email && u.password === password);
    
    if (user) {
        loginUser(user);
        document.getElementById('auth-modal').classList.remove('open');
        document.getElementById('login-form').reset();
        alert(`✅ Welcome back, ${user.name}!`);
    } else {
        alert('❌ Invalid email or password. Please try again.');
    }
}

// Handle signup
function handleSignup(e) {
    e.preventDefault();
    
    const name = document.getElementById('signup-name').value;
    const email = document.getElementById('signup-email').value;
    const phone = document.getElementById('signup-phone').value;
    const password = document.getElementById('signup-password').value;
    const confirmPassword = document.getElementById('signup-confirm-password').value;
    
    if (password !== confirmPassword) {
        alert('❌ Passwords do not match!');
        return;
    }
    
    if (authDatabase.users.find(u => u.email === email)) {
        alert('❌ Email already registered!');
        return;
    }
    
    const newUser = {
        id: 'user_' + Date.now(),
        email,
        phone,
        name,
        password,
        authMethod: 'email',
        createdAt: new Date().toISOString().split('T')[0],
        orders: [],
        isOwner: false
    };
    
    authDatabase.users.push(newUser);
    saveDatabase();
    
    loginUser(newUser);
    document.getElementById('auth-modal').classList.remove('open');
    document.getElementById('signup-form').reset();
    alert(`✅ Account created successfully! Welcome, ${name}!`);
}

// Handle Google authentication (simulated)
function handleGoogleAuth() {
    const googleEmail = prompt('Enter your Google email:');
    if (!googleEmail) return;
    
    let user = authDatabase.users.find(u => u.email === googleEmail);
    
    if (!user) {
        const userName = prompt('Enter your name:');
        const userPhone = prompt('Enter your phone number:');
        
        if (!userName || !userPhone) return;
        
        user = {
            id: 'user_' + Date.now(),
            email: googleEmail,
            phone: userPhone,
            name: userName,
            authMethod: 'google',
            createdAt: new Date().toISOString().split('T')[0],
            orders: [],
            isOwner: false
        };
        
        authDatabase.users.push(user);
        saveDatabase();
    }
    
    loginUser(user);
    document.getElementById('auth-modal').classList.remove('open');
    alert(`✅ Successfully logged in with Google!`);
}

// Handle phone authentication
function handlePhoneAuth(mode) {
    const phoneAuthModal = document.getElementById('phone-auth-modal');
    phoneAuthModal.classList.add('open');
    
    const phoneInput = document.getElementById('phone-input');
    const otpSection = document.getElementById('otp-section');
    const phoneAuthForm = document.getElementById('phone-auth-form');
    const verifyOtpBtn = document.getElementById('verify-otp-btn');
    
    phoneAuthForm.onsubmit = (e) => {
        e.preventDefault();
        const phone = phoneInput.value;
        
        if (!phone.match(/^\+\d{1,3}-\d{7,10}$/)) {
            alert('❌ Please enter valid phone number (Format: +91-9876543210)');
            return;
        }
        
        alert(`✅ OTP sent to ${phone}`);
        otpSection.style.display = 'block';
    };
    
    verifyOtpBtn.onclick = () => {
        const otp = document.getElementById('otp-input').value;
        const phone = phoneInput.value;
        
        if (otp.length !== 6) {
            alert('❌ Please enter a valid 6-digit OTP');
            return;
        }
        
        let user = authDatabase.users.find(u => u.phone === phone);
        
        if (!user) {
            const userName = prompt('Enter your name:');
            if (!userName) return;
            
            user = {
                id: 'user_' + Date.now(),
                email: phone.replace(/[^\w]/g, '') + '@phone.local',
                phone,
                name: userName,
                authMethod: 'phone',
                createdAt: new Date().toISOString().split('T')[0],
                orders: [],
                isOwner: false
            };
            
            authDatabase.users.push(user);
            saveDatabase();
        }
        
        loginUser(user);
        phoneAuthModal.classList.remove('open');
        document.getElementById('phone-auth-form').reset();
        otpSection.style.display = 'none';
        document.getElementById('auth-modal').classList.remove('open');
        alert(`✅ Successfully logged in!`);
    };
    
    const closePhoneAuth = document.getElementById('close-phone-auth');
    closePhoneAuth.onclick = () => {
        phoneAuthModal.classList.remove('open');
        phoneAuthForm.reset();
        otpSection.style.display = 'none';
    };
}

// Login user and save session
function loginUser(user) {
    currentUser = { ...user };
    delete currentUser.password; // Don't store password
    localStorage.setItem('currentUser', JSON.stringify(currentUser));
    updateUserUI();
}

// Logout user
function handleLogout() {
    currentUser = null;
    localStorage.removeItem('currentUser');
    updateUserUI();
    document.getElementById('owner-dashboard-modal').classList.remove('open');
    alert('✅ Logged out successfully');
}

// Update UI based on user login state
function updateUserUI() {
    const accountBtn = document.getElementById('account-btn');
    
    if (currentUser) {
        accountBtn.innerHTML = `
            <i class="fas fa-user-check"></i>
            <span>${currentUser.name.split(' ')[0]}</span>
        `;
        accountBtn.style.color = '#2ecc71';
    } else {
        accountBtn.innerHTML = `
            <i class="fas fa-user"></i>
            <span>Account</span>
        `;
        accountBtn.style.color = 'inherit';
    }
}

// Switch between login and signup tabs
function switchAuthTab(tab) {
    document.getElementById('login-tab').style.display = tab === 'login' ? 'block' : 'none';
    document.getElementById('signup-tab').style.display = tab === 'signup' ? 'block' : 'none';
}

// ===================================
// ORDER MANAGEMENT SYSTEM
// ===================================

// Update checkout to require login
checkoutForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    if (!currentUser) {
        alert('❌ Please login to place an order!');
        document.getElementById('auth-modal').classList.add('open');
        return;
    }
    
    if (cart.length === 0) {
        alert('❌ Your cart is empty!');
        return;
    }
    
    // Create order
    const orderId = 'ORD-' + new Date().getFullYear() + '-' + String(authDatabase.orders.length + 1).padStart(4, '0');
    
    const orderItems = cart.map(item => ({
        productId: item.id,
        productName: item.name,
        quantity: item.quantity,
        price: item.price,
        total: item.price * item.quantity
    }));
    
    const totalAmount = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const deliveryCharge = totalAmount > 500 ? 0 : 49;
    
    const newOrder = {
        orderId,
        userId: currentUser.id,
        items: orderItems,
        customerDetails: {
            name: currentUser.name,
            email: currentUser.email,
            phone: currentUser.phone,
            address: 'Delivery Address to be confirmed',
            pincode: 'XXXXXX'
        },
        totalAmount: totalAmount + deliveryCharge,
        status: 'pending',
        deliveryInfo: {
            estimatedDelivery: getNextDay(),
            shippingProvider: 'Local Delivery',
            trackingId: null
        },
        createdAt: new Date().toISOString().split('T')[0],
        notes: ''
    };
    
    authDatabase.orders.push(newOrder);
    authDatabase.ownerDashboard.pendingOrders.push(newOrder);
    currentUser.orders.push(orderId);
    
    saveDatabase();
    
    alert(`✅ Order Placed Successfully!\n\nOrder ID: ${orderId}\nYour organic items will be delivered tomorrow.\nThank you for shopping!`);
    
    cart = [];
    wishlist = [];
    updateCartUI();
    updateWishlistUI();
    checkoutModal.classList.remove('open');
    cartSidebar.classList.remove('open');
    checkoutForm.reset();
    applyFiltersAndSort();
});

// Helper function to get next day date
function getNextDay() {
    const date = new Date();
    date.setDate(date.getDate() + 1);
    return date.toISOString().split('T')[0];
}

// Show owner dashboard
function showOwnerDashboard() {
    const ownerModal = document.getElementById('owner-dashboard-modal');
    ownerModal.classList.add('open');
    
    updateOwnerDashboard();
}

// Update owner dashboard display
function updateOwnerDashboard() {
    const pendingOrders = authDatabase.ownerDashboard.pendingOrders || [];
    const acceptedOrders = authDatabase.ownerDashboard.acceptedOrders || [];
    const completedOrders = authDatabase.ownerDashboard.completedOrders || [];
    const cancelledOrders = authDatabase.ownerDashboard.cancelledOrders || [];
    
    // Update counts
    document.getElementById('pending-count').textContent = pendingOrders.length;
    document.getElementById('accepted-count').textContent = acceptedOrders.length;
    document.getElementById('completed-count').textContent = completedOrders.length;
    document.getElementById('cancelled-count').textContent = cancelledOrders.length;
    
    // Render orders
    renderOrdersList('pending-orders', pendingOrders, 'pending');
    renderOrdersList('accepted-orders', acceptedOrders, 'accepted');
    renderOrdersList('completed-orders', completedOrders, 'completed');
    renderOrdersList('cancelled-orders', cancelledOrders, 'cancelled');
}

// Render orders list
function renderOrdersList(containerId, orders, status) {
    const container = document.getElementById(containerId);
    
    if (orders.length === 0) {
        container.innerHTML = `<div class="no-orders"><p>No ${status} orders</p></div>`;
        return;
    }
    
    container.innerHTML = orders.map(order => `
        <div class="order-item">
            <div class="order-header">
                <span class="order-id">${order.orderId}</span>
                <span class="order-status ${status}">${status.toUpperCase()}</span>
            </div>
            <div class="order-details">
                <p><strong>Customer:</strong> ${order.customerDetails.name}</p>
                <p><strong>Phone:</strong> ${order.customerDetails.phone}</p>
                <p><strong>Amount:</strong> ₹${order.totalAmount}</p>
                <p><strong>Items:</strong> ${order.items.length} product(s)</p>
                <p><strong>Date:</strong> ${order.createdAt}</p>
            </div>
            <div class="order-actions">
                <button class="action-btn view-btn" onclick="viewOrderDetails('${order.orderId}')">
                    <i class="fas fa-eye"></i> View
                </button>
                ${status === 'pending' ? `
                    <button class="action-btn accept-btn" onclick="acceptOrder('${order.orderId}')">
                        <i class="fas fa-check"></i> Accept
                    </button>
                    <button class="action-btn reject-btn" onclick="rejectOrder('${order.orderId}')">
                        <i class="fas fa-times"></i> Reject
                    </button>
                ` : ''}
                ${status === 'accepted' ? `
                    <button class="action-btn deliver-btn" onclick="markDelivered('${order.orderId}')">
                        <i class="fas fa-box"></i> Mark Delivered
                    </button>
                ` : ''}
            </div>
        </div>
    `).join('');
}

// View order details
function viewOrderDetails(orderId) {
    const order = authDatabase.orders.find(o => o.orderId === orderId);
    if (!order) return;
    
    const detailsModal = document.getElementById('order-details-modal');
    const detailsContent = document.getElementById('order-details-content');
    
    const itemsHTML = order.items.map(item => `
        <tr>
            <td>${item.productName}</td>
            <td>${item.quantity}</td>
            <td>₹${item.price}</td>
            <td>₹${item.total}</td>
        </tr>
    `).join('');
    
    detailsContent.innerHTML = `
        <div class="order-details-info">
            <h3>Order: ${order.orderId}</h3>
            <div class="details-section">
                <h4>Customer Information</h4>
                <p><strong>Name:</strong> ${order.customerDetails.name}</p>
                <p><strong>Email:</strong> ${order.customerDetails.email}</p>
                <p><strong>Phone:</strong> ${order.customerDetails.phone}</p>
                <p><strong>Address:</strong> ${order.customerDetails.address}</p>
            </div>
            
            <div class="details-section">
                <h4>Order Items</h4>
                <table class="order-items-table">
                    <thead>
                        <tr>
                            <th>Product</th>
                            <th>Qty</th>
                            <th>Price</th>
                            <th>Total</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${itemsHTML}
                    </tbody>
                </table>
            </div>
            
            <div class="details-section">
                <h4>Delivery Information</h4>
                <p><strong>Status:</strong> ${order.status}</p>
                <p><strong>Estimated Delivery:</strong> ${order.deliveryInfo.estimatedDelivery}</p>
                <p><strong>Provider:</strong> ${order.deliveryInfo.shippingProvider}</p>
                ${order.deliveryInfo.trackingId ? `<p><strong>Tracking ID:</strong> ${order.deliveryInfo.trackingId}</p>` : ''}
            </div>
            
            <div class="details-section total">
                <p><strong>Total Amount:</strong> ₹${order.totalAmount}</p>
                <p><strong>Ordered On:</strong> ${order.createdAt}</p>
            </div>
        </div>
    `;
    
    detailsModal.classList.add('open');
    document.getElementById('close-order-details').onclick = () => detailsModal.classList.remove('open');
}

// Accept order
function acceptOrder(orderId) {
    const order = authDatabase.orders.find(o => o.orderId === orderId);
    if (!order) return;
    
    order.status = 'accepted';
    order.deliveryInfo.trackingId = 'TRK-' + Math.random().toString(36).substr(2, 9).toUpperCase();
    
    // Move from pending to accepted
    authDatabase.ownerDashboard.pendingOrders = authDatabase.ownerDashboard.pendingOrders.filter(o => o.orderId !== orderId);
    authDatabase.ownerDashboard.acceptedOrders.push(order);
    
    saveDatabase();
    updateOwnerDashboard();
    alert(`✅ Order ${orderId} accepted!\nTracking ID: ${order.deliveryInfo.trackingId}`);
}

// Reject order
function rejectOrder(orderId) {
    const reason = prompt('Enter rejection reason:');
    if (!reason) return;
    
    const order = authDatabase.orders.find(o => o.orderId === orderId);
    if (!order) return;
    
    order.status = 'cancelled';
    order.notes = reason;
    
    authDatabase.ownerDashboard.pendingOrders = authDatabase.ownerDashboard.pendingOrders.filter(o => o.orderId !== orderId);
    authDatabase.ownerDashboard.cancelledOrders.push(order);
    
    saveDatabase();
    updateOwnerDashboard();
    alert(`❌ Order ${orderId} cancelled.\nReason: ${reason}`);
}

// Mark order as delivered
function markDelivered(orderId) {
    const order = authDatabase.orders.find(o => o.orderId === orderId);
    if (!order) return;
    
    order.status = 'completed';
    order.deliveryInfo.deliveredOn = new Date().toISOString().split('T')[0];
    
    authDatabase.ownerDashboard.acceptedOrders = authDatabase.ownerDashboard.acceptedOrders.filter(o => o.orderId !== orderId);
    authDatabase.ownerDashboard.completedOrders.push(order);
    
    saveDatabase();
    updateOwnerDashboard();
    alert(`✅ Order ${orderId} marked as delivered!`);
}

// Show user profile
function showUserProfile() {
    const orders = authDatabase.orders.filter(o => o.userId === currentUser.id);
    const ordersHTML = orders.length > 0 
        ? orders.map(order => `
            <div class="user-order-item">
                <strong>${order.orderId}</strong> - ₹${order.totalAmount} (${order.status})
                <button onclick="viewOrderDetails('${order.orderId}')" class="view-order-btn">View</button>
            </div>
          `).join('')
        : '<p>No orders yet</p>';
    
    alert(`👤 User Profile\n\nName: ${currentUser.name}\nEmail: ${currentUser.email}\nPhone: ${currentUser.phone}\nAuth Method: ${currentUser.authMethod}\nJoined: ${currentUser.createdAt}\n\nTo view orders, use Owner Dashboard or refresh the page.`);
}

// Save database to localStorage
function saveDatabase() {
    localStorage.setItem('organicStoreDB', JSON.stringify(authDatabase));
    localStorage.setItem('currentUser', JSON.stringify(currentUser));
}

// Owner login setup (for demo)
function setupOwnerAccess() {
    // Demo owner account
    const ownerExists = authDatabase.users.find(u => u.email === 'owner@organicstore.com');
    if (!ownerExists) {
        const owner = {
            id: 'owner_001',
            email: 'owner@organicstore.com',
            phone: '+91-9999999999',
            name: 'Store Owner',
            password: 'owner123',
            authMethod: 'email',
            createdAt: new Date().toISOString().split('T')[0],
            orders: [],
            isOwner: true
        };
        authDatabase.users.push(owner);
        saveDatabase();
    }
}

// Initialize owner access on page load
setupOwnerAccess();