document.addEventListener('DOMContentLoaded', () => {
    // Initialize Lucide icons
    lucide.createIcons();

    // Set current year in footer
    document.getElementById('year').textContent = new Date().getFullYear();

    // Theme Management
    const html = document.documentElement;
    const themeToggle = document.getElementById('theme-toggle');
    const themeToggleMobile = document.getElementById('theme-toggle-mobile');
    const heroBg = document.getElementById('hero-bg');

    const setTheme = (theme) => {
        html.setAttribute('data-theme', theme);
        localStorage.setItem('theme', theme);
    };

    // Load saved theme
    const savedTheme = localStorage.getItem('theme') || 'dark';
    setTheme(savedTheme);

    const handleThemeToggle = () => {
        const currentTheme = html.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        setTheme(newTheme);
    };

    themeToggle.addEventListener('click', handleThemeToggle);
    themeToggleMobile.addEventListener('click', handleThemeToggle);

    // Loader Logic
    const loader = document.getElementById('loader');
    const loaderBar = document.getElementById('loader-bar');

    setTimeout(() => {
        loaderBar.style.width = '100%';
    }, 100);

    setTimeout(() => {
        loader.classList.add('loader-fade-out');
        setTimeout(() => {
            loader.style.display = 'none';
        }, 500);
    }, 1500);

    // Mobile Menu Logic
    const menuToggle = document.getElementById('menu-toggle');
    const mobileMenu = document.getElementById('mobile-menu');
    const menuIcon = document.getElementById('menu-icon');
    const closeIcon = document.getElementById('close-icon');
    const mobileLinks = document.querySelectorAll('.mobile-nav-link');

    const toggleMenu = () => {
        const isOpen = !mobileMenu.classList.contains('hidden');
        if (isOpen) {
            mobileMenu.classList.add('hidden');
            menuIcon.classList.remove('hidden');
            closeIcon.classList.add('hidden');
        } else {
            mobileMenu.classList.remove('hidden');
            menuIcon.classList.add('hidden');
            closeIcon.classList.remove('hidden');
        }
    };

    menuToggle.addEventListener('click', toggleMenu);

    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.add('hidden');
            menuIcon.classList.remove('hidden');
            closeIcon.classList.add('hidden');
        });
    });

    // Scroll Logic: Active Link Highlighting & Fade Animations
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');
    const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

    const observerOptions = {
        threshold: 0.2,
        rootMargin: "-80px 0px 0px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                
                // Update active link
                navLinks.forEach(link => {
                    if (link.getAttribute('data-section') === id) {
                        link.classList.add('active');
                    } else {
                        link.classList.remove('active');
                    }
                });

                // Update mobile active link
                mobileNavLinks.forEach(link => {
                    if (link.getAttribute('data-section') === id) {
                        link.classList.add('active');
                    } else {
                        link.classList.remove('active');
                    }
                });

                // Trigger fade animations
                const fadeElements = entry.target.querySelectorAll('.fade-up, .fade-in');
                fadeElements.forEach(el => el.classList.add('visible'));
            }
        });
    }, observerOptions);

    sections.forEach(section => observer.observe(section));

    // Form Submissions
    const mergedForm = document.getElementById('merged-form');

    const handleMergedSubmit = (e) => {
        e.preventDefault();
        
        const fullName = document.getElementById('full-name').value;
        const email = document.getElementById('email').value;
        const phone = document.getElementById('phone').value;
        const service = document.getElementById('service').value;
        const pickup = document.getElementById('pickup').value;
        const drop = document.getElementById('drop').value;
        const details = document.getElementById('details').value;

        const message = `*New Quote Request - Shree Lakshmi Logistics*%0A%0A` +
            `*Name:* ${fullName}%0A` +
            `*Email:* ${email}%0A` +
            `*Phone:* ${phone}%0A` +
            `*Service:* ${service}%0A` +
            `*Pickup:* ${pickup}%0A` +
            `*Drop:* ${drop}%0A` +
            `*Details:* ${details || 'N/A'}`;

        const whatsappUrl = `https://wa.me/918000225888?text=${message}`;
        window.open(whatsappUrl, '_blank');

        // Optional: Show success feedback
        const btn = e.target.querySelector('button');
        const originalText = btn.textContent;
        btn.textContent = 'Request Sent!';
        btn.style.backgroundColor = '#25D366';
        e.target.reset();
        
        setTimeout(() => {
            btn.textContent = originalText;
            btn.style.backgroundColor = '';
        }, 3000);
    };

    if (mergedForm) mergedForm.addEventListener('submit', handleMergedSubmit);
});
