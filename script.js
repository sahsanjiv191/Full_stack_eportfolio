// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    
    // Navigation functionality
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('.section');
    const menuToggle = document.getElementById('menuToggle');
    const sidebar = document.getElementById('sidebar');

    // Handle navigation click
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Get the section to show
            const targetSection = this.getAttribute('data-section');
            
            // Remove active class from all links and sections
            navLinks.forEach(l => l.classList.remove('active'));
            sections.forEach(s => s.classList.remove('active'));
            
            // Add active class to clicked link and corresponding section
            this.classList.add('active');
            document.getElementById(targetSection).classList.add('active');
            
            // Close mobile menu if open
            if (window.innerWidth <= 768) {
                sidebar.classList.remove('active');
            }
            
            // Scroll to top smoothly
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    });

    // Mobile menu toggle
    menuToggle.addEventListener('click', function() {
        sidebar.classList.toggle('active');
    });

    // Close mobile menu when clicking outside
    document.addEventListener('click', function(e) {
        if (window.innerWidth <= 768) {
            if (!sidebar.contains(e.target) && !menuToggle.contains(e.target)) {
                sidebar.classList.remove('active');
            }
        }
    });

    // Interactive JavaScript Demo in JavaScript Section
    const greetBtn = document.getElementById('greetBtn');
    const demoNameInput = document.getElementById('demoName');
    const greetingOutput = document.getElementById('greetingOutput');

    if (greetBtn) {
        greetBtn.addEventListener('click', function() {
            const name = demoNameInput.value.trim();
            
            if (name === '') {
                greetingOutput.textContent = 'Please enter your name first!';
                greetingOutput.style.color = '#e74c3c';
            } else {
                greetingOutput.textContent = `Hello ${name}! Welcome to my interactive CV! 👋`;
                greetingOutput.style.color = '#667eea';
                
                // Add a little animation
                greetingOutput.style.animation = 'none';
                setTimeout(() => {
                    greetingOutput.style.animation = 'fadeIn 0.5s ease-in';
                }, 10);
            }
        });

        // Allow Enter key to trigger greeting
        demoNameInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                greetBtn.click();
            }
        });
    }

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href !== '#') {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });

    // Add hover effect to cards
    const cards = document.querySelectorAll('.card');
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transition = 'all 0.3s ease';
        });
    });

    // Console welcome message
    console.log('%c Welcome to My ePortfolio! ', 'background: #667eea; color: white; font-size: 20px; padding: 10px;');
    console.log('%c This portfolio showcases my Full Stack Development journey ', 'color: #764ba2; font-size: 14px;');

    // Simple form validation example (can be expanded)
    function validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }

    // Example of localStorage usage (for theme toggle - can be expanded)
    function initTheme() {
        const savedTheme = localStorage.getItem('portfolioTheme');
        if (savedTheme) {
            document.body.classList.add(savedTheme);
        }
    }

    function toggleTheme() {
        document.body.classList.toggle('dark-theme');
        const currentTheme = document.body.classList.contains('dark-theme') ? 'dark-theme' : '';
        localStorage.setItem('portfolioTheme', currentTheme);
    }

    // Initialize theme on load
    initTheme();

    // Dynamic year in footer (if needed)
    const currentYear = new Date().getFullYear();
    
    // Animate sections on scroll (optional enhancement)
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe all cards and important elements
    document.querySelectorAll('.card, .demo-box, .code-example').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });

    // Add loading state to external links
    const externalLinks = document.querySelectorAll('a[target="_blank"]');
    externalLinks.forEach(link => {
        link.addEventListener('click', function() {
            console.log('Opening external link:', this.href);
        });
    });

    // Handle window resize
    let resizeTimer;
    window.addEventListener('resize', function() {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(function() {
            // Close sidebar on desktop view
            if (window.innerWidth > 768) {
                sidebar.classList.remove('active');
            }
        }, 250);
    });

    // Keyboard navigation support
    document.addEventListener('keydown', function(e) {
        // ESC key closes mobile menu
        if (e.key === 'Escape' && sidebar.classList.contains('active')) {
            sidebar.classList.remove('active');
        }
    });

    // Performance monitoring (optional - for learning)
    window.addEventListener('load', function() {
        const loadTime = window.performance.timing.domContentLoadedEventEnd - 
                        window.performance.timing.navigationStart;
        console.log(`Portfolio loaded in ${loadTime}ms`);
    });

    // Add active state feedback
    document.querySelectorAll('.btn').forEach(button => {
        button.addEventListener('click', function() {
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
            }, 100);
        });
    });

    // Prevent default behavior on demo buttons that don't have hrefs
    document.querySelectorAll('.btn:not([href])').forEach(btn => {
        btn.addEventListener('click', function(e) {
            if (!this.id) { // Only prevent if it's not the greet button
                e.preventDefault();
            }
        });
    });

    // Simple error handling for missing elements
    function safeQuerySelector(selector) {
        const element = document.querySelector(selector);
        if (!element) {
            console.warn(`Element not found: ${selector}`);
        }
        return element;
    }

    // Highlight current section in URL hash (optional)
    function updateURLHash(sectionId) {
        if (history.pushState) {
            history.pushState(null, null, `#${sectionId}`);
        }
    }

    // Check URL hash on load and activate corresponding section
    function checkInitialHash() {
        const hash = window.location.hash.substring(1);
        if (hash) {
            const targetLink = document.querySelector(`[data-section="${hash}"]`);
            if (targetLink) {
                targetLink.click();
            }
        }
    }

    // Run initial hash check
    checkInitialHash();

    // Update hash when section changes
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            const section = this.getAttribute('data-section');
            updateURLHash(section);
        });
    });

    // Add print styles support
    window.addEventListener('beforeprint', function() {
        // Show all sections for printing
        sections.forEach(section => {
            section.style.display = 'block';
        });
    });

    window.addEventListener('afterprint', function() {
        // Restore active section only
        sections.forEach(section => {
            if (!section.classList.contains('active')) {
                section.style.display = 'none';
            }
        });
    });

});