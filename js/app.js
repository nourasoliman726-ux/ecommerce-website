// =============================================
// PRODUCT DATA
// =============================================
const products = [
    {
        id: 1,
        name: "Classic White Sneakers",
        price: 89.99,
        category: "footwear",
        rating: 4.5,
        image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400&h=300&fit=crop",
        description: "Comfortable and stylish white sneakers for everyday wear.",
        badge: "Best Seller"
    },
    {
        id: 2,
        name: "Wireless Bluetooth Headphones",
        price: 149.99,
        category: "electronics",
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=300&fit=crop",
        description: "Premium sound quality with active noise cancellation.",
        badge: "New"
    },
    {
        id: 3,
        name: "Leather Crossbody Bag",
        price: 59.99,
        category: "accessories",
        rating: 4.3,
        image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400&h=300&fit=crop",
        description: "Elegant genuine leather bag with adjustable strap.",
        badge: ""
    },
    {
        id: 4,
        name: "Slim Fit Denim Jacket",
        price: 79.99,
        category: "clothing",
        rating: 4.6,
        image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=300&fit=crop",
        description: "Trendy denim jacket perfect for layering.",
        badge: "Popular"
    },
    {
        id: 5,
        name: "Smart Watch Pro",
        price: 299.99,
        category: "electronics",
        rating: 4.7,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=300&fit=crop",
        description: "Advanced fitness tracking with heart rate monitor.",
        badge: "Hot"
    },
    {
        id: 6,
        name: "Cotton Crew Neck T-Shirt",
        price: 24.99,
        category: "clothing",
        rating: 4.2,
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=300&fit=crop",
        description: "Soft premium cotton t-shirt in classic fit.",
        badge: "Sale"
    },
    {
        id: 7,
        name: "Aviator Sunglasses",
        price: 45.99,
        category: "accessories",
        rating: 4.4,
        image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&h=300&fit=crop",
        description: "UV protection polarized aviator sunglasses.",
        badge: ""
    },
    {
        id: 8,
        name: "Running Sports Shoes",
        price: 119.99,
        category: "footwear",
        rating: 4.6,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=300&fit=crop",
        description: "Lightweight running shoes with superior cushioning.",
        badge: "New"
    },
    {
        id: 9,
        name: "Portable Bluetooth Speaker",
        price: 69.99,
        category: "electronics",
        rating: 4.5,
        image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&h=300&fit=crop",
        description: "Waterproof speaker with 360° immersive sound.",
        badge: ""
    },
    {
        id: 10,
        name: "Wool Blend Overcoat",
        price: 189.99,
        category: "clothing",
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1539533113208-f6df8cc8b543?w=400&h=300&fit=crop",
        description: "Premium wool blend overcoat for cold weather.",
        badge: "Premium"
    },
    {
        id: 11,
        name: "Minimalist Wrist Watch",
        price: 129.99,
        category: "accessories",
        rating: 4.7,
        image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=400&h=300&fit=crop",
        description: "Elegant minimalist watch with leather strap.",
        badge: "Best Seller"
    },
    {
        id: 12,
        name: "Canvas High-Top Sneakers",
        price: 64.99,
        category: "footwear",
        rating: 4.3,
        image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=400&h=300&fit=crop",
        description: "Classic canvas high-top sneakers for casual style.",
        badge: "Sale"
    }
];

// =============================================
// CART FUNCTIONS (localStorage)
// =============================================

function getCart() {
    const cart = localStorage.getItem('cart');
    return cart ? JSON.parse(cart) : [];
}

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    let cart = getCart();
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            category: product.category,
            quantity: 1
        });
    }

    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();

    // Button feedback
    const btn = document.querySelector(`[data-product-id="${productId}"]`);
    if (btn) {
        const originalHTML = btn.innerHTML;
        btn.innerHTML = '<i class="fas fa-check me-1"></i> Added!';
        btn.classList.add('added');
        btn.disabled = true;
        setTimeout(() => {
            btn.innerHTML = originalHTML;
            btn.classList.remove('added');
            btn.disabled = false;
        }, 1500);
    }

    // Toast notification
    showToast(product.name);
}

function updateCartCount() {
    const cart = getCart();
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.querySelectorAll('.cart-count').forEach(el => {
        el.textContent = totalItems;
        if (totalItems > 0) {
            el.classList.remove('d-none');
        }
    });
}

// =============================================
// PRODUCT CARD GENERATOR
// =============================================

function createProductCard(product) {
    const stars = generateStars(product.rating);
    const badgeHTML = product.badge
        ? `<span class="product-badge badge bg-danger">${product.badge}</span>`
        : '';

    const cart = getCart();
    const inCart = cart.find(item => item.id === product.id);
    const cartQtyText = inCart ? ` (${inCart.quantity} in cart)` : '';

    return `
        <div class="col-6 col-md-4 col-lg-3">
            <div class="card product-card shadow-sm h-100">
                <div class="product-img-wrapper">
                    ${badgeHTML}
                    <img src="${product.image}" alt="${product.name}" loading="lazy">
                </div>
                <div class="card-body d-flex flex-column">
                    <span class="badge bg-light text-dark mb-2 align-self-start">${product.category}</span>
                    <h6 class="card-title fw-bold mb-1">${product.name}</h6>
                    <p class="text-muted small mb-2 flex-grow-1">${product.description}</p>
                    <div class="star-rating small mb-2">${stars}
                        <span class="text-muted ms-1">(${product.rating})</span>
                    </div>
                    <div class="d-flex justify-content-between align-items-center mt-auto">
                        <span class="fs-5 fw-bold text-primary">$${product.price.toFixed(2)}</span>
                    </div>
                    <button class="btn btn-primary add-to-cart-btn mt-2 w-100"
                            data-product-id="${product.id}"
                            onclick="addToCart(${product.id})">
                        <i class="fas fa-cart-plus me-1"></i> Add to Cart${cartQtyText}
                    </button>
                </div>
            </div>
        </div>
    `;
}

function generateStars(rating) {
    let stars = '';
    const fullStars = Math.floor(rating);
    const hasHalf = rating % 1 >= 0.5;

    for (let i = 0; i < fullStars; i++) {
        stars += '<i class="fas fa-star"></i>';
    }
    if (hasHalf) {
        stars += '<i class="fas fa-star-half-alt"></i>';
    }
    const emptyStars = 5 - fullStars - (hasHalf ? 1 : 0);
    for (let i = 0; i < emptyStars; i++) {
        stars += '<i class="fas fa-star empty"></i>';
    }
    return stars;
}

// =============================================
// TOAST NOTIFICATION
// =============================================

function showToast(productName) {
    const toastEl = document.getElementById('cartToast');
    if (toastEl) {
        document.getElementById('toastMessage').textContent = `"${productName}" added to cart!`;
        const toast = new bootstrap.Toast(toastEl, { delay: 2500 });
        toast.show();
    }
}

// =============================================
// AUTH FUNCTIONS
// =============================================

function checkAuth() {
    const user = localStorage.getItem('loggedInUser');
    const currentPage = window.location.pathname.split('/').pop();

    if (!user && currentPage !== 'index.html' && currentPage !== '') {
        window.location.href = 'index.html';
    }
}

function displayGreeting() {
    const user = JSON.parse(localStorage.getItem('loggedInUser'));
    const greetingEl = document.getElementById('userGreeting');
    if (user && greetingEl) {
        const name = user.email.split('@')[0];
        greetingEl.innerHTML = `<i class="fas fa-user-circle me-1"></i> Hi, ${name}`;
    }
}

// =============================================
// LOGOUT
// =============================================

document.addEventListener('DOMContentLoaded', function () {
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function () {
            if (confirm('Are you sure you want to logout?')) {
                localStorage.removeItem('loggedInUser');
                window.location.href = 'index.html';
            }
        });
    }
});