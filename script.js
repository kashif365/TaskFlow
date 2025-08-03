
    // Animate elements on scroll
    document.addEventListener('DOMContentLoaded', function() {
        // Create particles
        createParticles();
        
        // Mobile menu toggle
        const mobileMenuButton = document.getElementById('mobileMenuButton');
        const mobileMenu = document.getElementById('mobileMenu');
        
        if (mobileMenuButton && mobileMenu) {
            mobileMenuButton.addEventListener('click', function() {
                mobileMenu.classList.toggle('active');
                this.innerHTML = mobileMenu.classList.contains('active') ? 
                    '<i class="fas fa-times"></i>' : '<i class="fas fa-bars"></i>';
            });
        }
        
        // Close mobile menu when clicking on a link
        document.querySelectorAll('#mobileMenu a').forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.remove('active');
                mobileMenuButton.innerHTML = '<i class="fas fa-bars"></i>';
            });
        });
        
        // Animate elements on scroll
        const animateElements = document.querySelectorAll('.animate-on-scroll');
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate');
                }
            });
        }, {
            threshold: 0.1
        });
        
        animateElements.forEach(el => observer.observe(el));
        
        // Smooth scrolling for navigation
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                e.preventDefault();
                
                const targetId = this.getAttribute('href');
                if (targetId === '#') return;
                
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    window.scrollTo({
                        top: targetElement.offsetTop - 100,
                        behavior: 'smooth'
                    });
                }
            });
        });
    });
    
    // Create animated particles
    function createParticles() {
        const particlesContainer = document.getElementById('particles');
        const particleCount = window.innerWidth < 768 ? 20 : 50;
        
        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.classList.add('particle');
            
            // Random properties
            const size = Math.random() * 3 + 1;
            const posX = Math.random() * 100;
            const delay = Math.random() * 10;
            const duration = Math.random() * 10 + 5;
            const opacity = Math.random() * 0.5 + 0.1;
            
            particle.style.width = `${size}px`;
            particle.style.height = `${size}px`;
            particle.style.left = `${posX}%`;
            particle.style.animationDelay = `${delay}s`;
            particle.style.animationDuration = `${duration}s`;
            particle.style.opacity = opacity;
            
            // Random color
            const colors = ['#00ffff', '#8a2be2', '#ff1493', '#00ffaa'];
            const color = colors[Math.floor(Math.random() * colors.length)];
            particle.style.background = color;
            
            particlesContainer.appendChild(particle);
        }
    }
    
    // Typing animation for the hero section
    const typingText = document.querySelector('.typing-animation');
    if (typingText) {
        const phrases = [
            "> Initializing next-gen workflow optimization",
            "> Loading quantum productivity modules",
            "> Syncing neural task networks",
            "> Preparing holographic interface"
        ];
        
        let currentPhrase = 0;
        let currentChar = 0;
        let isDeleting = false;
        let isEnd = false;
        
        function type() {
            isEnd = false;
            const fullTxt = phrases[currentPhrase];
            
            if (isDeleting) {
                currentChar--;
                typingText.textContent = fullTxt.substring(0, currentChar) + '|';
            } else {
                currentChar++;
                typingText.textContent = fullTxt.substring(0, currentChar) + '|';
            }
            
            if (!isDeleting && currentChar === fullTxt.length) {
                isEnd = true;
                isDeleting = true;
                setTimeout(type, 2000);
            } else if (isDeleting && currentChar === 0) {
                isDeleting = false;
                currentPhrase = (currentPhrase + 1) % phrases.length;
                setTimeout(type, 500);
            } else {
                const speed = isDeleting ? 50 : 100;
                setTimeout(type, speed + (Math.random() * 100));
            }
        }
        
        setTimeout(type, 1000);
    }
    
    // Adjust particles on resize
    window.addEventListener('resize', function() {
        const particlesContainer = document.getElementById('particles');
        particlesContainer.innerHTML = '';
        createParticles();
    });
