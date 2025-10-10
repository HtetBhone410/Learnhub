
        // DOM Elements
        const hamburger = document.getElementById('hamburger');
        const mobileNav = document.getElementById('mobile-nav');
        const loginBtn = document.getElementById('login-btn');
        const signupBtn = document.getElementById('signup-btn');
        const loginModal = document.getElementById('login-modal');
        const signupModal = document.getElementById('signup-modal');
        const successModal = document.getElementById('success-modal');
        const faqModal = document.getElementById('faq-modal');
        const closeLogin = document.getElementById('close-login');
        const closeSignup = document.getElementById('close-signup');
        const switchToSignup = document.getElementById('switch-to-signup');
        const switchToLogin = document.getElementById('switch-to-login');
        const loginForm = document.getElementById('login-form');
        const signupForm = document.getElementById('signup-form');
        const successOk = document.getElementById('success-ok');
        const faqOk = document.getElementById('faq-ok');
        const successMessage = document.getElementById('success-message');
        const faqLinks = document.querySelectorAll('#faq-link, #mobile-faq-link, #footer-faq-link');

        // Slideshow functionality
        let currentSlide = 0;
        const slides = document.querySelectorAll('.slide');
        
        function showSlide(n) {
            slides.forEach(slide => slide.classList.remove('active'));
            slides[n].classList.add('active');
        }
        
        function nextSlide() {
            currentSlide = (currentSlide + 1) % slides.length;
            showSlide(currentSlide);
        }
        
        // Auto-advance slides
        setInterval(nextSlide, 5000);
        
        // Toggle mobile navigation
        hamburger.addEventListener('click', () => {
            mobileNav.classList.toggle('active');
        });
        
        // Modal open/close functionality
        loginBtn.addEventListener('click', () => {
            loginModal.style.display = 'flex';
        });
        
        signupBtn.addEventListener('click', () => {
            signupModal.style.display = 'flex';
        });
        
        closeLogin.addEventListener('click', () => {
            loginModal.style.display = 'none';
        });
        
        closeSignup.addEventListener('click', () => {
            signupModal.style.display = 'none';
        });
        
        switchToSignup.addEventListener('click', (e) => {
            e.preventDefault();
            loginModal.style.display = 'none';
            signupModal.style.display = 'flex';
        });
        
        switchToLogin.addEventListener('click', (e) => {
            e.preventDefault();
            signupModal.style.display = 'none';
            loginModal.style.display = 'flex';
        });
        
        successOk.addEventListener('click', () => {
            successModal.style.display = 'none';
        });
        
        faqOk.addEventListener('click', () => {
            faqModal.style.display = 'none';
        });
        
        // FAQ links
        faqLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                faqModal.style.display = 'flex';
            });
        });
        
        // Form submission
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            loginModal.style.display = 'none';
            successMessage.textContent = 'Login Successful';
            successModal.style.display = 'flex';
        });
        
        signupForm.addEventListener('submit', (e) => {
            e.preventDefault();
            signupModal.style.display = 'none';
            successMessage.textContent = 'Sign Up Successful';
            successModal.style.display = 'flex';
        });
        
        // Close modals when clicking outside
        window.addEventListener('click', (e) => {
            if (e.target === loginModal) {
                loginModal.style.display = 'none';
            }
            if (e.target === signupModal) {
                signupModal.style.display = 'none';
            }
            if (e.target === successModal) {
                successModal.style.display = 'none';
            }
            if (e.target === faqModal) {
                faqModal.style.display = 'none';
            }
        });
        
        // Animated counting for dashboard
        function animateCounter(id, target, duration) {
            let current = 0;
            const increment = target / (duration / 16); // 60fps
            const element = document.getElementById(id);
            
            function updateCounter() {
                current += increment;
                if (current < target) {
                    element.textContent = Math.floor(current);
                    requestAnimationFrame(updateCounter);
                } else {
                    element.textContent = target;
                }
            }
            
            updateCounter();
        }
        
        // Start counters when page loads
        window.addEventListener('load', () => {
            setTimeout(() => {
                animateCounter('courses-count', 45, 2000);
                animateCounter('library-count', 150, 2000);
                animateCounter('students-count', 5000, 2000);
            }, 500);
        });
    