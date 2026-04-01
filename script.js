
        // 1. Background Blob Animation
        anime({
            targets: '#blob1',
            translateX: () => anime.random(-150, 150),
            translateY: () => anime.random(-150, 150),
            scale: [1, 1.2, 1],
            duration: 15000,
            direction: 'alternate',
            loop: true,
            easing: 'easeInOutSine'
        });

        anime({
            targets: '#blob2',
            translateX: () => anime.random(-150, 150),
            translateY: () => anime.random(-150, 150),
            scale: [1, 1.1, 1],
            duration: 18000,
            direction: 'alternate',
            loop: true,
            easing: 'easeInOutSine'
        });

        // 2. Dual Cursor System
        const cursor = document.querySelector('.cursor');
        const follower = document.querySelector('.cursor-follower');
        let mouseX = 0, mouseY = 0;
        let cursorX = 0, cursorY = 0;
        let followerX = 0, followerY = 0;

        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
        });

        function animateCursor() {
            // Main cursor
            cursorX += (mouseX - cursorX) * 0.2;
            cursorY += (mouseY - cursorY) * 0.2;
            cursor.style.left = cursorX - 6 + 'px';
            cursor.style.top = cursorY - 6 + 'px';

            // Follower cursor
            followerX += (mouseX - followerX) * 0.08;
            followerY += (mouseY - followerY) * 0.08;
            follower.style.left = followerX - 20 + 'px';
            follower.style.top = followerY - 20 + 'px';

            requestAnimationFrame(animateCursor);
        }
        animateCursor();

        // Cursor interactions - white dot grows on interactive elements
        document.querySelectorAll('button, .project-card, .nav-item').forEach(el => {
            el.addEventListener('mouseenter', () => {
                cursor.style.transform = 'scale(3)';
                cursor.style.opacity = '0.6';
                follower.style.transform = 'scale(1.5)';
                follower.style.borderColor = 'rgba(255, 255, 255, 1)';
            });
            el.addEventListener('mouseleave', () => {
                cursor.style.transform = 'scale(1)';
                cursor.style.opacity = '1';
                follower.style.transform = 'scale(1)';
                follower.style.borderColor = 'rgba(255, 255, 255, 0.8)';
            });
        });

        // 3. iOS 26 Button Haptic Effect
        document.querySelectorAll('.ios-btn').forEach(btn => {
            btn.addEventListener('mousedown', function(e) {
                // Squish effect
                anime({
                    targets: this,
                    scale: 0.92,
                    duration: 200,
                    easing: 'easeOutQuad'
                });

                // Ripple
                const ripple = document.createElement('div');
                ripple.classList.add('ripple');
                this.appendChild(ripple);
                
                const rect = this.getBoundingClientRect();
                const size = Math.max(rect.width, rect.height);
                ripple.style.width = ripple.style.height = `${size}px`;
                ripple.style.left = `${e.clientX - rect.left - size/2}px`;
                ripple.style.top = `${e.clientY - rect.top - size/2}px`;

                anime({
                    targets: ripple,
                    scale: [0, 2.5],
                    opacity: [0.5, 0],
                    duration: 800,
                    easing: 'easeOutExpo',
                    complete: () => ripple.remove()
                });
            });

            btn.addEventListener('mouseup', function() {
                anime({
                    targets: this,
                    scale: 1,
                    duration: 500,
                    easing: 'spring(1, 80, 10, 0)'
                });
            });
        });

        // 4. Hero Staggered Reveal
        anime.timeline({
            easing: 'easeOutExpo'
        })
        .add({
            targets: '.hero-label',
            opacity: [0, 1],
            translateY: [30, 0],
            duration: 1200,
            delay: 300
        })
        .add({
            targets: '#title',
            opacity: [0, 1],
            translateY: [50, 0],
            duration: 1500
        }, '-=800')
        .add({
            targets: '.hero-description',
            opacity: [0, 1],
            translateY: [30, 0],
            duration: 1200
        }, '-=1000')
        .add({
            targets: '.hero-cta',
            opacity: [0, 1],
            scale: [0.8, 1],
            duration: 1000,
            easing: 'spring(1, 80, 10, 0)'
        }, '-=600');

        // Nav Dock appears on scroll
        const navDock = document.querySelector('.nav-dock');
        window.addEventListener('scroll', () => {
            if (window.scrollY > 300) {
                navDock.classList.add('visible');
            } else {
                navDock.classList.remove('visible');
            }
        });

        // 5. Magnetic Title Effect
        const title = document.getElementById('title');
        title.addEventListener('mousemove', (e) => {
            const rect = title.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            
            anime({
                targets: title,
                translateX: x * 0.08,
                translateY: y * 0.08,
                duration: 300,
                easing: 'easeOutExpo'
            });
        });

        title.addEventListener('mouseleave', () => {
            anime({
                targets: title,
                translateX: 0,
                translateY: 0,
                duration: 600,
                easing: 'spring(1, 80, 10, 0)'
            });
        });

        // 6. Scroll-triggered Project Cards
        const observerOptions = {
            threshold: 0.15,
            rootMargin: '0px 0px -100px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry, index) => {
                if (entry.isIntersecting) {
                    anime({
                        targets: entry.target,
                        opacity: [0, 1],
                        translateY: [40, 0],
                        delay: index * 150,
                        duration: 1200,
                        easing: 'spring(1, 80, 10, 0)'
                    });
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        document.querySelectorAll('.project-card').forEach(card => {
            observer.observe(card);
        });

        // 7. Project Image Zoom on Hover
        document.querySelectorAll('.project-card').forEach(card => {
            const img = card.querySelector('.project-image');
            
            card.addEventListener('mouseenter', () => {
                anime({
                    targets: img,
                    scale: 1.08,
                    duration: 600,
                    easing: 'spring(1, 80, 10, 0)'
                });
            });
            
            card.addEventListener('mouseleave', () => {
                anime({
                    targets: img,
                    scale: 1,
                    duration: 600, 
                    easing: 'spring(1, 80, 10, 0)'
                });
            });
        });

        // 8. Nav Dock Spring Animation
        document.querySelectorAll('.nav-item').forEach(link => {
            link.addEventListener('mouseenter', function() {
                anime({
                    targets: this,
                    scale: 1.1,
                    translateY: -3,
                    duration: 400,
                    easing: 'spring(1, 80, 10, 0)'
                });
            });
            
            link.addEventListener('mouseleave', function() {.
                anime({
                    targets: this,
                    scale: 1,
                    translateY: 0,
                    duration: 400,
                    easing: 'spring(1, 80, 10, 0)'
                });
            });
        });

        // 9. Smooth Scroll Navigation
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            });
        });

        // Main CTA scroll to projects
        document.getElementById('main-cta').addEventListener('click', () => {
            document.getElementById('work').scrollIntoView({ behavior: 'smooth' });
        });
    