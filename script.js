// ── Scroll Reveal Animations ──
document.addEventListener('DOMContentLoaded', () => {
    // Add reveal classes to elements
    const revealSelectors = [
        '.hero-content', '.hero-image',
        '.benefits-header', '.pricing-header', '.process-header',
        '.benefit-card', '.process-step', '.price-card',
        '.contact-info', '.contact-form-wrap'
    ];

    revealSelectors.forEach(selector => {
        document.querySelectorAll(selector).forEach((el, i) => {
            el.classList.add('reveal');
            if (i > 0 && i < 4) el.classList.add(`reveal-delay-${i}`);
        });
    });

    // Intersection Observer for reveals
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

    // ── Mobile Menu Toggle ──
    const toggle = document.getElementById('mobileToggle');
    const menu = document.getElementById('mobileMenu');
    if (toggle && menu) {
        toggle.addEventListener('click', () => {
            menu.classList.toggle('active');
            const spans = toggle.querySelectorAll('span');
            if (menu.classList.contains('active')) {
                spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
                spans[1].style.opacity = '0';
                spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
            } else {
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
        });
        // Close on link click
        menu.querySelectorAll('a').forEach(a => {
            a.addEventListener('click', () => {
                menu.classList.remove('active');
                const spans = toggle.querySelectorAll('span');
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            });
        });
    }

    // ── Smooth scroll for anchor links ──
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener('click', (e) => {
            const id = link.getAttribute('href');
            if (id === '#') return;
            const target = document.querySelector(id);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

    // ── Header background on scroll ──
    const header = document.getElementById('header');
    if (header) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 60) {
                header.style.boxShadow = '0 2px 20px rgba(0,0,0,0.06)';
            } else {
                header.style.boxShadow = 'none';
            }
        });
    }

    // ── Card video hover ──
    document.querySelectorAll('.benefit-card.has-video').forEach(card => {
        const video = card.querySelector('.card-video');
        if (!video) return;
        card.addEventListener('mouseenter', () => { video.play(); });
        card.addEventListener('mouseleave', () => { video.pause(); video.currentTime = 0; });
    });

    // ── Contact Form ──
    const form = document.getElementById('contactForm');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = form.querySelector('button[type="submit"]');
            const origText = btn.textContent;
            btn.textContent = '✓ Ziņa nosūtīta!';
            btn.style.background = '#C9A84C';
            btn.style.borderColor = '#C9A84C';
            btn.disabled = true;
            setTimeout(() => {
                btn.textContent = origText;
                btn.style.background = '';
                btn.style.borderColor = '';
                btn.disabled = false;
                form.reset();
            }, 3000);
        });
    }
});
