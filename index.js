
// Initialize cart functionality
document.addEventListener('DOMContentLoaded', () => {
    // Cart counter
    const cartCount = localStorage.getItem('cartCount') || 0;
    document.querySelectorAll('.cart-count').forEach(el => {
        el.textContent = cartCount;
    });

    // Mobile menu toggle
    const mobileMenuButton = document.getElementById('mobile-menu-button');
    const mobileMenu = document.getElementById('mobile-menu');
    
    if (mobileMenuButton && mobileMenu) {
        mobileMenuButton.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
        });
    }
});

// Product search functionality
function searchProducts() {
    const searchInput = document.getElementById('search-input');
    const searchTerm = searchInput.value.toLowerCase();
    console.log(`Searching for: ${searchTerm}`);
    // In a real app, this would filter products or make an API call
}

// Newsletter subscription
function subscribeNewsletter() {
    const emailInput = document.getElementById('newsletter-email');
    const email = emailInput.value;
    
    if (email && email.includes('@')) {
        alert(`Thanks for subscribing with ${email}!`);
        emailInput.value = '';
    } else {
        alert('Please enter a valid email address.');
    }
}