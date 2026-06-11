// Hamburger Menu Toggle
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", () => {
        navLinks.classList.toggle("active");
    });

    // Close menu when a link is clicked
    document.querySelectorAll(".nav-links a").forEach(link => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("active");
        });
    });
}

// Close menu when clicking outside
document.addEventListener("click", (e) => {
    if (navLinks && menuBtn && !navLinks.contains(e.target) && !menuBtn.contains(e.target)) {
        navLinks.classList.remove("active");
    }
});

// Search functionality
const searchBox = document.querySelector(".search-box");
if (searchBox) {
    const searchInput = searchBox.querySelector("input");
    const searchBtn = searchBox.querySelector("button");

    searchBtn.addEventListener("click", () => {
        const query = searchInput.value.trim().toLowerCase();
        if (query) {
            // Store search query and redirect to products page
            localStorage.setItem('searchQuery', query);
            window.location.href = 'products.html';
        }
    });

    searchInput.addEventListener("keypress", (e) => {
        if (e.key === "Enter") {
            const query = searchInput.value.trim().toLowerCase();
            if (query) {
                localStorage.setItem('searchQuery', query);
                window.location.href = 'products.html';
            }
        }
    });
}

// Cart badge update
function updateCartBadge() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    
    let badge = document.querySelector('.cart-badge');
    if (!badge && totalItems > 0) {
        badge = document.createElement('span');
        badge.className = 'cart-badge';
        badge.style.cssText = `
            position: absolute;
            top: -8px;
            right: -8px;
            background: #ff4757;
            color: white;
            border-radius: 50%;
            width: 20px;
            height: 20px;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 0.75rem;
            font-weight: bold;
        `;
        const cartLink = document.querySelector('a[href="cart.html"]');
        if (cartLink) {
            cartLink.style.position = 'relative';
            cartLink.appendChild(badge);
        }
    }
    
    if (badge) {
        badge.textContent = totalItems;
        if (totalItems === 0) {
            badge.remove();
        }
    }
}

// Update badge on page load
updateCartBadge();

// Listen for cart changes
window.addEventListener('storage', updateCartBadge);