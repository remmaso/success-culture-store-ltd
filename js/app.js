// ============================================
// SUCCESS CULTURE STORE - Main JavaScript
// E-Commerce Functionality
// ============================================

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initApp();
});

// App State
const state = {
    products: [],
    cart: [],
    wishlist: [],
    orders: [],
    currentUser: null,
    isAdmin: false
};

// Initialize Application
function initApp() {
    loadFromStorage();
    renderProducts();
    updateCartUI();
    initHeroSlider();
    initEventListeners();
}

// Local Storage Functions
function saveToStorage() {
    localStorage.setItem('scs_products', JSON.stringify(state.products));
    localStorage.setItem('scs_cart', JSON.stringify(state.cart));
    localStorage.setItem('scs_wishlist', JSON.stringify(state.wishlist));
    localStorage.setItem('scs_orders', JSON.stringify(state.orders));
}

function loadFromStorage() {
    const products = localStorage.getItem('scs_products');
    const cart = localStorage.getItem('scs_cart');
    const wishlist = localStorage.getItem('scs_wishlist');
    const orders = localStorage.getItem('scs_orders');
    
    if (products) {
        state.products = JSON.parse(products);
    } else {
        // Default products
        state.products = getDefaultProducts();
        saveToStorage();
    }
    
    if (cart) state.cart = JSON.parse(cart);
    if (wishlist) state.wishlist = JSON.parse(wishlist);
    if (orders) state.orders = JSON.parse(orders);
}

// Default Products Data
function getDefaultProducts() {
    return [
        {
            id: 1,
            name: "Premium Wireless Bluetooth Headphones",
            price: 15999,
            originalPrice: 24999,
            category: "Electronics",
            image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400",
            rating: 4.5,
            reviews: 245,
            badge: "hot",
            stock: 50,
            status: "active"
        },
        {
            id: 2,
            name: "Smart Watch Series 5 - Fitness Tracker",
            price: 35000,
            originalPrice: 45000,
            category: "Electronics",
            image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400",
            rating: 4.8,
            reviews: 189,
            badge: "new",
            stock: 30,
            status: "active"
        },
        {
            id: 3,
            name: "Men's Premium Leather Sneakers",
            price: 22500,
            originalPrice: 32000,
            category: "Fashion",
            image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400",
            rating: 4.3,
            reviews: 156,
            badge: "",
            stock: 25,
            status: "active"
        },
        {
            id: 4,
            name: "Professional Laptop Backpack",
            price: 8500,
            originalPrice: 12000,
            category: "Accessories",
            image: "https://images.unsplash.com/photo-1553062407-98eeb14c6d0a?w=400",
            rating: 4.6,
            reviews: 312,
            badge: "hot",
            stock: 100,
            status: "active"
        },
        {
            id: 5,
            name: "Wireless Gaming Mouse RGB",
            price: 12000,
            originalPrice: 18000,
            category: "Electronics",
            image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400",
            rating: 4.4,
            reviews: 98,
            badge: "",
            stock: 45,
            status: "active"
        },
        {
            id: 6,
            name: "Smart Home Speaker - Voice Controlled",
            price: 28999,
            originalPrice: 35000,
            category: "Electronics",
            image: "https://images.unsplash.com/photo-1543512214-318c7553f230?w=400",
            rating: 4.7,
            reviews: 267,
            badge: "new",
            stock: 20,
            status: "active"
        },
        {
            id: 7,
            name: "Premium Cotton T-Shirt Pack (3)",
            price: 7500,
            originalPrice: 10000,
            category: "Fashion",
            image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400",
            rating: 4.2,
            reviews: 423,
            badge: "",
            stock: 200,
            status: "active"
        },
        {
            id: 8,
            name: "Stainless Steel Water Bottle",
            price: 3500,
            originalPrice: 5000,
            category: "Accessories",
            image: "https://images.unsplash.com/photo-1602143407151-7c154d7b9f1a?w=400",
            rating: 4.5,
            reviews: 178,
            badge: "hot",
            stock: 150,
            status: "active"
        },
        {
            id: 9,
            name: "Wireless Charging Pad - Fast Charge",
            price: 8999,
            originalPrice: 14000,
            category: "Electronics",
            image: "https://images.unsplash.com/photo-1586816879360-004f5b0c51e5?w=400",
            rating: 4.6,
            reviews: 145,
            badge: "",
            stock: 80,
            status: "active"
        },
        {
            id: 10,
            name: "Designer Sunglasses - UV Protection",
            price: 18500,
            originalPrice: 25000,
            category: "Fashion",
            image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400",
            rating: 4.4,
            reviews: 89,
            badge: "new",
            stock: 35,
            status: "active"
        },
        {
            id: 11,
            name: "Bluetooth Earbuds Pro - Noise Cancelling",
            price: 22000,
            originalPrice: 30000,
            category: "Electronics",
            image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400",
            rating: 4.7,
            reviews: 334,
            badge: "hot",
            stock: 60,
            status: "active"
        },
        {
            id: 12,
            name: "Leather Wallet - Premium Quality",
            price: 6500,
            originalPrice: 9000,
            category: "Accessories",
            image: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=400",
            rating: 4.3,
            reviews: 201,
            badge: "",
            stock: 90,
            status: "active"
        }
    ];
}

// Render Products
function renderProducts(productsToRender = null) {
    const productsGrid = document.getElementById('products-grid');
    if (!productsGrid) return;
    
    const products = productsToRender || state.products.filter(p => p.status === 'active');
    
    productsGrid.innerHTML = products.map(product => `
        <div class="product-card" data-id="${product.id}">
            ${product.badge ? `<span class="product-badge ${product.badge}">${product.badge.toUpperCase()}</span>` : ''}
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}" loading="lazy">
            </div>
            <div class="product-info">
                <h4 class="product-name">${product.name}</h4>
                <div class="product-price">
                    <span class="current-price">₦${formatPrice(product.price)}</span>
                    ${product.originalPrice ? `<span class="original-price">₦${formatPrice(product.originalPrice)}</span>` : ''}
                    ${product.originalPrice ? `<span class="discount-badge">-${Math.round((1 - product.price/product.originalPrice) * 100)}%</span>` : ''}
                </div>
                <div class="product-rating">
                    <span class="stars">${getStarRating(product.rating)}</span>
                    <span class="rating-count">(${product.reviews})</span>
                </div>
                <div class="product-actions">
                    <button class="btn-add-cart" onclick="addToCart(${product.id})">
                        <i class="fas fa-shopping-cart"></i> Add to Cart
                    </button>
                    <button class="btn-wishlist" onclick="toggleWishlist(${product.id})">
                        <i class="${state.wishlist.includes(product.id) ? 'fas' : 'far'} fa-heart"></i>
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

// Format Price
function formatPrice(price) {
    return price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

// Get Star Rating HTML
function getStarRating(rating) {
    let stars = '';
    for (let i = 1; i <= 5; i++) {
        if (i <= rating) {
            stars += '<i class="fas fa-star"></i>';
        } else if (i - 0.5 <= rating) {
            stars += '<i class="fas fa-star-half-alt"></i>';
        } else {
            stars += '<i class="far fa-star"></i>';
        }
    }
    return stars;
}

// Cart Functions
function addToCart(productId) {
    const product = state.products.find(p => p.id === productId);
    if (!product) return;
    
    const existingItem = state.cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity++;
    } else {
        state.cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: 1
        });
    }
    
    saveToStorage();
    updateCartUI();
    showToast('Product added to cart!', 'success');
}

function removeFromCart(productId) {
    state.cart = state.cart.filter(item => item.id !== productId);
    saveToStorage();
    updateCartUI();
    renderCartItems();
}

function updateCartQuantity(productId, change) {
    const item = state.cart.find(item => item.id === productId);
    if (!item) return;
    
    item.quantity += change;
    
    if (item.quantity <= 0) {
        removeFromCart(productId);
        return;
    }
    
    saveToStorage();
    updateCartUI();
    renderCartItems();
}

function updateCartUI() {
    const cartCount = document.querySelector('.cart-count');
    if (cartCount) {
        const totalItems = state.cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCount.textContent = totalItems;
    }
}

function renderCartItems() {
    const cartItems = document.getElementById('cart-items');
    if (!cartItems) return;
    
    if (state.cart.length === 0) {
        cartItems.innerHTML = '<p class="empty-cart">Your cart is empty</p>';
        return;
    }
    
    cartItems.innerHTML = state.cart.map(item => `
        <div class="cart-item">
            <div class="cart-item-image">
                <img src="${item.image}" alt="${item.name}">
            </div>
            <div class="cart-item-info">
                <h4 class="cart-item-name">${item.name}</h4>
                <p class="cart-item-price">₦${formatPrice(item.price)}</p>
                <div class="cart-item-qty">
                    <button class="qty-btn" onclick="updateCartQuantity(${item.id}, -1)">-</button>
                    <span>${item.quantity}</span>
                    <button class="qty-btn" onclick="updateCartQuantity(${item.id}, 1)">+</button>
                    <button class="cart-item-remove" onclick="removeFromCart(${item.id})">Remove</button>
                </div>
            </div>
        </div>
    `).join('');
    
    updateCartTotal();
}

function updateCartTotal() {
    const cartTotal = document.getElementById('cart-total');
    if (cartTotal) {
        const total = state.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        cartTotal.textContent = `₦${formatPrice(total)}`;
    }
}

function getCartTotal() {
    return state.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
}

// Wishlist Functions
function toggleWishlist(productId) {
    const index = state.wishlist.indexOf(productId);
    
    if (index === -1) {
        state.wishlist.push(productId);
        showToast('Added to wishlist!', 'success');
    } else {
        state.wishlist.splice(index, 1);
        showToast('Removed from wishlist', 'warning');
    }
    
    saveToStorage();
    renderProducts();
}

// Search Function
function searchProducts(query) {
    const filtered = state.products.filter(p => 
        p.name.toLowerCase().includes(query.toLowerCase()) ||
        p.category.toLowerCase().includes(query.toLowerCase())
    );
    renderProducts(filtered);
}

// Category Filter
function filterByCategory(category) {
    if (category === 'All') {
        renderProducts();
    } else {
        const filtered = state.products.filter(p => p.category === category);
        renderProducts(filtered);
    }
}

// Hero Slider
function initHeroSlider() {
    const slides = document.querySelectorAll('.hero-slide');
    const dots = document.querySelectorAll('.slider-dot');
    
    if (slides.length === 0) return;
    
    let currentSlide = 0;
    
    function showSlide(index) {
        slides.forEach((slide, i) => {
            slide.classList.toggle('active', i === index);
        });
        dots.forEach((dot, i) => {
            dot.classList.toggle('active', i === index);
        });
    }
    
    function nextSlide() {
        currentSlide = (currentSlide + 1) % slides.length;
        showSlide(currentSlide);
    }
    
    // Auto slide every 5 seconds
    setInterval(nextSlide, 5000);
    
    // Click on dots
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            currentSlide = index;
            showSlide(currentSlide);
        });
    });
}

// Initialize Event Listeners
function initEventListeners() {
    // Search
    const searchInput = document.querySelector('.search-bar input');
    const searchBtn = document.querySelector('.search-bar button');
    
    if (searchInput) {
        searchInput.addEventListener('keyup', (e) => {
            if (e.key === 'Enter') {
                searchProducts(searchInput.value);
            }
        });
    }
    
    if (searchBtn) {
        searchBtn.addEventListener('click', () => {
            if (searchInput) searchProducts(searchInput.value);
        });
    }
    
    // Cart Sidebar Toggle
    const cartBtn = document.querySelector('.nav-action-btn[data-cart]');
    const cartSidebar = document.querySelector('.cart-sidebar');
    const cartClose = document.querySelector('.cart-close');
    
    if (cartBtn && cartSidebar) {
        cartBtn.addEventListener('click', () => {
            cartSidebar.classList.add('active');
            renderCartItems();
        });
    }
    
    if (cartClose && cartSidebar) {
        cartClose.addEventListener('click', () => {
            cartSidebar.classList.remove('active');
        });
    }
    
    // Category Links
    const categoryLinks = document.querySelectorAll('.category-links a');
    categoryLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            categoryLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
            filterByCategory(link.textContent.trim());
        });
    });
}

// Toast Notification
function showToast(message, type = 'success') {
    const container = document.querySelector('.toast-container') || createToastContainer();
    
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'times-circle' : 'exclamation-circle'}"></i>
        <span>${message}</span>
    `;
    
    container.appendChild(toast);
    
    setTimeout(() => {
        toast.remove();
    }, 3000);
}

function createToastContainer() {
    const container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
    return container;
}

// Checkout Functions
function processCheckout(formData) {
    const order = {
        id: 'ORD' + Date.now(),
        items: [...state.cart],
        total: getCartTotal(),
        customer: formData,
        paymentMethod: 'Pay on Delivery',
        status: 'pending',
        date: new Date().toISOString()
    };
    
    state.orders.push(order);
    state.cart = [];
    saveToStorage();
    updateCartUI();
    
    return order;
}

// Flash Sale Timer
function initFlashSaleTimer() {
    const timerBoxes = document.querySelectorAll('.timer-box');
    if (timerBoxes.length === 0) return;
    
    // Set end time to 24 hours from now
    const endTime = new Date();
    endTime.setHours(endTime.getHours() + 24);
    
    function updateTimer() {
        const now = new Date();
        const diff = endTime - now;
        
        if (diff <= 0) {
            endTime.setHours(endTime.getHours() + 24);
            return;
        }
        
        const hours = Math.floor(diff / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000);
        
        if (timerBoxes[0]) timerBoxes[0].textContent = hours.toString().padStart(2, '0');
        if (timerBoxes[1]) timerBoxes[1].textContent = minutes.toString().padStart(2, '0');
        if (timerBoxes[2]) timerBoxes[2].textContent = seconds.toString().padStart(2, '0');
    }
    
    updateTimer();
    setInterval(updateTimer, 1000);
}

// Initialize Flash Sale Timer
document.addEventListener('DOMContentLoaded', initFlashSaleTimer);

// Export functions for global use
window.addToCart = addToCart;
window.removeFromCart = removeFromCart;
window.updateCartQuantity = updateCartQuantity;
window.toggleWishlist = toggleWishlist;
window.searchProducts = searchProducts;
window.filterByCategory = filterByCategory;
window.processCheckout = processCheckout;
window.state = state;
window.saveToStorage = saveToStorage;
window.renderProducts = renderProducts;