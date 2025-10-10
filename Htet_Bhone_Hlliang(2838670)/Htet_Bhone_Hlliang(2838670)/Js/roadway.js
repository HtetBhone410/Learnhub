
        // DOM Elements
        const hamburger = document.getElementById('hamburger');
        const mobileNav = document.getElementById('mobile-nav');
        const roadmapNavBtns = document.querySelectorAll('.roadmap-nav-btn');
        const roadmapSections = document.querySelectorAll('.roadmap-section');

        // Toggle mobile navigation
        hamburger.addEventListener('click', () => {
            mobileNav.classList.toggle('active');
        });

        // Roadmap navigation
        roadmapNavBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                // Remove active class from all buttons and sections
                roadmapNavBtns.forEach(b => b.classList.remove('active'));
                roadmapSections.forEach(section => section.classList.remove('active'));
                
                // Add active class to clicked button
                btn.classList.add('active');
                
                // Show corresponding roadmap section
                const roadmapId = btn.getAttribute('data-roadmap');
                document.getElementById(`${roadmapId}-roadmap`).classList.add('active');
            });
        });
