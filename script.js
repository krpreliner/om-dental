document.addEventListener('DOMContentLoaded', () => {
    // 1. Preloader
    const preloader = document.getElementById('preloader');
    window.addEventListener('load', () => {
        preloader.style.opacity = '0';
        setTimeout(() => {
            preloader.style.display = 'none';
        }, 500);
    });

    // 2. Sticky Header & Active Nav Link
    const header = document.getElementById('header');
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-links a');

    window.addEventListener('scroll', () => {
        // Sticky Header
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        // Active Nav Link on Scroll
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollY >= (sectionTop - 150)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });

    // 3. Mobile Menu Toggle
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navLinksContainer = document.querySelector('.nav-links');

    mobileMenuBtn.addEventListener('click', () => {
        navLinksContainer.classList.toggle('active');
        const icon = mobileMenuBtn.querySelector('i');
        if (navLinksContainer.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-xmark');
        } else {
            icon.classList.remove('fa-xmark');
            icon.classList.add('fa-bars');
        }
    });

    // Close mobile menu when a link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navLinksContainer.classList.remove('active');
            const icon = mobileMenuBtn.querySelector('i');
            icon.classList.remove('fa-xmark');
            icon.classList.add('fa-bars');
        });
    });

    // 4. Scroll Reveal Animations (Intersection Observer)
    const revealElements = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');

    const revealOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const revealOnScroll = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                return;
            } else {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, revealOptions);

    revealElements.forEach(el => {
        revealOnScroll.observe(el);
    });

    // 5. WhatsApp Form Submission
    const bookingForm = document.getElementById('bookingForm');
    
    if (bookingForm) {
        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Get form values
            const name = document.getElementById('name').value;
            const mobile = document.getElementById('mobile').value;
            const treatment = document.getElementById('treatment').value;
            const date = document.getElementById('date').value;
            const message = document.getElementById('message').value;
            
            // Format WhatsApp Message
            let waMessage = `*New Appointment Request*%0A%0A`;
            waMessage += `*Name:* ${name}%0A`;
            waMessage += `*Mobile:* ${mobile}%0A`;
            waMessage += `*Treatment:* ${treatment}%0A`;
            waMessage += `*Preferred Date:* ${date}%0A`;
            if (message) {
                waMessage += `*Message:* ${message}%0A`;
            }
            
            // WhatsApp Business Number
            const waNumber = "917622928276";
            
            // Create WhatsApp URL
            const waUrl = `https://wa.me/${waNumber}?text=${waMessage}`;
            
            // Open in new tab
            window.open(waUrl, '_blank');
            
            // Optional: reset form
            bookingForm.reset();
        });
    }

    // 6. Before/After Slider Interaction
    const sliders = document.querySelectorAll('.ba-slider');
    
    sliders.forEach(slider => {
        const beforeImage = slider.querySelector('.ba-before');
        const handle = slider.querySelector('.ba-slider-handle');
        let isDragging = false;
        
        // Mouse Events
        slider.addEventListener('mousedown', () => isDragging = true);
        window.addEventListener('mouseup', () => isDragging = false);
        
        window.addEventListener('mousemove', (e) => {
            if (!isDragging) return;
            moveSlider(e.pageX, slider, beforeImage, handle);
        });

        // Touch Events
        slider.addEventListener('touchstart', () => isDragging = true);
        window.addEventListener('touchend', () => isDragging = false);
        
        window.addEventListener('touchmove', (e) => {
            if (!isDragging) return;
            moveSlider(e.touches[0].pageX, slider, beforeImage, handle);
        });
    });

    function moveSlider(pageX, slider, beforeImage, handle) {
        const sliderRect = slider.getBoundingClientRect();
        const sliderLeft = sliderRect.left + window.pageXOffset;
        let x = pageX - sliderLeft;
        
        // Boundaries
        if (x < 0) x = 0;
        if (x > sliderRect.width) x = sliderRect.width;
        
        const percentage = (x / sliderRect.width) * 100;
        
        beforeImage.style.width = percentage + '%';
        handle.style.left = percentage + '%';
    }
});
