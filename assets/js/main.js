// main.js - Modern Interaction System

document.addEventListener('DOMContentLoaded', () => {
    // 0. Theme Toggle System
    const themeToggleBtn = document.getElementById('themeToggle');
    const updateToggleIcon = (theme) => {
        if (!themeToggleBtn) return;
        const icon = themeToggleBtn.querySelector('.theme-toggle-icon');
        if (icon) {
            if (theme === 'dark') {
                icon.className = 'fas fa-sun theme-toggle-icon';
                themeToggleBtn.setAttribute('title', 'Switch to Light Mode');
                themeToggleBtn.setAttribute('aria-label', 'Switch to Light Mode');
            } else {
                icon.className = 'fas fa-moon theme-toggle-icon';
                themeToggleBtn.setAttribute('title', 'Switch to Dark Mode');
                themeToggleBtn.setAttribute('aria-label', 'Switch to Dark Mode');
            }
        }
    };

    const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
    updateToggleIcon(currentTheme);

    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            const activeTheme = document.documentElement.getAttribute('data-theme');
            const newTheme = activeTheme === 'dark' ? 'light' : 'dark';
            document.documentElement.setAttribute('data-theme', newTheme);
            localStorage.setItem('theme', newTheme);
            updateToggleIcon(newTheme);
        });
    }

    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
        if (!localStorage.getItem('theme')) {
            const newSystemTheme = e.matches ? 'dark' : 'light';
            document.documentElement.setAttribute('data-theme', newSystemTheme);
            updateToggleIcon(newSystemTheme);
        }
    });

    // 1. Current Year for Footer
    const yearSpan = document.getElementById('year');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }

    // 2. Navbar shrink function (reduces padding on scroll)
    const navbarCollapsible = document.querySelector('#mainNav');
    const navbarShrink = () => {
        if (!navbarCollapsible) return;
        if (window.scrollY > 50) {
            navbarCollapsible.classList.add('navbar-shrink');
        } else {
            navbarCollapsible.classList.remove('navbar-shrink');
        }
    };

    navbarShrink(); // Initial check
    document.addEventListener('scroll', navbarShrink, { passive: true });

    // 3. Collapse mobile menu on click of nav items
    const navbarToggler = document.querySelector('.navbar-toggler');
    const navLinks = document.querySelectorAll('#navbarResponsive .nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navbarToggler && window.getComputedStyle(navbarToggler).display !== 'none') {
                navbarToggler.click();
            }
        });
    });

    // 4. Back to Top Button
    const backToTop = document.getElementById('backToTop');
    if (backToTop) {
        const toggleBackToTop = () => {
            if (window.scrollY > 400) {
                backToTop.classList.add('show');
            } else {
                backToTop.classList.remove('show');
            }
        };
        window.addEventListener('scroll', toggleBackToTop, { passive: true });
        backToTop.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // 5. Intersection Observer for Scroll Reveals (Fade Up animations)
    // Add reveal class to targets programmatically to keep HTML readable
    const revealTargets = document.querySelectorAll(
        '.fade-up, .skill-card, .portfolio-item, .timeline-item, .cert-card, .contact-form-card, .social-item-link, .page-section h2, .page-section hr.divider'
    );
    
    // Setup initial state for target elements
    revealTargets.forEach(el => {
        if (!el.classList.contains('fade-up')) {
            el.classList.add('fade-up');
        }
    });

    // Stagger delay helper for adjacent items inside layout rows
    const rows = document.querySelectorAll('.row, .social-card-container');
    rows.forEach(row => {
        const children = row.querySelectorAll('.skill-card, .portfolio-item, .social-item-link');
        children.forEach((child, index) => {
            // Distribute animation delays to achieve a wave effect
            child.style.transitionDelay = `${index * 0.1}s`;
        });
    });

    // Observer options
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Unobserve after showing to prevent repeat trigger
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    revealTargets.forEach(target => {
        revealObserver.observe(target);
    });

    // Trigger reveal for elements that might already be in viewport on load
    const mainRevealElements = document.querySelectorAll('.fade-up');
    mainRevealElements.forEach(el => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight) {
            el.classList.add('visible');
        }
    });

    // 6. Scroll Progress Bar
    const scrollProgress = document.getElementById('scrollProgress');
    if (scrollProgress) {
        const updateScrollProgress = () => {
            const scrollTop = window.scrollY;
            const docHeight = document.documentElement.scrollHeight - window.innerHeight;
            const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
            scrollProgress.style.width = `${Math.min(100, Math.max(0, progress))}%`;
        };
        window.addEventListener('scroll', updateScrollProgress, { passive: true });
        updateScrollProgress();
    }

    // 7. Hero Role Typing Effect
    const typedRoleEl = document.getElementById('typedRole');
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (typedRoleEl && !prefersReducedMotion) {
        const roles = [
            'Full-Stack Developer',
            'Telecommunication & IT Student',
            'Cloud & Network Enthusiast',
            'Audiovisual Operations Lead'
        ];
        let roleIndex = 0;
        let charIndex = roles[0].length;
        let isDeleting = true;

        const typeLoop = () => {
            const currentRole = roles[roleIndex];
            if (isDeleting) {
                charIndex--;
                typedRoleEl.textContent = currentRole.substring(0, charIndex);
                if (charIndex === 0) {
                    isDeleting = false;
                    roleIndex = (roleIndex + 1) % roles.length;
                    setTimeout(typeLoop, 350);
                    return;
                }
                setTimeout(typeLoop, 40);
            } else {
                charIndex++;
                typedRoleEl.textContent = currentRole.substring(0, charIndex);
                if (charIndex === currentRole.length) {
                    isDeleting = true;
                    setTimeout(typeLoop, 2200);
                    return;
                }
                setTimeout(typeLoop, 70);
            }
        };
        setTimeout(typeLoop, 2200);
    }

    // 8. Interactive 3D Tilt on Cards (Desktop)
    if (!prefersReducedMotion && window.matchMedia('(hover: hover)').matches) {
        const tiltCards = document.querySelectorAll('.skill-card, .portfolio-card-inner, .cert-card');
        tiltCards.forEach(card => {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                const rotateX = ((y / rect.height) - 0.5) * -6;
                const rotateY = ((x / rect.width) - 0.5) * 6;
                card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
            });
            card.addEventListener('mouseleave', () => {
                card.style.transform = '';
            });
        });
    }

    // 9. Click-to-Copy Email & Phone with Toast
    const copyToast = document.getElementById('copyToast');
    const copyToastText = document.getElementById('copyToastText');
    let toastTimer;

    const showToast = (message) => {
        if (!copyToast || !copyToastText) return;
        copyToastText.textContent = message;
        copyToast.classList.add('show');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => {
            copyToast.classList.remove('show');
        }, 2500);
    };

    const copyLinks = document.querySelectorAll('a[href^="mailto:"], a[href^="tel:"]');
    copyLinks.forEach(link => {
        link.addEventListener('click', () => {
            const href = link.getAttribute('href');
            const value = href.replace(/^(mailto:|tel:)/, '');
            if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(value).then(() => {
                    showToast(`Copied ${value} to clipboard!`);
                }).catch(() => {});
            }
        });
    });

});

