document.addEventListener('DOMContentLoaded', function() {

    // --- Hamburger Menu --- //
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close menu when a link is clicked
    navLinks.forEach(link => link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    }));

    // --- Animated Text --- //
    const animatedTextElement = document.getElementById('animated-text');
    const textToAnimate = "Hey, I’m Nikhil — I build full-stack apps, play basketball, and love watching movies.";
    let charIndex = 0;

    function typeText() {
        if (charIndex < textToAnimate.length) {
            animatedTextElement.textContent += textToAnimate.charAt(charIndex);
            charIndex++;
            setTimeout(typeText, 50); // Adjust typing speed (milliseconds)
        }
    }

    // Start typing animation when the element is visible
    const observerOptions = {
        root: null, // viewport
        rootMargin: '0px',
        threshold: 0.1 // Trigger when 10% of the element is visible
    };

    const textObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                if (animatedTextElement.textContent === '') { // Only type once
                    typeText();
                }
                // Optionally disconnect observer after animation starts
                // observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    if (animatedTextElement) {
        textObserver.observe(animatedTextElement);
    }

    // --- Scroll Animations --- //
    const scrollElements = document.querySelectorAll('.animate-on-scroll');

    const elementInView = (el, percentageScroll = 100) => {
        const elementTop = el.getBoundingClientRect().top;
        return (
            elementTop <= (
                (window.innerHeight || document.documentElement.clientHeight) * (percentageScroll / 100)
            )
        );
    };

    const displayScrollElement = (element) => {
        element.classList.add('is-visible');
    };

    const hideScrollElement = (element) => {
        element.classList.remove('is-visible');
    };

    const handleScrollAnimation = () => {
        scrollElements.forEach((el) => {
            if (elementInView(el, 80)) { // Trigger animation when element is 80% in view
                displayScrollElement(el);
            } // Optional: else { hideScrollElement(el); } // To reset animation when scrolling up
        });
    }

    // Initial check in case elements are already in view on load
    handleScrollAnimation();
    window.addEventListener('scroll', handleScrollAnimation);

    // --- Active Nav Link Highlighting --- //
    const sections = document.querySelectorAll('section[id]');
    const navHeight = document.querySelector('.navbar').offsetHeight;

    function highlightNavLink() {
        let scrollY = window.pageYOffset;
        let currentSection = '';

        sections.forEach(section => {
            const sectionTop = section.offsetTop - navHeight - 50; // Add some offset
            const sectionHeight = section.offsetHeight;

            if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
                currentSection = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSection}`) {
                link.classList.add('active');
            }
        });

        // Special case for top of the page (highlight 'About')
        if (scrollY < sections[0].offsetTop - navHeight - 50) {
             navLinks.forEach(link => link.classList.remove('active'));
             const aboutLink = document.querySelector('.nav-link[href="#about"]');
             if(aboutLink) aboutLink.classList.add('active');
        }
    }

    window.addEventListener('scroll', highlightNavLink);
    // Initial call to set the active link on page load
    highlightNavLink();

});