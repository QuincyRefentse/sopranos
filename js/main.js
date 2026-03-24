// ===== CONFIGURATION =====
const CONFIG = {
    pubName: "The Red Lion",
    phone: "+442079460138",
    whatsapp: "+447700123456",
    email: "hello@theredlion.com",
    address: "42 High Street, London, UK"
};

// ===== FEATURED MENU DATA =====
const featuredMenu = [
    { name: "Signature Burger", description: "Angus beef, aged cheddar, caramelized onions", price: "£16.50", icon: "fa-burger" },
    { name: "Fish & Chips", description: "Beer-battered cod, triple-cooked chips", price: "£15.90", icon: "fa-fish" },
    { name: "Sunday Roast", description: "Slow-roasted beef, Yorkshire pudding", price: "£18.50", icon: "fa-utensils" }
];

// ===== EVENTS DATA =====
const upcomingEvents = [
    { date: "Friday, 8 PM", title: "Live Jazz Night", description: "Smooth jazz with The Riverside Trio" },
    { date: "Saturday, 3 PM", title: "Premier League Live", description: "Watch the big game on our 4K screens" },
    { date: "Sunday, 1 PM", title: "Sunday Roast Special", description: "2-for-1 on all roasts" }
];

// ===== TESTIMONIALS DATA =====
const testimonials = [
    { text: "Best pub in London! Amazing atmosphere and exceptional service.", author: "Sarah J.", rating: 5 },
    { text: "The Sunday roast is to die for. Will definitely be back!", author: "Michael T.", rating: 5 },
    { text: "Great selection of craft beers and friendly staff.", author: "Emma W.", rating: 4 }
];

// ===== INITIALIZE PAGE =====
document.addEventListener('DOMContentLoaded', function() {
    // Mobile menu toggle
    const mobileBtn = document.querySelector('.mobile-menu-btn');
    const navMenu = document.querySelector('.nav-menu');
    
    if (mobileBtn) {
        mobileBtn.addEventListener('click', () => {
            navMenu.classList.toggle('active');
        });
    }
    
    // Load featured menu
    loadFeaturedMenu();
    
    // Load events
    loadUpcomingEvents();
    
    // Load testimonials
    loadTestimonials();
    
    // Setup loyalty form
    setupLoyaltyForm();
    
    // Smooth scroll for anchor links
    setupSmoothScroll();
    
    // Track page view for analytics
    trackPageView();
});

// ===== LOAD FEATURED MENU =====
function loadFeaturedMenu() {
    const container = document.getElementById('featured-menu');
    if (!container) return;
    
    featuredMenu.forEach(item => {
        const card = document.createElement('div');
        card.className = 'menu-card';
        card.innerHTML = `
            <div class="menu-card-image">
                <i class="fas ${item.icon}"></i>
            </div>
            <div class="menu-card-content">
                <h3>${item.name}</h3>
                <p>${item.description}</p>
                <div class="menu-price">${item.price}</div>
            </div>
        `;
        container.appendChild(card);
    });
}

// ===== LOAD UPCOMING EVENTS =====
function loadUpcomingEvents() {
    const container = document.getElementById('upcoming-events');
    if (!container) return;
    
    upcomingEvents.forEach(event => {
        const card = document.createElement('div');
        card.className = 'event-card';
        card.innerHTML = `
            <div class="event-date">${event.date}</div>
            <h3>${event.title}</h3>
            <p>${event.description}</p>
            <a href="reservations.html" class="btn-link">Book a table →</a>
        `;
        container.appendChild(card);
    });
}

// ===== LOAD TESTIMONIALS =====
function loadTestimonials() {
    const container = document.getElementById('testimonials');
    if (!container) return;
    
    testimonials.forEach(testimonial => {
        const card = document.createElement('div');
        card.className = 'testimonial-card';
        const stars = '★'.repeat(testimonial.rating) + '☆'.repeat(5 - testimonial.rating);
        card.innerHTML = `
            <i class="fas fa-quote-left"></i>
            <p>"${testimonial.text}"</p>
            <div class="stars">${stars}</div>
            <strong>- ${testimonial.author}</strong>
        `;
        container.appendChild(card);
    });
}

// ===== LOYALTY FORM =====
function setupLoyaltyForm() {
    const form = document.getElementById('loyalty-form');
    if (!form) return;
    
    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const name = form.querySelector('input[type="text"]').value;
        const email = form.querySelector('input[type="email"]').value;
        const phone = form.querySelector('input[type="tel"]').value;
        
        // Store in localStorage for demo (would be API call in production)
        const loyaltyMembers = JSON.parse(localStorage.getItem('loyalty_members') || '[]');
        loyaltyMembers.push({ name, email, phone, date: new Date().toISOString() });
        localStorage.setItem('loyalty_members', JSON.stringify(loyaltyMembers));
        
        // Show success message
        showNotification('Welcome to The Pride! Check your email for your welcome offer.', 'success');
        form.reset();
        
        // Track conversion for analytics
        if (typeof gtag !== 'undefined') {
            gtag('event', 'loyalty_signup', { event_category: 'engagement' });
        }
    });
}

// ===== NOTIFICATION SYSTEM =====
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-info-circle'}"></i>
        <span>${message}</span>
    `;
    notification.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background: ${type === 'success' ? '#c41e3a' : '#343a40'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        z-index: 10000;
        animation: slideIn 0.3s ease;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// ===== WHATSAPP INTEGRATION =====
window.openWhatsApp = function() {
    const message = encodeURIComponent("Hello! I'd like to make a reservation or inquire about your pub.");
    window.open(`https://wa.me/${CONFIG.whatsapp.replace(/[^0-9]/g, '')}?text=${message}`, '_blank');
    
    // Track WhatsApp click
    if (typeof gtag !== 'undefined') {
        gtag('event', 'whatsapp_click', { event_category: 'contact' });
    }
};

// ===== SMOOTH SCROLL =====
function setupSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
}

// ===== ANALYTICS TRACKING =====
function trackPageView() {
    // Page view tracking for future analytics integration
    const pageData = {
        page: window.location.pathname,
        timestamp: new Date().toISOString(),
        referrer: document.referrer
    };
    
    // Store in localStorage for demo analytics
    const analytics = JSON.parse(localStorage.getItem('page_views') || '[]');
    analytics.push(pageData);
    localStorage.setItem('page_views', JSON.stringify(analytics.slice(-100))); // Keep last 100
}

// ===== RESERVATION SYSTEM =====
window.bookTable = function(formData) {
    // Demo reservation storage
    const reservations = JSON.parse(localStorage.getItem('reservations') || '[]');
    reservations.push({
        ...formData,
        id: Date.now(),
        timestamp: new Date().toISOString(),
        status: 'pending'
    });
    localStorage.setItem('reservations', JSON.stringify(reservations));
    
    // Send WhatsApp notification (simulated)
    console.log('Reservation received:', formData);
    
    return { success: true, message: 'Booking request received! We\'ll confirm shortly.' };
};

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
    .btn-link {
        display: inline-block;
        margin-top: 1rem;
        color: #c41e3a;
        text-decoration: none;
        font-weight: 600;
    }
    .stars {
        color: #ffc107;
        margin: 0.5rem 0;
        letter-spacing: 2px;
    }
`;
document.head.appendChild(style);