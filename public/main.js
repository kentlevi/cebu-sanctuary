/* 
   Cebu Sanctuary - Main Interaction & Animation Controller 
   Using GSAP + ScrollTrigger
*/

gsap.registerPlugin(ScrollTrigger);

document.addEventListener('DOMContentLoaded', () => {

    // 1. Initial Load Animations
    const tlHero = gsap.timeline();

    tlHero.from('.hero-image-bg', {
        scale: 1.3,
        duration: 2.5,
        ease: 'power3.out'
    })
    .to('.animate-in-up', {
        opacity: 1,
        y: 0,
        duration: 1.4,
        stagger: 0.2,
        ease: 'power4.out'
    }, "-=1.8")
    .from('nav .glass-nav', {
        y: -100,
        opacity: 0,
        duration: 1.5,
        ease: 'power4.out'
    }, "-=1.4");

    // 2. Navigation Scroll Effect
    ScrollTrigger.create({
        start: 'top -50',
        onUpdate: (self) => {
            const nav = document.querySelector('nav .glass-nav');
            if (self.direction === 1) { // Down
                gsap.to(nav, { 
                    paddingTop: '0.4rem', 
                    paddingBottom: '0.4rem',
                    scale: 0.96,
                    duration: 0.6,
                    ease: 'expo.out'
                });
            } else { // Up
                gsap.to(nav, { 
                    paddingTop: '0.75rem', 
                    paddingBottom: '0.75rem',
                    scale: 1,
                    duration: 0.6,
                    ease: 'expo.out'
                });
            }
        }
    });

    // 3. Section Scroll Reveal (Enhanced Speed + Stagger)
    const reveals = document.querySelectorAll('.scroll-reveal');
    reveals.forEach(reveal => {
        gsap.to(reveal, {
            scrollTrigger: {
                trigger: reveal,
                start: 'top 92%',
                toggleActions: 'play none none none'
            },
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: 'power3.out',
            stagger: 0.15
        });
    });

    // 4. Parallax Image Effects
    const parallaxImages = document.querySelectorAll('.parallax-img');
    parallaxImages.forEach(img => {
        gsap.to(img, {
            scrollTrigger: {
                trigger: img.parentElement,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true
            },
            y: -80,
            ease: 'none'
        });
    });

    // 5. Testimonial Card Floating Interaction
    const testimonial = document.querySelector('.testimonial-card');
    if (testimonial) {
        document.addEventListener('mousemove', (e) => {
            const { clientX, clientY } = e;
            const centerX = window.innerWidth / 2;
            const centerY = window.innerHeight / 2;
            const moveX = (clientX - centerX) / 100;
            const moveY = (clientY - centerY) / 100;

            gsap.to(testimonial, {
                x: moveX * 2,
                y: moveY * 2,
                rotateX: -moveY,
                rotateY: moveX,
                duration: 1,
                ease: 'power2.out'
            });
        });
    }

    // 6. Smooth Scroll Utility (if not using native)
    // For this demonstration, native scroll-behavior: smooth in CSS is used.

    // 7. Interactive Map Pulse
    const pin = document.querySelector('.animate-bounce');
    if (pin) {
        gsap.to(pin, {
            yoyo: true,
            repeat: -1,
            y: -20,
            duration: 1.2,
            ease: 'sine.inOut'
        });
    }

    // 8. Custom Button Magnetic Effect
    const magneticBtns = document.querySelectorAll('.btn-primary');
    magneticBtns.forEach(btn => {
        btn.addEventListener('mousemove', (e) => {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            
            gsap.to(btn, {
                x: x * 0.2,
                y: y * 0.2,
                duration: 0.4,
                ease: 'power2.out'
            });
        });
        
        btn.addEventListener('mouseleave', () => {
            gsap.to(btn, {
                x: 0,
                y: 0,
                duration: 0.6,
                ease: 'elastic.out(1, 0.3)'
            });
        });
    });

    // 9. Active Navigation Link Tracking
    const sections = ['sanctuaries', 'immersions', 'story', 'journal'];
    sections.forEach(id => {
        const section = document.getElementById(id);
        const link = document.querySelector(`.nav-link[href="#${id}"]`);
        
        if (section && link) {
            ScrollTrigger.create({
                trigger: section,
                start: 'top center',
                end: 'bottom center',
                onToggle: (self) => {
                    if (self.isActive) {
                        link.classList.add('active');
                    } else {
                        link.classList.remove('active');
                    }
                }
            });
        }
    });

    // 10. Smooth GSAP ScrollTo Navigation
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                gsap.to(window, {
                    duration: 1.5,
                    scrollTo: {
                        y: targetSection,
                        offsetY: 80 // Adjust for fixed header
                    },
                    ease: 'power4.inOut'
                });
            }
        });
    });

});
