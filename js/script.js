document.addEventListener('DOMContentLoaded', () => {
    // 0. Page Loader Logic
    const loaderWrapper = document.getElementById('loader-wrapper');
    document.body.classList.add('loading');

    if (loaderWrapper) {
        // Animation takes about 2.5s + small buffer
        setTimeout(() => {
            loaderWrapper.classList.add('fade-out');
            document.body.classList.remove('loading');

            // Optional: Re-trigger scroll reveal for hero section specifically
            // Since it might be hidden during initial load
            const heroReveal = document.querySelector('#home .reveal');
            if (heroReveal) heroReveal.classList.add('active');
        }, 2800);
    }

    // 1. Smooth Scrolling for Navbar Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const headerOffset = 80;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });

                // Close mobile menu if open
                const navbarCollapse = document.querySelector('.navbar-collapse');
                if (navbarCollapse.classList.contains('show')) {
                    new bootstrap.Collapse(navbarCollapse).hide();
                }
            }
        });
    });

    // 2. Navbar Background Change on Scroll
    const mainNav = document.getElementById('mainNav');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            mainNav.classList.add('scrolled');
        } else {
            mainNav.classList.remove('scrolled');
        }
    });

    // 3. Scroll Reveal Animation (Intersection Observer)
    const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                revealObserver.unobserve(entry.target); // Stop observing once revealed
            }
        });
    }, {
        threshold: 0.15 // Reveal when 15% of element is visible
    });

    revealElements.forEach(el => revealObserver.observe(el));

    // 4. Form Submission (Demo)
    const contactForm = document.querySelector('#contact form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = contactForm.querySelector('button[type="submit"]');
            const originalText = btn.innerHTML;

            btn.innerHTML = '<span class="spinner-border spinner-border-sm me-2"></span>Sending...';
            btn.disabled = true;

            // Simulate form submission delay
            setTimeout(() => {
                btn.innerHTML = 'Message Sent!';
                btn.classList.add('btn-success');
                btn.classList.remove('btn-gradient');

                setTimeout(() => {
                    contactForm.reset();
                    btn.innerHTML = originalText;
                    btn.classList.remove('btn-success');
                    btn.classList.add('btn-gradient');
                    btn.disabled = false;
                }, 3000);
            }, 1500);
        });
    }

    // 5. Typed.js Initialization
    if (document.getElementById('typed-text')) {
        new Typed('#typed-text', {
            strings: [
                'Android Developer',
                'Frontend Developer',
                'Problem Solver',
                'Creative Thinker'
            ],
            typeSpeed: 50,
            backSpeed: 30,
            backDelay: 2000,
            loop: true,
            cursorChar: '|',
            showCursor: true
        });
    }

    // 6. Live Portfolio Search
    const searchInput = document.getElementById('portfolioSearch');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const query = e.target.value.toLowerCase();

            // Search in skills
            document.querySelectorAll('.skill-card').forEach(card => {
                const text = card.innerText.toLowerCase();
                const parent = card.closest('.col-lg-4, .col-md-6');
                if (text.includes(query)) {
                    parent.style.display = 'block';
                } else {
                    parent.style.display = 'none';
                }
            });

            // Search in projects
            document.querySelectorAll('.project-card').forEach(card => {
                const text = card.innerText.toLowerCase();
                const parent = card.closest('.col-lg-6, .col-md-6');
                if (text.includes(query)) {
                    parent.style.display = 'block';
                } else {
                    parent.style.display = 'none';
                }
            });
        });
    }

});
