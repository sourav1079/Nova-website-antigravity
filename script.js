document.addEventListener('DOMContentLoaded', () => {
    // Navbar scroll effect
    const navbar = document.getElementById('navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Intersection Observer for scroll animations
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Optional: Stop observing once animated
                // observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Elements to animate
    const fadeElements = document.querySelectorAll('.fade-in');
    fadeElements.forEach(el => observer.observe(el));
    
    // Add simple hover effect script for the code editor
    const editor = document.querySelector('.code-editor');
    if(editor) {
        document.addEventListener('mousemove', (e) => {
            // Only apply if we are looking at the hero section
            if(window.scrollY > window.innerHeight) return;
            
            const xAxis = (window.innerWidth / 2 - e.pageX) / 50;
            const yAxis = (window.innerHeight / 2 - e.pageY) / 50;
            
            // Limit the rotation
            const clamp = (val, min, max) => Math.min(Math.max(val, min), max);
            
            editor.style.transform = `perspective(1000px) rotateY(${clamp(xAxis, -10, 10)}deg) rotateX(${clamp(yAxis, -10, 10)}deg)`;
        });
        
        // Reset on mouse leave window
        document.addEventListener('mouseleave', () => {
            editor.style.transform = `perspective(1000px) rotateY(-5deg) rotateX(5deg)`;
        });
    }
});
