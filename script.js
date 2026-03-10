document.addEventListener('DOMContentLoaded', () => {
    // 1. Navbar Scroll Effect
    const navbar = document.getElementById('navbar');
    const mobileBtn = document.querySelector('.mobile-menu-btn');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 2. Mobile Menu Toggle
    const navLinks = document.querySelector('.nav-links');
    const mobileMenuIcon = document.querySelector('.mobile-menu-btn i');

    mobileBtn.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        if (navLinks.classList.contains('active')) {
            mobileMenuIcon.classList.remove('fa-bars');
            mobileMenuIcon.classList.add('fa-times');
            // Force dark color for icon when menu is open
            mobileBtn.style.color = 'var(--text-dark)';
        } else {
            mobileMenuIcon.classList.remove('fa-times');
            mobileMenuIcon.classList.add('fa-bars');
            // Revert color handling to CSS
            mobileBtn.style.color = '';
        }
    });

    // Close menu when clicking a link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            mobileMenuIcon.classList.remove('fa-times');
            mobileMenuIcon.classList.add('fa-bars');
            mobileBtn.style.color = '';
        });
    });

    // 3. Hero Subdued Carousel
    const slides = document.querySelectorAll('.carousel-slide');
    let currentSlide = 0;

    if (slides.length > 0) {
        setInterval(() => {
            slides[currentSlide].classList.remove('active');
            currentSlide = (currentSlide + 1) % slides.length;
            slides[currentSlide].classList.add('active');
        }, 5000); // 5 sec per slide
    }

    // 4. Smooth Scrolling for Anchor Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const headerOffset = 80;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // 5. WhatsApp Form Logic
    // Pre-fill textarea if user clicks "Customize" on a specific hamper
    const customizeBtns = document.querySelectorAll('.customize-btn');
    const inquiryField = document.getElementById('inquiry');

    customizeBtns.forEach(btn => {
        btn.addEventListener('click', function (e) {
            const product = this.getAttribute('data-product');
            if (product && inquiryField) {
                inquiryField.value = `I am interested in customizing the ${product}.`;
            }
        });
    });

    // Handle form submission to WhatsApp
    const whatsappForm = document.getElementById('whatsappForm');
    if (whatsappForm) {
        whatsappForm.addEventListener('submit', function (e) {
            e.preventDefault();

            const name = document.getElementById('name').value;
            const occasion = document.getElementById('occasion').value;
            const budget = document.getElementById('budget').value;
            const inquiry = document.getElementById('inquiry').value;

            const phoneNumber = '919999999999'; // Replace with actual Kalamrut number

            let message = `Hello Kalamrut! I would like to place an order/inquiry.%0A%0A`;
            message += `*Name:* ${name}%0A`;
            message += `*Occasion:* ${occasion}%0A`;
            message += `*Budget:* ${budget}%0A`;
            if (inquiry) {
                message += `*Details:* ${inquiry}%0A`;
            }
            message += `%0A%0APlease let me know the customization options and payment details.`;

            const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;
            window.open(whatsappUrl, '_blank');
        });
    }
});
