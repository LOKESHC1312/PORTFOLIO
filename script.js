/* ════════════════════════════════════════════════════════════
   PORTFOLIO — Script
   Clean, organized, no heavy libraries
   ════════════════════════════════════════════════════════════ */

(function () {
    'use strict';

    /* ──────────────────────────────────────────
       0. ALWAYS START AT TOP ON PAGE LOAD
       ────────────────────────────────────────── */
    if ('scrollRestoration' in history) {
        history.scrollRestoration = 'manual';
    }

    // Clear any leftover hash so the browser doesn't jump to a section on refresh
    if (window.location.hash) {
        history.replaceState(null, '', window.location.pathname + window.location.search);
    }

    window.scrollTo(0, 0);

    /* ──────────────────────────────────────────
       1. DOM REFERENCES
       ────────────────────────────────────────── */
    const $ = (sel, ctx = document) => ctx.querySelector(sel);
    const $$ = (sel, ctx = document) => ctx.querySelectorAll(sel);

    const navbar     = $('#navbar');
    const hamburger  = $('#hamburger');
    const mobileMenu = $('#mobile-menu');

    /* ──────────────────────────────────────────
       2. MOBILE MENU
       ────────────────────────────────────────── */
    function toggleMenu() {
        const isOpen = mobileMenu.classList.toggle('open');
        hamburger.classList.toggle('open');
        hamburger.setAttribute('aria-expanded', isOpen);
        document.body.style.overflow = isOpen ? 'hidden' : '';
    }

    hamburger.addEventListener('click', toggleMenu);

    $$('.mobile-item').forEach(link => {
        link.addEventListener('click', () => {
            if (mobileMenu.classList.contains('open')) toggleMenu();
        });
    });

    /* ──────────────────────────────────────────
       3. NAVBAR — Scroll background
       ────────────────────────────────────────── */
    let lastScroll = 0;

    function handleNavbar() {
        const scrollY = window.scrollY;
        navbar.classList.toggle('scrolled', scrollY > 40);
        lastScroll = scrollY;
    }

    window.addEventListener('scroll', handleNavbar, { passive: true });
    handleNavbar(); // run once on load

    /* ──────────────────────────────────────────
       4. ACTIVE NAV STATE
       ────────────────────────────────────────── */
    const sections = $$('section[id]');
    const navItems = $$('.desktop-nav .nav-item');

    function updateActiveNav() {
        let current = '';
        const scrollPos = window.scrollY + 150;

        sections.forEach(section => {
            if (scrollPos >= section.offsetTop) {
                current = section.id;
            }
        });

        navItems.forEach(item => {
            item.classList.toggle('active', item.getAttribute('href') === `#${current}`);
        });
    }

    window.addEventListener('scroll', updateActiveNav, { passive: true });
    updateActiveNav();

    /* ──────────────────────────────────────────
       5. SCROLL REVEAL — IntersectionObserver
       ────────────────────────────────────────── */
    const revealEls = $$('.reveal-up');

    const revealObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    revealObserver.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    );

    revealEls.forEach(el => revealObserver.observe(el));

    /* ──────────────────────────────────────────
       6. HERO ROLE ROTATION
       Fade + slight vertical slide
       ────────────────────────────────────────── */
    const roleTrack = $('#role-track');
    const roles = ['GenAI Engineer', 'Python Developer', 'UI/UX Designer'];
    let roleIndex = 0;

    if (roleTrack) {
        const roleSpan = roleTrack.querySelector('.hero-role');

        setInterval(() => {
            // Fade out current
            roleSpan.classList.add('fade-out');

            setTimeout(() => {
                roleIndex = (roleIndex + 1) % roles.length;
                roleSpan.textContent = roles[roleIndex];

                // Prepare for fade-in from below
                roleSpan.classList.remove('fade-out');
                roleSpan.classList.add('fade-in');

                // Trigger reflow, then animate in
                void roleSpan.offsetWidth;
                roleSpan.classList.remove('fade-in');
            }, 450);
        }, 3000);
    }

    /* ──────────────────────────────────────────
       7. SMOOTH SCROLL for anchor links
       ────────────────────────────────────────── */
    $$('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const target = $(this.getAttribute('href'));
            if (!target) return;

            e.preventDefault();
            const offset = navbar.offsetHeight;
            const top = target.getBoundingClientRect().top + window.scrollY - offset;

            window.scrollTo({ top, behavior: 'smooth' });
        });
    });

})();

