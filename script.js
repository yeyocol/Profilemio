// ============================================
// ROTATING TEXT IN HERO
// ============================================
function initRotatingText() {
    const rotatingElement = document.querySelector('.rotating-text');
    if (!rotatingElement) return;

    const words = JSON.parse(rotatingElement.dataset.words);
    let currentIndex = 0;

    function rotateText() {
        rotatingElement.style.opacity = '0';

        setTimeout(() => {
            currentIndex = (currentIndex + 1) % words.length;
            rotatingElement.textContent = words[currentIndex];
            rotatingElement.style.opacity = '1';
        }, 300);
    }

    // Rotate every 3 seconds
    setInterval(rotateText, 3000);
}

// ============================================
// NAVBAR SCROLL EFFECT
// ============================================
function initNavbarScroll() {
    const navbar = document.getElementById('navbar');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

// ============================================
// MOBILE NAVIGATION TOGGLE
// ============================================
function initMobileNav() {
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');

    if (!navToggle || !navMenu) return;

    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        navToggle.classList.toggle('active');
    });

    // Close menu when clicking on a link
    const navLinks = navMenu.querySelectorAll('a');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            navToggle.classList.remove('active');
        });
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!navToggle.contains(e.target) && !navMenu.contains(e.target)) {
            navMenu.classList.remove('active');
            navToggle.classList.remove('active');
        }
    });
}

// ============================================
// SMOOTH SCROLL FOR ANCHOR LINKS
// ============================================
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');

            // Don't prevent default for empty anchors
            if (href === '#' || href === '') return;

            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();

                const offsetTop = target.offsetTop - 80; // Account for fixed navbar

                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ============================================
// FAQ ACCORDION
// ============================================
function initFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');

        question.addEventListener('click', () => {
            const isActive = item.classList.contains('active');

            // Close all other items
            faqItems.forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.classList.remove('active');
                }
            });

            // Toggle current item
            if (isActive) {
                item.classList.remove('active');
            } else {
                item.classList.add('active');
            }
        });
    });
}

// ============================================
// COUNTER ANIMATION FOR STATS
// ============================================
function initCounters() {
    const counters = document.querySelectorAll('.stat-number');
    const observerOptions = {
        threshold: 0.5,
        rootMargin: '0px'
    };

    const animateCounter = (counter) => {
        const target = parseInt(counter.dataset.target);
        const duration = 2000; // 2 seconds
        const increment = target / (duration / 16); // 60fps
        let current = 0;

        const updateCounter = () => {
            current += increment;

            if (current < target) {
                counter.textContent = Math.floor(current);
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target;
            }
        };

        updateCounter();
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.dataset.animated) {
                animateCounter(entry.target);
                entry.target.dataset.animated = 'true';
            }
        });
    }, observerOptions);

    counters.forEach(counter => {
        counter.textContent = '0';
        observer.observe(counter);
    });
}

// ============================================
// SCROLL REVEAL ANIMATIONS
// ============================================
function initScrollReveal() {
    const revealElements = document.querySelectorAll(`
        .problem-card,
        .loss-card,
        .diff-card,
        .service-card,
        .approach-item,
        .faq-item
    `);

    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.classList.add('fade-in', 'visible');
                }, index * 50); // Stagger animation
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    revealElements.forEach(element => {
        element.classList.add('fade-in');
        observer.observe(element);
    });
}

// ============================================
// LAZY LOADING OPTIMIZATION
// ============================================
function initLazyLoad() {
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
}

// ============================================
// PARALLAX EFFECT ON HERO
// ============================================
function initParallax() {
    const hero = document.querySelector('.hero');
    if (!hero) return;

    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const heroHeight = hero.offsetHeight;

        if (scrolled < heroHeight) {
            hero.style.transform = `translateY(${scrolled * 0.5}px)`;
            hero.style.opacity = 1 - (scrolled / heroHeight) * 0.5;
        }
    });
}

// ============================================
// PERFORMANCE MONITORING
// ============================================
function initPerformanceMonitoring() {
    // Log page load performance
    window.addEventListener('load', () => {
        if ('performance' in window) {
            const perfData = window.performance.timing;
            const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
            console.log(`Page Load Time: ${pageLoadTime}ms`);
        }
    });
}

// ============================================
// ENHANCED MOBILE NAVIGATION STYLES
// ============================================
function addMobileNavStyles() {
    const style = document.createElement('style');
    style.textContent = `
        @media (max-width: 767px) {
            .nav-menu {
                position: fixed;
                top: 60px;
                left: 0;
                right: 0;
                background: rgba(255, 255, 255, 0.98);
                backdrop-filter: blur(10px);
                flex-direction: column;
                padding: 2rem;
                box-shadow: 0 10px 30px rgba(0, 0, 0, 0.15);
                transform: translateY(-100%);
                opacity: 0;
                pointer-events: none;
                transition: all 0.3s ease;
            }

            .nav-menu.active {
                display: flex;
                transform: translateY(0);
                opacity: 1;
                pointer-events: all;
            }

            .nav-menu li {
                margin: 0.5rem 0;
            }

            .nav-toggle.active span:nth-child(1) {
                transform: rotate(45deg) translate(5px, 5px);
            }

            .nav-toggle.active span:nth-child(2) {
                opacity: 0;
            }

            .nav-toggle.active span:nth-child(3) {
                transform: rotate(-45deg) translate(7px, -7px);
            }
        }
    `;
    document.head.appendChild(style);
}

// ============================================
// FORM VALIDATION (IF NEEDED)
// ============================================
function initFormValidation() {
    const forms = document.querySelectorAll('form');

    forms.forEach(form => {
        form.addEventListener('submit', (e) => {
            e.preventDefault();

            // Add your form validation logic here
            const formData = new FormData(form);

            // Example: Log form data
            for (let [key, value] of formData.entries()) {
                console.log(key, value);
            }

            // Add success message or redirect
            alert('Formulario enviado con éxito!');
        });
    });
}

// ============================================
// BRANDS CAROUSEL AUTO-SCROLL
// ============================================
function initBrandsCarousel() {
    const carousel = document.querySelector('.brands-carousel');
    if (!carousel) return;

    let scrollPosition = 0;
    const scrollSpeed = 0.5;
    let isHovered = false;

    carousel.addEventListener('mouseenter', () => {
        isHovered = true;
    });

    carousel.addEventListener('mouseleave', () => {
        isHovered = false;
    });

    // Disable auto-scroll for now as it might be distracting
    // You can enable this if needed
    /*
    function autoScroll() {
        if (!isHovered && carousel.scrollWidth > carousel.clientWidth) {
            scrollPosition += scrollSpeed;

            if (scrollPosition >= carousel.scrollWidth - carousel.clientWidth) {
                scrollPosition = 0;
            }

            carousel.scrollLeft = scrollPosition;
        }

        requestAnimationFrame(autoScroll);
    }

    autoScroll();
    */
}

// ============================================
// ANALYTICS TRACKING (Optional)
// ============================================
function initAnalytics() {
    // Track button clicks
    const ctaButtons = document.querySelectorAll('.btn-primary, .btn-secondary');

    ctaButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            const buttonText = e.target.textContent.trim();

            // Send to analytics
            if (typeof gtag !== 'undefined') {
                gtag('event', 'cta_click', {
                    'event_category': 'engagement',
                    'event_label': buttonText
                });
            }

            console.log('CTA clicked:', buttonText);
        });
    });

    // Track section views
    const sections = document.querySelectorAll('section[id]');

    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const sectionId = entry.target.id;

                if (typeof gtag !== 'undefined') {
                    gtag('event', 'section_view', {
                        'event_category': 'engagement',
                        'event_label': sectionId
                    });
                }

                console.log('Section viewed:', sectionId);
            }
        });
    }, { threshold: 0.5 });

    sections.forEach(section => sectionObserver.observe(section));
}

// ============================================
// WHATSAPP LINK ENHANCEMENT
// ============================================
function enhanceWhatsAppLinks() {
    const whatsappLinks = document.querySelectorAll('a[href*="wa.me"]');

    whatsappLinks.forEach(link => {
        link.addEventListener('click', () => {
            console.log('WhatsApp link clicked');

            // Track in analytics if available
            if (typeof gtag !== 'undefined') {
                gtag('event', 'whatsapp_click', {
                    'event_category': 'contact',
                    'event_label': 'WhatsApp Contact'
                });
            }
        });
    });
}

// ============================================
// EMAIL LINK ENHANCEMENT
// ============================================
function enhanceEmailLinks() {
    const emailLinks = document.querySelectorAll('a[href^="mailto:"]');

    emailLinks.forEach(link => {
        link.addEventListener('click', () => {
            console.log('Email link clicked');

            // Track in analytics if available
            if (typeof gtag !== 'undefined') {
                gtag('event', 'email_click', {
                    'event_category': 'contact',
                    'event_label': 'Email Contact'
                });
            }
        });
    });
}

// ============================================
// ACCESSIBILITY ENHANCEMENTS
// ============================================
function initAccessibility() {
    // Add skip to main content link
    const skipLink = document.createElement('a');
    skipLink.href = '#hero';
    skipLink.textContent = 'Saltar al contenido principal';
    skipLink.className = 'skip-link';
    skipLink.style.cssText = `
        position: absolute;
        top: -40px;
        left: 0;
        background: var(--color-primary);
        color: white;
        padding: 8px;
        text-decoration: none;
        z-index: 100;
    `;

    skipLink.addEventListener('focus', () => {
        skipLink.style.top = '0';
    });

    skipLink.addEventListener('blur', () => {
        skipLink.style.top = '-40px';
    });

    document.body.insertBefore(skipLink, document.body.firstChild);

    // Ensure all interactive elements have proper focus states
    const interactiveElements = document.querySelectorAll('a, button, input, textarea, select');
    interactiveElements.forEach(element => {
        if (!element.getAttribute('tabindex')) {
            element.setAttribute('tabindex', '0');
        }
    });
}

// ============================================
// DARK MODE DETECTION (Optional Future Enhancement)
// ============================================
function detectDarkMode() {
    // Check if user prefers dark mode
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
        console.log('User prefers dark mode');
        // You can add dark mode styles here if needed in the future
    }

    // Listen for changes
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', e => {
        console.log('Color scheme changed to:', e.matches ? 'dark' : 'light');
    });
}

// ============================================
// INITIALIZE ALL FUNCTIONS
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    console.log('Sergio Duarte Landing Page - Initializing...');

    // Core functionality
    initRotatingText();
    initNavbarScroll();
    initMobileNav();
    initSmoothScroll();
    initFAQ();
    initCounters();
    initScrollReveal();

    // Enhancements
    addMobileNavStyles();
    initLazyLoad();
    initBrandsCarousel();
    initAccessibility();

    // Analytics & tracking
    initAnalytics();
    enhanceWhatsAppLinks();
    enhanceEmailLinks();

    // Optional enhancements
    // initParallax(); // Disabled by default for performance
    detectDarkMode();

    // Performance monitoring (development only)
    if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
        initPerformanceMonitoring();
    }

    console.log('Sergio Duarte Landing Page - Initialized successfully!');
});

// ============================================
// PAGE VISIBILITY API - PAUSE ANIMATIONS WHEN TAB IS HIDDEN
// ============================================
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        console.log('Page hidden - pausing animations');
        // Pause animations when page is not visible
    } else {
        console.log('Page visible - resuming animations');
        // Resume animations when page becomes visible
    }
});

// ============================================
// ERROR HANDLING
// ============================================
window.addEventListener('error', (e) => {
    console.error('JavaScript Error:', e.message, 'at', e.filename, ':', e.lineno);
});

// ============================================
// RESIZE HANDLER WITH DEBOUNCE
// ============================================
let resizeTimer;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
        console.log('Window resized to:', window.innerWidth, 'x', window.innerHeight);
        // Add any resize-specific logic here
    }, 250);
});

// ============================================
// EXPORT FOR TESTING (if using modules)
// ============================================
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        initRotatingText,
        initNavbarScroll,
        initMobileNav,
        initSmoothScroll,
        initFAQ,
        initCounters,
        initScrollReveal
    };
}
