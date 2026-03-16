// ===== WOLF MAKINA - APPLE-GRADE ANIMATIONS =====

document.addEventListener('DOMContentLoaded', () => {
    // Register GSAP ScrollTrigger
    gsap.registerPlugin(ScrollTrigger);

    // Refresh ScrollTrigger to ensure positions are correct after layout changes
    ScrollTrigger.refresh();

    // ===== HERO ANIMATIONS =====
    const heroTimeline = gsap.timeline();

    heroTimeline.from('.hero-title', {
        opacity: 0,
        y: 60,
        duration: 1.2,
        delay: 0.3,
        ease: 'power3.out'
    })
        .from('.hero-tagline', {
            opacity: 0,
            y: 30,
            duration: 1,
            ease: 'power3.out'
        }, "-=0.8")
        .from('.hero-scroll-indicator', {
            opacity: 0,
            duration: 1,
            ease: 'power2.out'
        }, "-=0.5");

    // ===== GENERIC FADE-UP ANIMATION FOR SECTIONS =====
    // This handles Title, Subtitle, and Content blocks more reliably
    const fadeUpElements = document.querySelectorAll('.statement-title, .statement-subtitle, .power-title, .power-description, .precision-title, .section-title, .section-desc');

    fadeUpElements.forEach(el => {
        gsap.from(el, {
            scrollTrigger: {
                trigger: el,
                start: 'top 85%', // Trigger slightly earlier
                toggleActions: 'play none none reverse'
            },
            opacity: 0,
            y: 50,
            duration: 0.8,
            ease: 'power3.out'
        });
    });

    // ===== POWER STATS =====
    gsap.from('.stat-item', {
        scrollTrigger: {
            trigger: '.power-stats',
            start: 'top 85%',
            toggleActions: 'play none none reverse'
        },
        opacity: 0,
        y: 40,
        duration: 0.8,
        stagger: 0.2,
        ease: 'power2.out'
    });

    // ===== MODELS CARDS =====
    gsap.from('.model-card', {
        scrollTrigger: {
            trigger: '.models-grid',
            start: 'top 80%',
            toggleActions: 'play none none reverse'
        },
        opacity: 0,
        y: 60,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power2.out'
    });

    // ===== WHY WOLF ITEMS (Both Statement Grid & Why Section Grid) =====
    const whyItems = document.querySelectorAll('.why-item');
    if (whyItems.length > 0) {
        gsap.from(whyItems, {
            scrollTrigger: {
                trigger: whyItems[0].closest('.why-grid'), // Use the container as trigger logic
                start: 'top 85%',
                toggleActions: 'play none none reverse'
            },
            opacity: 0,
            y: 40,
            duration: 0.6,
            stagger: 0.1,
            ease: 'power2.out'
        });
    }

    // ===== PRECISION FEATURES =====
    gsap.from('.precision-item', {
        scrollTrigger: {
            trigger: '.precision-features',
            start: 'top 85%',
            toggleActions: 'play none none reverse'
        },
        opacity: 0,
        x: -30,
        duration: 0.6,
        stagger: 0.15,
        ease: 'power2.out'
    });

    // ===== CONTACT SECTION =====
    gsap.from('.contact-content', {
        scrollTrigger: {
            trigger: '.contact-section',
            start: 'top 75%',
            toggleActions: 'play none none reverse'
        },
        opacity: 0,
        y: 60,
        duration: 1,
        ease: 'power3.out'
    });

    // ===== HERO PARALLAX =====
    gsap.to(".hero-content", {
        yPercent: 50,
        ease: "none",
        scrollTrigger: {
            trigger: ".hero",
            start: "top top",
            end: "bottom top",
            scrub: true
        }
    });

    // ===== SMOOTH SCROLL & MOBILE MENU =====

    // Always transparent navbar logic (already in CSS usually, but good to ensure no js interference)

    // Smooth scroll
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                // Close mobile menu
                const navLinks = document.getElementById('navLinks');
                const mobileToggle = document.getElementById('mobileMenuToggle');
                if (navLinks && navLinks.classList.contains('active')) {
                    navLinks.classList.remove('active');
                    mobileToggle.classList.remove('active');
                }

                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Mobile Menu Toggle
    const mobileMenuToggle = document.getElementById('mobileMenuToggle');
    const navLinks = document.getElementById('navLinks');
    const navClose = document.getElementById('navClose');

    if (mobileMenuToggle && navLinks) {
        mobileMenuToggle.addEventListener('click', () => {
            mobileMenuToggle.classList.toggle('active');
            navLinks.classList.toggle('active');
        });
    }

    // Close button for mobile menu
    if (navClose && navLinks) {
        navClose.addEventListener('click', () => {
            navLinks.classList.remove('active');
            mobileMenuToggle.classList.remove('active');
        });
    }

    // Model Cards - Click to go to detail page
    const modelCards = document.querySelectorAll('.model-card');
    const modelLinks = {
        'agena': 'agena-140.html',
        'vega': 'vega-150.html',
        'lupus160': 'lupus-160.html',
        'lupus165': 'lupus-165.html',
        'orion170': 'orion-170.html',
        'orion175': 'orion-175.html'
    };

    modelCards.forEach(card => {
        card.addEventListener('click', () => {
            const modelType = card.getAttribute('data-model');
            if (modelLinks[modelType]) {
                window.location.href = modelLinks[modelType];
            }
        });
        // Add cursor pointer
        card.style.cursor = 'pointer';
    });

    console.log('🐺 Wolf Makina - Animations Refined & Loaded');
});
