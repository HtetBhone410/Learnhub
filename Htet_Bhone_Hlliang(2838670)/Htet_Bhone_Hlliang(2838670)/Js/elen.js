
        // DOM Elements
        const hamburger = document.getElementById('hamburger');
        const mobileNav = document.getElementById('mobile-nav');
        const videoFrame = document.getElementById('video-frame');
        const videoTitle = document.getElementById('video-title');
        const videoDescription = document.getElementById('video-description');
        const prevBtn = document.getElementById('prev-btn');
        const nextBtn = document.getElementById('next-btn');
        const playlistItems = document.querySelectorAll('.playlist-item');
        const progressBar = document.getElementById('progress-bar');
        const progressPercentage = document.getElementById('progress-percentage');
        const videoChecks = document.querySelectorAll('.video-check');

        // Course data
        const videos = [
            {
                id: 'qz0aGYrrlhU',
                title: 'Introduction to HTML',
                description: 'In this introductory video, we\'ll explore what HTML is, why it\'s important, and how it forms the foundation of every website. We\'ll also set up our development environment and create our first HTML page.',
                duration: '12:34'
            },
            {
                id: 'UB1O30fR-EE',
                title: 'HTML Document Structure',
                description: 'Learn about the basic structure of an HTML document, including the DOCTYPE declaration, html, head, and body elements. We\'ll also discuss the importance of proper document structure.',
                duration: '15:20'
            },
            {
                id: 'kMT54MPz9oE',
                title: 'HTML Headings and Paragraphs',
                description: 'Discover how to use heading tags (h1-h6) and paragraph tags to structure your content. We\'ll also cover line breaks, horizontal rules, and text formatting tags.',
                duration: '10:45'
            },
            {
                id: 'hrZqiCUx6pl',
                title: 'HTML Links and Images',
                description: 'Learn how to create hyperlinks to connect web pages and embed images in your HTML documents. We\'ll cover absolute vs relative URLs and image optimization.',
                duration: '18:12'
            },
            {
                id: '2QRZ6B5f2bI',
                title: 'HTML Lists',
                description: 'Explore the different types of lists in HTML: ordered lists, unordered lists, and definition lists. We\'ll also discuss nested lists and styling considerations.',
                duration: '09:30'
            },
            {
                id: 'Kq2izg_M9AE',
                title: 'HTML Tables',
                description: 'Learn how to create tables to display tabular data. We\'ll cover table structure, headers, captions, and how to make tables accessible.',
                duration: '14:25'
            },
            {
                id: 'fNcJuPLIzgo',
                title: 'HTML Forms',
                description: 'Discover how to create interactive forms to collect user input. We\'ll cover different form elements like text inputs, radio buttons, checkboxes, and submit buttons.',
                duration: '22:10'
            },
            {
                id: 'Z9u8G5cM1y8',
                title: 'HTML5 Semantic Elements',
                description: 'Explore the semantic elements introduced in HTML5, such as header, footer, article, section, and nav. Learn how they improve accessibility and SEO.',
                duration: '16:40'
            },
            {
                id: 'qDPoFZ5CS2U',
                title: 'HTML Multimedia',
                description: 'Learn how to embed audio and video content in your web pages using the HTML5 audio and video elements. We\'ll also cover fallback content for older browsers.',
                duration: '13:55'
            },
            {
                id: 'qz0aGYrrlhU',
                title: 'Putting It All Together',
                description: 'In this final video, we\'ll build a complete web page using all the HTML elements we\'ve learned. We\'ll also discuss best practices and next steps in your web development journey.',
                duration: '19:05'
            }
        ];

        // Track current video and watched videos
        let currentVideoIndex = 0;
        const watchedVideos = new Set();

        // Initialize the page
        function init() {
            // Set up event listeners for playlist items
            playlistItems.forEach((item, index) => {
                item.addEventListener('click', () => {
                    playVideo(index);
                });
            });

            // Set up navigation buttons
            prevBtn.addEventListener('click', () => {
                if (currentVideoIndex > 0) {
                    playVideo(currentVideoIndex - 1);
                }
            });

            nextBtn.addEventListener('click', () => {
                if (currentVideoIndex < videos.length - 1) {
                    playVideo(currentVideoIndex + 1);
                }
            });

            // Mark current video as watched after a delay (simulating watching)
            setTimeout(() => {
                markVideoAsWatched(currentVideoIndex);
            }, 5000);
        }

        // Play a specific video
        function playVideo(index) {
            // Update current video index
            currentVideoIndex = index;

            // Update video player
            videoFrame.src = `https://www.youtube.com/embed/${videos[index].id}`;
            videoTitle.textContent = videos[index].title;
            videoDescription.textContent = videos[index].description;

            // Update playlist active state
            playlistItems.forEach((item, i) => {
                if (i === index) {
                    item.classList.add('active');
                } else {
                    item.classList.remove('active');
                }
            });

            // Update navigation buttons
            prevBtn.disabled = index === 0;
            nextBtn.disabled = index === videos.length - 1;

            // Mark video as watched if not already
            markVideoAsWatched(index);

            // Update progress
            updateProgress();
        }

        // Mark a video as watched
        function markVideoAsWatched(index) {
            watchedVideos.add(index);
            videoChecks[index].classList.add('checked');
        }

        // Update progress bar and percentage
        function updateProgress() {
            const progress = (watchedVideos.size / videos.length) * 100;
            progressBar.style.width = `${progress}%`;
            progressPercentage.textContent = `${Math.round(progress)}%`;
        }

        // Toggle mobile navigation
        hamburger.addEventListener('click', () => {
            mobileNav.classList.toggle('active');
        });

        // Initialize the page
        init();
