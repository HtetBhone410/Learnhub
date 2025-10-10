
        // DOM Elements
        const hamburger = document.getElementById('hamburger');
        const mobileNav = document.getElementById('mobile-nav');
        const filterBtns = document.querySelectorAll('.filter-btn');
        const bookCards = document.querySelectorAll('.book-card');
        const readBtns = document.querySelectorAll('.read-btn');
        const readerModal = document.getElementById('reader-modal');
        const closeReader = document.getElementById('close-reader');
        const prevPageBtn = document.getElementById('prev-page');
        const nextPageBtn = document.getElementById('next-page');
        const currentPageEl = document.getElementById('current-page');
        const totalPagesEl = document.getElementById('total-pages');
        const modalBookTitle = document.getElementById('modal-book-title');

        // Book content data
        const bookContents = {
            'clean-code': {
                title: 'Clean Code: A Handbook of Agile Software Craftsmanship',
                pages: [
                    `<h2>Chapter 1: Clean Code</h2>
                    <p>There are two parts to learning craftsmanship: knowledge and work. You must gain the knowledge of principles, patterns, practices, and heuristics that a craftsman knows, and you must also grind that knowledge into your fingers, eyes, and gut by working hard and practicing.</p>
                    
                    <p>We have all had to deal with code that is so bad that we were tempted to scrap it and start over. What is it that makes code bad? It might be that it's hard to understand, hard to modify, or full of duplication. It might be inconsistent, or it might use poor names for variables and functions.</p>`,
                    
                    `<h2>Chapter 2: Meaningful Names</h2>
                    <p>Names are everywhere in software. We name our variables, our functions, our arguments, classes, and packages. We name our source files and the directories that contain them. We name our jar files and war files and ear files. We name and name and name. Because we do so much of it, we'd better do it well.</p>
                    
                    <p>What follows are some simple rules for creating good names. Use Intention-Revealing Names. The name of a variable, function, or class should answer all the big questions. It should tell you why it exists, what it does, and how it is used. If a name requires a comment, then the name does not reveal its intent.</p>`,
                    
                    `<h2>Chapter 3: Functions</h2>
                    <p>Functions are the first line of organization in any program. You can think of them as paragraphs in a well-written article. In a well-written article, each paragraph has a single, clear purpose. In a well-written program, each function has a single, clear purpose.</p>
                    
                    <p>Functions should be small. How small? They should be hardly ever longer than 20 lines. The indent level of a function should not be greater than one or two. This, of course, makes the functions easier to read and understand.</p>`
                ]
            },
            'javascript-guide': {
                title: 'JavaScript: The Definitive Guide',
                pages: [
                    `<h2>Chapter 1: Introduction to JavaScript</h2>
                    <p>JavaScript is a high-level, dynamic, untyped, and interpreted programming language. It has been standardized in the ECMAScript language specification. Alongside HTML and CSS, JavaScript is one of the three core technologies of World Wide Web content production.</p>
                    
                    <p>JavaScript is a prototype-based scripting language with dynamic typing and first-class functions. This mix of features makes it a multi-paradigm language, supporting object-oriented, imperative, and functional programming styles.</p>`,
                    
                    `<h2>Chapter 2: Lexical Structure</h2>
                    <p>The lexical structure of a programming language is the set of elementary rules that specifies how you write programs in that language. It is the lowest-level syntax of a language: it specifies what variable names look like, the delimiter characters for comments, and how one program statement is separated from the next.</p>
                    
                    <p>JavaScript programs are written using the Unicode character set. Like many programming languages, JavaScript ignores spaces that appear between tokens in programs. For the most part, JavaScript also ignores line breaks.</p>`
                ]
            }
            // Additional book contents would be added here
        };

        // Current reading state
        let currentBook = null;
        let currentPage = 1;

        // Toggle mobile navigation
        hamburger.addEventListener('click', () => {
            mobileNav.classList.toggle('active');
        });

        // Filter books by category
        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                // Remove active class from all buttons
                filterBtns.forEach(b => b.classList.remove('active'));
                // Add active class to clicked button
                btn.classList.add('active');
                
                const category = btn.getAttribute('data-category');
                
                // Show/hide books based on category
                bookCards.forEach(card => {
                    if (category === 'all' || card.getAttribute('data-category') === category) {
                        card.style.display = 'block';
                    } else {
                        card.style.display = 'none';
                    }
                });
            });
        });

        // Open e-reader modal
        readBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const bookId = btn.getAttribute('data-book');
                currentBook = bookId;
                currentPage = 1;
                
                // Set modal title
                modalBookTitle.textContent = bookContents[bookId].title;
                
                // Set book content
                document.getElementById('book-content').innerHTML = bookContents[bookId].pages[0];
                
                // Update pagination
                updatePagination();
                
                // Show modal
                readerModal.style.display = 'flex';
            });
        });

        // Close e-reader modal
        closeReader.addEventListener('click', () => {
            readerModal.style.display = 'none';
        });

        // Navigate pages
        prevPageBtn.addEventListener('click', () => {
            if (currentPage > 1) {
                currentPage--;
                document.getElementById('book-content').innerHTML = bookContents[currentBook].pages[currentPage - 1];
                updatePagination();
            }
        });

        nextPageBtn.addEventListener('click', () => {
            if (currentPage < bookContents[currentBook].pages.length) {
                currentPage++;
                document.getElementById('book-content').innerHTML = bookContents[currentBook].pages[currentPage - 1];
                updatePagination();
            }
        });

        // Update pagination buttons and info
        function updatePagination() {
            currentPageEl.textContent = currentPage;
            totalPagesEl.textContent = bookContents[currentBook].pages.length;
            
            prevPageBtn.disabled = currentPage === 1;
            nextPageBtn.disabled = currentPage === bookContents[currentBook].pages.length;
        }

        // Close modal when clicking outside
        window.addEventListener('click', (e) => {
            if (e.target === readerModal) {
                readerModal.style.display = 'none';
            }
        });
    