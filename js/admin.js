// ============================================
// SUCCESS CULTURE STORE - Admin Dashboard
// Product Management & Admin Functions
// ============================================

// Admin State
const adminState = {
    isLoggedIn: false,
    currentSection: 'dashboard',
    editingProduct: null
};

// Check Admin Access
function checkAdminAccess() {
    const isAdmin = localStorage.getItem('scs_isAdmin') === 'true';
    if (!isAdmin && window.location.pathname.includes('admin.html')) {
        window.location.href = 'index.html';
    }
    adminState.isLoggedIn = isAdmin;
    return isAdmin;
}

// Admin Login
function adminLogin(password) {
    // Simple password check (in production, use proper authentication)
    if (password === 'admin123') {
        localStorage.setItem('scs_isAdmin', 'true');
        adminState.isLoggedIn = true;
        return true;
    }
    return false;
}

// Admin Logout
function adminLogout() {
    localStorage.removeItem('scs_isAdmin');
    adminState.isLoggedIn = false;
    window.location.href = 'index.html';
}

// Initialize Admin Dashboard
function initAdminDashboard() {
    if (!checkAdminAccess()) return;
    
    loadDashboardStats();
    renderAdminProducts();
    renderAdminOrders();
    initAdminEventListeners();
}

// Load Dashboard Statistics
function loadDashboardStats() {
    const products = JSON.parse(localStorage.getItem('scs_products') || '[]');
    const orders = JSON.parse(localStorage.getItem('scs_orders') || '[]');
    const cart = JSON.parse(localStorage.getItem('scs_cart') || '[]');
    
    const totalProducts = products.filter(p => p.status === 'active').length;
    const totalOrders = orders.length;
    const totalRevenue = orders.reduce((sum, order) => sum + order.total, 0);
    const pendingOrders = orders.filter(o => o.status === 'pending').length;
    
    document.getElementById('stat-products').textContent = totalProducts;
    document.getElementById('stat-orders').textContent = totalOrders;
    document.getElementById('stat-revenue').textContent = `₦${formatPrice(totalRevenue)}`;
    document.getElementById('stat-pending').textContent = pendingOrders;
}

// Render Admin Products Table
function renderAdminProducts() {
    const products = JSON.parse(localStorage.getItem('scs_products') || '[]');
    const tbody = document.getElementById('products-table-body');
    
    if (!tbody) return;
    
    tbody.innerHTML = products.map(product => `
        <tr>
            <td>
                <div class="product-cell">
                    <img src="${product.image}" alt="${product.name}">
                    <span>${product.name.substring(0, 30)}${product.name.length > 30 ? '...' : ''}</span>
                </div>
            </td>
            <td>${product.category}</td>
            <td>₦${formatPrice(product.price)}</td>
            <td>${product.stock}</td>
            <td>
                <span class="status-badge ${product.status}">${product.status}</span>
            </td>
            <td>
                <div class="action-buttons">
                    <button class="btn-action edit" onclick="editProduct(${product.id})" title="Edit">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="btn-action delete" onclick="deleteProduct(${product.id})" title="Delete">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </td>
        </tr>
    `).join('');
}

// Add New Product
function addProduct(productData) {
    const products = JSON.parse(localStorage.getItem('scs_products') || '[]');
    
    const newProduct = {
        id: Date.now(),
        name: productData.name,
        price: parseInt(productData.price),
        originalPrice: parseInt(productData.originalPrice) || null,
        category: productData.category,
        image: productData.image || 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400',
        rating: 4.0,
        reviews: 0,
        badge: productData.badge || '',
        stock: parseInt(productData.stock) || 0,
        status: productData.status || 'active'
    };
    
    products.push(newProduct);
    localStorage.setItem('scs_products', JSON.stringify(products));
    
    renderAdminProducts();
    loadDashboardStats();
    showAdminToast('Product added successfully!', 'success');
    
    return newProduct;
}

// Edit Product
function editProduct(productId) {
    const products = JSON.parse(localStorage.getItem('scs_products') || '[]');
    const product = products.find(p => p.id === productId);
    
    if (!product) return;
    
    adminState.editingProduct = product;
    
    // Populate form
    document.getElementById('product-name').value = product.name;
    document.getElementById('product-price').value = product.price;
    document.getElementById('product-original-price').value = product.originalPrice || '';
    document.getElementById('product-category').value = product.category;
    document.getElementById('product-image').value = product.image;
    document.getElementById('product-stock').value = product.stock;
    document.getElementById('product-badge').value = product.badge;
    document.getElementById('product-status').value = product.status;
    
    // Change modal title and show
    document.querySelector('#product-modal .modal-header h3').textContent = 'Edit Product';
    openModal('product-modal');
}

// Update Product
function updateProduct(productData) {
    if (!adminState.editingProduct) return;
    
    const products = JSON.parse(localStorage.getItem('scs_products') || '[]');
    const index = products.findIndex(p => p.id === adminState.editingProduct.id);
    
    if (index === -1) return;
    
    products[index] = {
        ...products[index],
        name: productData.name,
        price: parseInt(productData.price),
        originalPrice: parseInt(productData.originalPrice) || null,
        category: productData.category,
        image: productData.image || products[index].image,
        stock: parseInt(productData.stock) || 0,
        badge: productData.badge || '',
        status: productData.status || 'active'
    };
    
    localStorage.setItem('scs_products', JSON.stringify(products));
    adminState.editingProduct = null;
    
    renderAdminProducts();
    showAdminToast('Product updated successfully!', 'success');
}

// Delete Product
function deleteProduct(productId) {
    if (!confirm('Are you sure you want to delete this product?')) return;
    
    let products = JSON.parse(localStorage.getItem('scs_products') || '[]');
    products = products.filter(p => p.id !== productId);
    localStorage.setItem('scs_products', JSON.stringify(products));
    
    renderAdminProducts();
    loadDashboardStats();
    showAdminToast('Product deleted successfully!', 'success');
}

// Render Admin Orders Table
function renderAdminOrders() {
    const orders = JSON.parse(localStorage.getItem('scs_orders') || '[]');
    const tbody = document.getElementById('orders-table-body');
    
    if (!tbody) return;
    
    if (orders.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="6" class="no-data">No orders yet</td>
            </tr>
        `;
        return;
    }
    
    tbody.innerHTML = orders.map(order => `
        <tr>
            <td><strong>${order.id}</strong></td>
            <td>${order.customer?.name || 'N/A'}</td>
            <td>${order.items?.length || 0} items</td>
            <td>₦${formatPrice(order.total)}</td>
            <td>
                <span class="status-badge ${order.status}">${order.status}</span>
            </td>
            <td>
                <div class="action-buttons">
                    <button class="btn-action view" onclick="viewOrder('${order.id}')" title="View">
                        <i class="fas fa-eye"></i>
                    </button>
                    <button class="btn-action edit" onclick="updateOrderStatus('${order.id}')" title="Update Status">
                        <i class="fas fa-check"></i>
                    </button>
                </div>
            </td>
        </tr>
    `).join('');
}

// View Order Details
function viewOrder(orderId) {
    const orders = JSON.parse(localStorage.getItem('scs_orders') || '[]');
    const order = orders.find(o => o.id === orderId);
    
    if (!order) return;
    
    const modal = document.getElementById('order-details-modal');
    const content = document.getElementById('order-details-content');
    
    content.innerHTML = `
        <div class="order-details">
            <div class="order-info">
                <h4>Order Information</h4>
                <p><strong>Order ID:</strong> ${order.id}</p>
                <p><strong>Date:</strong> ${new Date(order.date).toLocaleDateString()}</p>
                <p><strong>Status:</strong> <span class="status-badge ${order.status}">${order.status}</span></p>
                <p><strong>Payment:</strong> ${order.paymentMethod}</p>
            </div>
            
            <div class="customer-info">
                <h4>Customer Information</h4>
                <p><strong>Name:</strong> ${order.customer?.name || 'N/A'}</p>
                <p><strong>Email:</strong> ${order.customer?.email || 'N/A'}</p>
                <p><strong>Phone:</strong> ${order.customer?.phone || 'N/A'}</p>
                <p><strong>Address:</strong> ${order.customer?.address || 'N/A'}, ${order.customer?.city || ''}</p>
            </div>
            
            <div class="order-items">
                <h4>Order Items</h4>
                ${order.items?.map(item => `
                    <div class="order-item-row">
                        <span>${item.name}</span>
                        <span>x${item.quantity}</span>
                        <span>₦${formatPrice(item.price * item.quantity)}</span>
                    </div>
                `).join('') || '<p>No items</p>'}
            </div>
            
            <div class="order-total">
                <strong>Total: ₦${formatPrice(order.total)}</strong>
            </div>
        </div>
    `;
    
    openModal('order-details-modal');
}

// Update Order Status
function updateOrderStatus(orderId) {
    const orders = JSON.parse(localStorage.getItem('scs_orders') || '[]');
    const order = orders.find(o => o.id === orderId);
    
    if (!order) return;
    
    const statuses = ['pending', 'confirmed', 'shipped', 'delivered', 'cancelled'];
    const currentIndex = statuses.indexOf(order.status);
    const nextStatus = statuses[currentIndex + 1] || order.status;
    
    if (confirm(`Change order status to "${nextStatus}"?`)) {
        order.status = nextStatus;
        localStorage.setItem('scs_orders', JSON.stringify(orders));
        renderAdminOrders();
        loadDashboardStats();
        showAdminToast(`Order status updated to ${nextStatus}`, 'success');
    }
}

// Admin Event Listeners
function initAdminEventListeners() {
    // Product Form Submit
    const productForm = document.getElementById('product-form');
    if (productForm) {
        productForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const formData = {
                name: document.getElementById('product-name').value,
                price: document.getElementById('product-price').value,
                originalPrice: document.getElementById('product-original-price').value,
                category: document.getElementById('product-category').value,
                image: document.getElementById('product-image').value,
                stock: document.getElementById('product-stock').value,
                badge: document.getElementById('product-badge').value,
                status: document.getElementById('product-status').value
            };
            
            if (adminState.editingProduct) {
                updateProduct(formData);
            } else {
                addProduct(formData);
            }
            
            closeModal('product-modal');
            productForm.reset();
        });
    }
    
    // Add Product Button
    const addProductBtn = document.getElementById('add-product-btn');
    if (addProductBtn) {
        addProductBtn.addEventListener('click', () => {
            adminState.editingProduct = null;
            document.querySelector('#product-modal .modal-header h3').textContent = 'Add New Product';
            document.getElementById('product-form').reset();
            openModal('product-modal');
        });
    }
}

// Modal Functions
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add('active');
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('active');
    }
}

// Show Admin Toast
function showAdminToast(message, type = 'success') {
    const container = document.querySelector('.toast-container') || createAdminToastContainer();
    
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

function createAdminToastContainer() {
    const container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
    return container;
}

// Format Price
function formatPrice(price) {
    return price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

// Initialize on DOM Load
document.addEventListener('DOMContentLoaded', () => {
    if (window.location.pathname.includes('admin.html')) {
        initAdminDashboard();
    }
});

// Export for global use
window.adminLogin = adminLogin;
window.adminLogout = adminLogout;
window.addProduct = addProduct;
window.editProduct = editProduct;
window.deleteProduct = deleteProduct;
window.updateOrderStatus = updateOrderStatus;
window.viewOrder = viewOrder;
window.openModal = openModal;
window.closeModal = closeModal;