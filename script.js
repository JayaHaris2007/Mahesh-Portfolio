document.addEventListener("DOMContentLoaded", () => {
    // Check if GSAP is loaded
    if (typeof gsap !== "undefined" && typeof ScrollTrigger !== "undefined") {
        gsap.registerPlugin(ScrollTrigger);

        // Navbar Animation
        gsap.fromTo(".navbar",
            { y: -100, opacity: 0 },
            {
                y: 0,
                opacity: 1,
                duration: 1,
                ease: "power4.out",
                delay: 0.2
            }
        );

        // Dark Mode Toggle Logic
        const themeToggle = document.getElementById('theme-toggle');
        const iconSun = document.querySelector('.icon-sun');
        const iconMoon = document.querySelector('.icon-moon');
        const body = document.body;

        if (themeToggle) {
            // Check for saved user preference
            const savedTheme = localStorage.getItem('theme');
            if (savedTheme === 'dark') {
                body.classList.add('dark-mode');
                if (iconMoon) iconMoon.style.display = 'none';
                if (iconSun) iconSun.style.display = 'inline';
            }

            themeToggle.addEventListener('click', () => {
                body.classList.toggle('dark-mode');

                if (body.classList.contains('dark-mode')) {
                    localStorage.setItem('theme', 'dark');
                    if (iconMoon) iconMoon.style.display = 'none';
                    if (iconSun) iconSun.style.display = 'inline';
                } else {
                    localStorage.setItem('theme', 'light');
                    if (iconMoon) iconMoon.style.display = 'inline';
                    if (iconSun) iconSun.style.display = 'none';
                }
            });
        }


        // Hero Animations
        const heroTl = gsap.timeline({ defaults: { ease: "power4.out" } });

        heroTl.fromTo(".greeting", { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, delay: 0.5 })
            .fromTo(".name", { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: 1 }, "-=0.6")
            .fromTo(".tagline", { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8 }, "-=0.6")
            .fromTo(".cta-group a", { y: 20, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.2, duration: 0.8 }, "-=0.6")
            .fromTo(".hero-social-links a", { y: 20, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.2, duration: 0.8 }, "-=0.6")
            .fromTo(".hero-visual", { x: 50, opacity: 0 }, { x: 0, opacity: 1, duration: 1 }, "-=0.8");

        // Scroll Reveal for Sections
        const sections = document.querySelectorAll(".section");

        sections.forEach(section => {
            gsap.fromTo(section.children,
                { y: 50, opacity: 0 },
                {
                    scrollTrigger: {
                        trigger: section,
                        start: "top 85%", // Trigger earlier
                        toggleActions: "play none none reverse"
                    },
                    y: 0,
                    opacity: 1,
                    duration: 0.8,
                    stagger: 0.2,
                    ease: "power3.out"
                }
            );
        });

        // Skill Cards Stagger
        gsap.fromTo(".skill-card",
            { y: 50, opacity: 0 },
            {
                scrollTrigger: {
                    trigger: ".skills-grid",
                    start: "top 90%" // Trigger earlier
                },
                y: 0,
                opacity: 1,
                duration: 0.6,
                stagger: 0.1,
                ease: "back.out(1.7)"
            }
        );

        // Project Cards Stagger
        gsap.fromTo(".project-card",
            { y: 50, opacity: 0 },
            {
                scrollTrigger: {
                    trigger: ".projects-grid",
                    start: "top 90%"
                },
                y: 0,
                opacity: 1,
                duration: 0.6,
                stagger: 0.15,
                ease: "power3.out"
            }
        );

        // Parallax Effect for Hero
        const heroSection = document.querySelector('.hero-section');
        const heroVisual = document.querySelector('.hero-visual');

        if (heroSection && heroVisual) {
            heroSection.addEventListener('mousemove', (e) => {
                const x = (window.innerWidth - e.pageX * 2) / 90;
                const y = (window.innerHeight - e.pageY * 2) / 90;

                heroVisual.style.transform = `translateX(${x}px) translateY(${y}px)`;

                // Also move the background blob if possible (requires selecting the pseudo element or a specific element)
                // Since we can't select pseudo-elements easily in JS, we'll stick to moving the visual and maybe the content slightly
                const heroContent = document.querySelector('.hero-content');
                if (heroContent) {
                    heroContent.style.transform = `translateX(${-x / 2}px) translateY(${-y / 2}px)`;
                }
            });

            // Reset on mouse leave
            heroSection.addEventListener('mouseleave', () => {
                heroVisual.style.transform = 'translate(0, 0)';
                const heroContent = document.querySelector('.hero-content');
                if (heroContent) heroContent.style.transform = 'translate(0, 0)';
            });
        }

        // Refresh ScrollTrigger after all load events to ensure calculations are correct
        window.addEventListener("load", () => {
            ScrollTrigger.refresh();
        });

    } else {
        console.warn("GSAP not loaded. Animations disabled.");
        // Fallback: Ensure everything is visible if GSAP fails
        document.body.classList.add('no-js-animations');
    }
});

// Mobile Menu Toggle
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    hamburger.classList.toggle('active'); // You might want to animate hamburger to X inside CSS

    if (navLinks.classList.contains('active')) {
        gsap.fromTo(".nav-links li",
            { x: 50, opacity: 0 },
            { x: 0, opacity: 1, stagger: 0.1, duration: 0.4 }
        );
    }
});

// Close mobile menu on link click
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

// Smooth Scroll (Optional if strict scroll-behavior: smooth is not enough or conflicts with GSAP ScrollSmoother - but we use native for simplicity here)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        if (targetId === "#") return;
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80, // Offset for fixed header
                behavior: 'smooth'
            });
        }
    });
});
