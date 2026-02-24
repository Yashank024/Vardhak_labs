document.addEventListener('DOMContentLoaded', () => {
    // 1. Smooth Scrolling for Navigation Links
    const links = document.querySelectorAll('a[href^="#"]');

    for (const link of links) {
        link.addEventListener('click', clickHandler);
    }

    function clickHandler(e) {
        e.preventDefault();
        const href = this.getAttribute('href');

        if (href === '#') return;

        const targetElement = document.querySelector(href);
        if (targetElement) {
            // Offset for fixed header
            const headerOffset = 80;
            const elementPosition = targetElement.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.scrollY - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    }

    // 2. Form Submission Placeholder
    const contactForm = document.getElementById('contactForm');
    const formStatus = document.getElementById('formStatus');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Show loading state
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerText;
            submitBtn.innerText = 'Sending...';
            submitBtn.disabled = true;

            // Simulate API Call for a Premium Feel
            setTimeout(() => {
                submitBtn.innerText = originalText;
                submitBtn.disabled = false;

                // Show success message
                formStatus.innerHTML = '<span style="color: #10B981;">Message sent successfully! Our team will reach out shortly.</span>';
                formStatus.style.display = 'block';

                // Reset form
                contactForm.reset();

                // Hide message after 5 seconds
                setTimeout(() => {
                    formStatus.style.display = 'none';
                }, 5000);
            }, 1500);
        });
    }

    // 3. Navbar Sticky Effect / Shadow on scroll
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.05)';
        } else {
            navbar.style.boxShadow = 'none';
        }
    });
    // 4. Portfolio Showcase IFRAME logic (Instant Switch & External Link)
    const portfolioBtns = document.querySelectorAll('.portfolio-btn');
    const showcaseIframes = document.querySelectorAll('.showcase-iframe');
    const mockupUrl = document.getElementById('mockup-url');
    const mockupExternalLink = document.getElementById('mockup-external-link');

    if (portfolioBtns.length > 0 && showcaseIframes.length > 0 && mockupUrl) {
        portfolioBtns.forEach(btn => {
            btn.addEventListener('click', function () {
                // Remove active class from all buttons
                portfolioBtns.forEach(b => b.classList.remove('active'));

                // Add active class to clicked button
                this.classList.add('active');

                // Get URL from data attribute
                const url = this.getAttribute('data-url');

                // Update URL bar text and External Link
                mockupUrl.textContent = url;
                if (mockupExternalLink) mockupExternalLink.href = url;

                // Hide all iframes, show the matching one instantly
                showcaseIframes.forEach(iframe => {
                    if (iframe.getAttribute('data-site') === url) {
                        iframe.classList.add('active-iframe');
                    } else {
                        iframe.classList.remove('active-iframe');
                    }
                });
            });
        });
    }

    // 5. Scroll Reveal Animations (IntersectionObserver)
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');

                // Trigger Number Counter when stats section is revealed
                if (entry.target.classList.contains('trust-stats')) {
                    startNumberCounter();
                }

                revealObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.reveal-up').forEach(el => {
        // Don't observe the hero manually, its already visible on load
        if (!el.classList.contains('hero-content-centered')) {
            revealObserver.observe(el);
        }
    });

    // 6. Trust Stats Animated Counter
    let counterStarted = false;
    function startNumberCounter() {
        if (counterStarted) return;
        counterStarted = true;

        const statNumbers = document.querySelectorAll('.stat-number');
        statNumbers.forEach(stat => {
            const targetText = stat.innerText;
            const isPercentage = targetText.includes('%');
            const targetNum = parseFloat(targetText.replace('%', ''));

            let currentNum = 0;
            const duration = 2000; // 2 seconds
            const interval = 20;
            const step = targetNum / (duration / interval);

            const counterInterval = setInterval(() => {
                currentNum += step;

                if (currentNum >= targetNum) {
                    currentNum = targetNum;
                    clearInterval(counterInterval);
                }

                // Format with 1 decimal if target has decimal, else round
                let displayNum = targetNum % 1 !== 0 ? currentNum.toFixed(1) : Math.round(currentNum);
                stat.innerText = displayNum + (isPercentage ? '%' : '');
            }, interval);
        });
    }

});
