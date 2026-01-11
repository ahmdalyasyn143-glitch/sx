// Mobile menu functionality
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Header scroll effect
window.addEventListener('scroll', () => {
    const header = document.querySelector('.header');
    if (window.scrollY > 100) {
        header.style.background = 'rgba(0, 33, 71, 0.98)';
        header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
    } else {
        header.style.background = 'rgba(0, 33, 71, 0.95)';
        header.style.boxShadow = 'none';
    }
});

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe service cards and other elements
document.querySelectorAll('.service-card, .contact-card, .about-text').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// Phone number formatting and click tracking
const phoneLinks = document.querySelectorAll('a[href^="tel:"]');
phoneLinks.forEach(link => {
    link.addEventListener('click', () => {
        // Track phone number clicks for analytics
        console.log('Phone number clicked:', link.href);
        
        // Optional: Send to analytics service
        // gtag('event', 'call', { 'event_category': 'engagement' });
    });
});

// WhatsApp link tracking
const whatsappLinks = document.querySelectorAll('a[href*="wa.me"]');
whatsappLinks.forEach(link => {
    link.addEventListener('click', () => {
        // Track WhatsApp clicks for analytics
        console.log('WhatsApp clicked:', link.href);
        
        // Optional: Send to analytics service
        // gtag('event', 'whatsapp_click', { 'event_category': 'engagement' });
    });
});

// Auto-hide mobile floating buttons when scrolling
let lastScrollY = window.scrollY;
const floatingButtons = document.querySelectorAll('.fixed-whatsapp, .fixed-call');

window.addEventListener('scroll', () => {
    if (window.innerWidth <= 768) {
        const currentScrollY = window.scrollY;
        
        floatingButtons.forEach(button => {
            if (currentScrollY > lastScrollY && currentScrollY > 100) {
                // Scrolling down - hide buttons
                button.style.transform = 'translateY(100px)';
                button.style.opacity = '0.7';
            } else {
                // Scrolling up - show buttons
                button.style.transform = 'translateY(0)';
                button.style.opacity = '1';
            }
        });
        
        lastScrollY = currentScrollY;
    }
});

// Emergency contact modal (optional enhancement)
function showEmergencyContact() {
    const modal = document.createElement('div');
    modal.className = 'emergency-modal';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h3>Emergency Car Towing - Dubai</h3>
                <h4>سحب السيارات الطارئ - دبي</h4>
                <button class="close-modal">&times;</button>
            </div>
            <div class="modal-body">
                <p><strong>24/7 Emergency Hotline:</strong></p>
                <a href="tel:+971581061588" class="emergency-number">0581061588</a>
                <div class="contact-options">
                    <a href="tel:+971581061588" class="btn btn-primary">
                        <i class="fas fa-phone"></i> Call Now
                    </a>
                    <a href="https://wa.me/971581061588" class="btn btn-whatsapp" target="_blank">
                        <i class="fab fa-whatsapp"></i> WhatsApp
                    </a>
                </div>
            </div>
        </div>
    `;
    
    // Add modal styles
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.8);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
    `;
    
    const modalContent = modal.querySelector('.modal-content');
    modalContent.style.cssText = `
        background: white;
        padding: 2rem;
        border-radius: 15px;
        text-align: center;
        max-width: 400px;
        width: 90%;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
    `;
    
    const emergencyNumber = modal.querySelector('.emergency-number');
    emergencyNumber.style.cssText = `
        display: block;
        font-size: 2rem;
        font-weight: bold;
        color: #25d366;
        text-decoration: none;
        margin: 1rem 0;
        direction: ltr;
    `;
    
    const contactOptions = modal.querySelector('.contact-options');
    contactOptions.style.cssText = `
        display: flex;
        gap: 1rem;
        justify-content: center;
        margin-top: 1.5rem;
        flex-wrap: wrap;
    `;
    
    document.body.appendChild(modal);
    
    // Close modal functionality
    modal.querySelector('.close-modal').addEventListener('click', () => {
        document.body.removeChild(modal);
    });
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            document.body.removeChild(modal);
        }
    });
}

// Service area detection based on user location (optional)
function detectUserLocation() {
    if ('geolocation' in navigator) {
        navigator.geolocation.getCurrentPosition(
            (position) => {
                const lat = position.coords.latitude;
                const lng = position.coords.longitude;
                
                // Dubai approximate coordinates: 25.2048° N, 55.2708° E
                const dubaiLat = 25.2048;
                const dubaiLng = 55.2708;
                
                // Calculate distance (simplified)
                const distance = Math.sqrt(
                    Math.pow(lat - dubaiLat, 2) + Math.pow(lng - dubaiLng, 2)
                );
                
                // If user is likely in Dubai area (within ~0.5 degrees)
                if (distance < 0.5) {
                    console.log('User detected in Dubai area - showing local service message');
                    // Could show a special message or offer
                }
            },
            (error) => {
                console.log('Geolocation not available or denied');
            }
        );
    }
}

// Initialize location detection when page loads
window.addEventListener('load', () => {
    detectUserLocation();
});

// Form validation (if contact form is added later)
function validateForm(form) {
    const requiredFields = form.querySelectorAll('[required]');
    let isValid = true;
    
    requiredFields.forEach(field => {
        if (!field.value.trim()) {
            isValid = false;
            field.style.borderColor = '#ff6b35';
        } else {
            field.style.borderColor = '#ddd';
        }
    });
    
    return isValid;
}

// Language toggle functionality (if needed for future enhancement)
function toggleLanguage() {
    const englishElements = document.querySelectorAll('.english');
    const arabicElements = document.querySelectorAll('.arabic');
    
    // This would be enhanced with proper i18n implementation
    console.log('Language toggle clicked');
}

// SEO and performance optimizations
window.addEventListener('load', () => {
    // Lazy load images when they're added
    const images = document.querySelectorAll('img[data-src]');
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
});

// Emergency floating action button (alternative to fixed buttons)
function createEmergencyFAB() {
    const fab = document.createElement('div');
    fab.className = 'emergency-fab';
    fab.innerHTML = `
        <button class="fab-button">
            <i class="fas fa-exclamation-triangle"></i>
            <span>Emergency</span>
        </button>
        <div class="fab-menu">
            <a href="tel:+971581061588" class="fab-option">
                <i class="fas fa-phone"></i>
                <span>Call: 0581061588</span>
            </a>
            <a href="https://wa.me/971581061588" class="fab-option" target="_blank">
                <i class="fab fa-whatsapp"></i>
                <span>WhatsApp</span>
            </a>
        </div>
    `;
    
    // Add FAB styles and functionality here if needed
    // This is an alternative to the fixed buttons for better UX
}

// Analytics and performance tracking
function trackServiceViews() {
    const serviceCards = document.querySelectorAll('.service-card');
    
    const serviceObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const serviceName = entry.target.querySelector('h3 .english').textContent;
                console.log('Service viewed:', serviceName);
                
                // Optional: Send to analytics
                // gtag('event', 'service_view', {
                //     'event_category': 'services',
                //     'service_name': serviceName
                // });
            }
        });
    }, { threshold: 0.5 });
    
    serviceCards.forEach(card => serviceObserver.observe(card));
}

// Initialize service tracking
window.addEventListener('load', trackServiceViews);

// Dubai-specific features
function initializeDubaiFeatures() {
    // Add Dubai landmark references or location-specific content
    console.log('Dubai car towing service initialized');
    
    // Could add features like:
    // - Dubai traffic updates
    // - Local emergency numbers
    // - RTA regulations info
    // - Popular breakdown locations
}

// Error handling for external services
window.addEventListener('error', (e) => {
    console.log('Error detected:', e.message);
    // Could implement fallback functionality
});

// Initialize all features when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    initializeDubaiFeatures();
    console.log('Dubai Car Towing Service website loaded successfully');
});