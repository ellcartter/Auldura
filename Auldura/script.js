// Smooth scrolling for navigation links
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

// Navbar background change on scroll
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(0, 0, 0, 0.95)';
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.3)';
    } else {
        navbar.style.background = 'rgba(0, 0, 0, 0.9)';
        navbar.style.boxShadow = 'none';
    }
});

// Intersection Observer for product sections appearing one by one
const observerOptions = {
    threshold: 0.3,
    rootMargin: '0px 0px -100px 0px'
};

const productObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            
            // Add staggered animation for content
            const productName = entry.target.querySelector('.product-name');
            const productDescription = entry.target.querySelector('.product-description');
            const productNotes = entry.target.querySelector('.product-notes');
            
            if (productName) {
                setTimeout(() => {
                    productName.style.opacity = '1';
                    productName.style.transform = 'translateX(0)';
                }, 200);
            }
            
            if (productDescription) {
                setTimeout(() => {
                    productDescription.style.opacity = '1';
                    productDescription.style.transform = 'translateX(0)';
                }, 400);
            }
            
            if (productNotes) {
                setTimeout(() => {
                    productNotes.style.opacity = '1';
                    productNotes.style.transform = 'translateX(0)';
                }, 600);
            }
        }
    });
}, observerOptions);

// Observe all product sections
document.querySelectorAll('.product-section').forEach(section => {
    // Set initial states for staggered animation
    const productName = section.querySelector('.product-name');
    const productDescription = section.querySelector('.product-description');
    const productNotes = section.querySelector('.product-notes');
    
    if (productName) {
        productName.style.opacity = '0';
        productName.style.transform = 'translateX(-50px)';
        productName.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
    }
    
    if (productDescription) {
        productDescription.style.opacity = '0';
        productDescription.style.transform = 'translateX(-50px)';
        productDescription.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
    }
    
    if (productNotes) {
        productNotes.style.opacity = '0';
        productNotes.style.transform = 'translateX(-50px)';
        productNotes.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
    }
    
    productObserver.observe(section);
});

// Parallax effect for hero section
window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    if (hero) {
        hero.style.transform = `translateY(${scrolled * 0.3}px)`;
    }
});

// Add loading animation for images (handle cached images too)
document.querySelectorAll('img').forEach(img => {
    console.log('Processing image:', img.src, 'Complete:', img.complete, 'Natural width:', img.naturalWidth);
    
    // Force image to be visible immediately
    img.style.opacity = '1';
    img.style.visibility = 'visible';
    img.style.display = 'block';
    img.style.transition = 'opacity 0.8s ease';
    
    // Add a fallback timeout to ensure images are visible
    setTimeout(() => {
        if (img.style.opacity !== '1') {
            console.log('Forcing image visibility after timeout:', img.src);
            img.style.opacity = '1';
            img.style.visibility = 'visible';
        }
    }, 1000);
    
    // Only add fade-in effect for images that haven't loaded yet
    if (!img.complete || img.naturalWidth === 0) {
        console.log('Image not loaded yet:', img.src);
        img.style.opacity = '0';
        const revealImage = () => {
            console.log('Revealing image:', img.src);
            img.style.opacity = '1';
        };
        img.addEventListener('load', revealImage, { once: true });
        img.addEventListener('error', (e) => {
            console.error('Image failed to load:', img.src, e);
            revealImage(); // Still reveal to show fallback
        }, { once: true });
    } else {
        console.log('Image already loaded:', img.src);
    }
});

// Form submission handling
const contactForm = document.querySelector('.contact-form form');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const name = this.querySelector('input[type="text"]').value;
        const email = this.querySelector('input[type="email"]').value;
        const message = this.querySelector('textarea').value;
        
        // Simple validation
        if (!name || !email || !message) {
            showNotification('Please fill in all fields', 'error');
            return;
        }
        
        if (!isValidEmail(email)) {
            showNotification('Please enter a valid email address', 'error');
            return;
        }
        
        // Simulate form submission
        showNotification('Thank you for your message. We will get back to you soon.', 'success');
        this.reset();
    });
}

// Email validation function
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Notification system
function showNotification(message, type) {
    // Remove existing notifications
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <span class="notification-message">${message}</span>
            <button class="notification-close">&times;</button>
        </div>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#4CAF50' : '#f44336'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 15px;
        box-shadow: 0 8px 30px rgba(0, 0, 0, 0.3);
        z-index: 10000;
        transform: translateX(400px);
        transition: transform 0.4s ease;
        max-width: 400px;
        font-family: 'Cormorant Garamond', serif;
    `;
    
    // Add to page
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Auto remove after 6 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(400px)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 400);
    }, 6000);
    
    // Close button functionality
    notification.querySelector('.notification-close').addEventListener('click', () => {
        notification.style.transform = 'translateX(400px)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 400);
    });
}

// Add CSS for notifications
const notificationStyles = document.createElement('style');
notificationStyles.textContent = `
    .notification-content {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 1rem;
    }
    
    .notification-close {
        background: none;
        border: none;
        color: white;
        font-size: 1.5rem;
        cursor: pointer;
        padding: 0;
        line-height: 1;
        transition: opacity 0.3s ease;
    }
    
    .notification-close:hover {
        opacity: 0.8;
    }
    
    .notification-message {
        flex: 1;
        font-size: 1rem;
    }
`;
document.head.appendChild(notificationStyles);

// Smooth scroll to top functionality
window.addEventListener('scroll', function() {
    if (window.pageYOffset > 300) {
        if (!document.querySelector('.scroll-to-top')) {
            const scrollButton = document.createElement('button');
            scrollButton.className = 'scroll-to-top';
            scrollButton.innerHTML = '<i class="fas fa-chevron-up"></i>';
            scrollButton.style.cssText = `
                position: fixed;
                bottom: 30px;
                right: 30px;
                width: 50px;
                height: 50px;
                background: linear-gradient(45deg, #d4af37, #b8860b);
                color: #0a0a0a;
                border: none;
                border-radius: 50%;
                cursor: pointer;
                font-size: 1.2rem;
                z-index: 1000;
                opacity: 0;
                transform: translateY(20px);
                transition: all 0.3s ease;
                box-shadow: 0 5px 20px rgba(212, 175, 55, 0.3);
            `;
            
            scrollButton.addEventListener('click', () => {
                window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                });
            });
            
            document.body.appendChild(scrollButton);
            
            // Animate in
            setTimeout(() => {
                scrollButton.style.opacity = '1';
                scrollButton.style.transform = 'translateY(0)';
            }, 100);
        }
    } else {
        const scrollButton = document.querySelector('.scroll-to-top');
        if (scrollButton) {
            scrollButton.style.opacity = '0';
            scrollButton.style.transform = 'translateY(20px)';
            setTimeout(() => {
                if (scrollButton.parentNode) {
                    scrollButton.remove();
                }
            }, 300);
        }
    }
});

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    // Add a subtle entrance animation to the hero content
    const heroContent = document.querySelector('.hero-content');
    if (heroContent) {
        heroContent.style.opacity = '0';
        heroContent.style.transform = 'translateY(50px)';
        heroContent.style.transition = 'opacity 1.5s ease, transform 1.5s ease';
        
        setTimeout(() => {
            heroContent.style.opacity = '1';
            heroContent.style.transform = 'translateY(0)';
        }, 500);
    }
    
    // Add hover effect to CTA button
    const ctaButton = document.querySelector('.cta-button');
    if (ctaButton) {
        ctaButton.addEventListener('mouseenter', function() {
            this.style.background = 'linear-gradient(45deg, #b8860b, #d4af37)';
        });
        
        ctaButton.addEventListener('mouseleave', function() {
            this.style.background = 'linear-gradient(45deg, #d4af37, #b8860b)';
        });
    }
    
    // Add hover effects to product images
    document.querySelectorAll('.product-image').forEach(imageContainer => {
        imageContainer.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.02)';
            this.style.boxShadow = '0 40px 100px rgba(0, 0, 0, 0.6)';
        });
        
        imageContainer.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
            this.style.boxShadow = '0 30px 80px rgba(0, 0, 0, 0.5)';
        });
    });
    
    // Add smooth reveal effect for product notes
    document.querySelectorAll('.note').forEach(note => {
        note.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-3px) scale(1.05)';
            this.style.boxShadow = '0 8px 25px rgba(212, 175, 55, 0.3)';
        });
        
        note.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
            this.style.boxShadow = 'none';
        });
    });
});

// Add keyboard navigation support
document.addEventListener('keydown', function(e) {
    if (e.key === 'ArrowDown' || e.key === 'PageDown') {
        e.preventDefault();
        const currentSection = getCurrentSection();
        if (currentSection && currentSection.nextElementSibling) {
            currentSection.nextElementSibling.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    }
    
    if (e.key === 'ArrowUp' || e.key === 'PageUp') {
        e.preventDefault();
        const currentSection = getCurrentSection();
        if (currentSection && currentSection.previousElementSibling) {
            currentSection.previousElementSibling.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    }
    
    if (e.key === 'Home') {
        e.preventDefault();
        document.querySelector('#home').scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
    
    if (e.key === 'End') {
        e.preventDefault();
        document.querySelector('.footer').scrollIntoView({
            behavior: 'smooth',
            block: 'end'
        });
    }
});

function getCurrentSection() {
    const sections = document.querySelectorAll('section, .product-section');
    let currentSection = null;
    
    sections.forEach(section => {
        const rect = section.getBoundingClientRect();
        if (rect.top <= window.innerHeight / 2 && rect.bottom >= window.innerHeight / 2) {
            currentSection = section;
        }
    });
    
    return currentSection;
} 