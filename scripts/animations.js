// Animation Controller
class AnimationController {
    constructor() {
        this.animations = new Map();
        this.observers = new Map();
        this.init();
    }

    init() {
        this.setupIntersectionObservers();
        this.setupScrollAnimations();
        this.setupHoverEffects();
        this.setupLoadAnimations();
    }

    setupIntersectionObservers() {
        // Fade in animation observer
        const fadeInObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.triggerFadeIn(entry.target);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });

        // Scale in animation observer
        const scaleInObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.triggerScaleIn(entry.target);
                }
            });
        }, {
            threshold: 0.2
        });

        // Slide in animation observer
        const slideInObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.triggerSlideIn(entry.target);
                }
            });
        }, {
            threshold: 0.15
        });

        this.observers.set('fadeIn', fadeInObserver);
        this.observers.set('scaleIn', scaleInObserver);
        this.observers.set('slideIn', slideInObserver);

        // Observe elements
        this.observeElements();
    }

    observeElements() {
        // Elements for fade in animation
        const fadeInElements = document.querySelectorAll('.animate-on-scroll');
        fadeInElements.forEach(el => {
            this.observers.get('fadeIn').observe(el);
        });

        // Elements for scale in animation
        const scaleInElements = document.querySelectorAll('.skill-category, .project-card');
        scaleInElements.forEach(el => {
            this.observers.get('scaleIn').observe(el);
        });

        // Elements for slide in animation
        const slideInElements = document.querySelectorAll('.timeline-item, .contact-item');
        slideInElements.forEach(el => {
            this.observers.get('slideIn').observe(el);
        });
    }

    triggerFadeIn(element) {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        
        requestAnimationFrame(() => {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        });
    }

    triggerScaleIn(element) {
        element.style.opacity = '0';
        element.style.transform = 'scale(0.8)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        
        requestAnimationFrame(() => {
            element.style.opacity = '1';
            element.style.transform = 'scale(1)';
        });
    }

    triggerSlideIn(element) {
        const direction = element.dataset.slideDirection || 'up';
        let initialTransform = '';
        
        switch (direction) {
            case 'up':
                initialTransform = 'translateY(50px)';
                break;
            case 'down':
                initialTransform = 'translateY(-50px)';
                break;
            case 'left':
                initialTransform = 'translateX(-50px)';
                break;
            case 'right':
                initialTransform = 'translateX(50px)';
                break;
        }
        
        element.style.opacity = '0';
        element.style.transform = initialTransform;
        element.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        
        requestAnimationFrame(() => {
            element.style.opacity = '1';
            element.style.transform = 'translate(0, 0)';
        });
    }

    setupScrollAnimations() {
        let ticking = false;
        
        const handleScroll = () => {
            if (!ticking) {
                requestAnimationFrame(() => {
                    this.updateScrollAnimations();
                    ticking = false;
                });
                ticking = true;
            }
        };

        window.addEventListener('scroll', handleScroll);
    }

    updateScrollAnimations() {
        const scrollTop = window.pageYOffset;
        const windowHeight = window.innerHeight;
        
        // Parallax elements
        const parallaxElements = document.querySelectorAll('.parallax-element');
        parallaxElements.forEach(element => {
            const speed = parseFloat(element.dataset.speed) || 0.5;
            const rect = element.getBoundingClientRect();
            const elementTop = rect.top + scrollTop;
            const elementHeight = rect.height;
            
            if (elementTop < scrollTop + windowHeight && elementTop + elementHeight > scrollTop) {
                const yPos = -(scrollTop - elementTop) * speed;
                element.style.transform = `translateY(${yPos}px)`;
            }
        });

        // Floating elements
        const floatingElements = document.querySelectorAll('.floating-element');
        floatingElements.forEach((element, index) => {
            const speed = parseFloat(element.dataset.speed) || 1;
            const amplitude = 20;
            const frequency = 0.002;
            const phase = index * Math.PI / 4;
            
            const yOffset = Math.sin(scrollTop * frequency + phase) * amplitude * speed;
            element.style.transform = `translateY(${yOffset}px)`;
        });
    }

    setupHoverEffects() {
        // Magnetic effect for buttons
        const magneticElements = document.querySelectorAll('.magnetic-button, .btn');
        magneticElements.forEach(element => {
            this.addMagneticEffect(element);
        });

        // Tilt effect for cards
        const tiltElements = document.querySelectorAll('.project-card, .skill-category');
        tiltElements.forEach(element => {
            this.addTiltEffect(element);
        });

        // Ripple effect for buttons
        const rippleElements = document.querySelectorAll('.btn, .social-link');
        rippleElements.forEach(element => {
            this.addRippleEffect(element);
        });
    }

    addMagneticEffect(element) {
        element.addEventListener('mousemove', (e) => {
            const rect = element.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            
            const moveX = x * 0.15;
            const moveY = y * 0.15;
            
            element.style.transform = `translate(${moveX}px, ${moveY}px)`;
        });

        element.addEventListener('mouseleave', () => {
            element.style.transform = 'translate(0, 0)';
        });
    }

    addTiltEffect(element) {
        element.addEventListener('mousemove', (e) => {
            const rect = element.getBoundingClientRect();
            const centerX = rect.left + rect.width / 2;
            const centerY = rect.top + rect.height / 2;
            
            const x = (e.clientX - centerX) / (rect.width / 2);
            const y = (e.clientY - centerY) / (rect.height / 2);
            
            const tiltX = y * 10;
            const tiltY = x * -10;
            
            element.style.transform = `perspective(1000px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale3d(1.05, 1.05, 1.05)`;
        });

        element.addEventListener('mouseleave', () => {
            element.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
        });
    }

    addRippleEffect(element) {
        element.addEventListener('click', (e) => {
            const ripple = document.createElement('span');
            const rect = element.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.cssText = `
                position: absolute;
                border-radius: 50%;
                background: rgba(255, 255, 255, 0.3);
                transform: scale(0);
                animation: ripple 0.6s linear;
                left: ${x}px;
                top: ${y}px;
                width: ${size}px;
                height: ${size}px;
                pointer-events: none;
            `;
            
            element.style.position = 'relative';
            element.style.overflow = 'hidden';
            element.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    }

    setupLoadAnimations() {
        window.addEventListener('load', () => {
            this.triggerLoadAnimations();
        });
    }

    triggerLoadAnimations() {
        // Animate hero content
        const heroElements = document.querySelectorAll('.hero-title, .hero-subtitle, .hero-description, .hero-buttons, .hero-social');
        heroElements.forEach((element, index) => {
            setTimeout(() => {
                element.classList.add('animate-fade-in-up');
            }, index * 200);
        });

        // Animate floating elements
        const floatingElements = document.querySelectorAll('.floating-element');
        floatingElements.forEach((element, index) => {
            setTimeout(() => {
                element.classList.add('animate-fade-in');
            }, 1000 + index * 300);
        });
    }

    // Text typing animation
    typeText(element, text, speed = 100) {
        let i = 0;
        element.textContent = '';
        
        const typeInterval = setInterval(() => {
            if (i < text.length) {
                element.textContent += text.charAt(i);
                i++;
            } else {
                clearInterval(typeInterval);
            }
        }, speed);
    }

    // Counter animation
    animateCounter(element, start, end, duration = 2000) {
        const range = end - start;
        const minTimer = 50;
        const stepTime = Math.abs(Math.floor(duration / range));
        const timer = Math.max(stepTime, minTimer);
        
        let current = start;
        const increment = end > start ? 1 : -1;
        
        const updateCounter = () => {
            current += increment;
            element.textContent = current;
            
            if (current !== end) {
                setTimeout(updateCounter, timer);
            }
        };
        
        updateCounter();
    }

    // Progress bar animation
    animateProgressBar(progressBar, targetWidth, duration = 1500) {
        let currentWidth = 0;
        const increment = targetWidth / (duration / 16); // 60fps
        
        const animate = () => {
            currentWidth += increment;
            if (currentWidth >= targetWidth) {
                currentWidth = targetWidth;
                progressBar.style.width = currentWidth + '%';
                return;
            }
            
            progressBar.style.width = currentWidth + '%';
            requestAnimationFrame(animate);
        };
        
        animate();
    }

    // Stagger animation
    staggerAnimation(elements, animationClass, delay = 100) {
        elements.forEach((element, index) => {
            setTimeout(() => {
                element.classList.add(animationClass);
            }, index * delay);
        });
    }

    // Clean up observers
    destroy() {
        this.observers.forEach(observer => {
            observer.disconnect();
        });
        this.observers.clear();
        this.animations.clear();
    }
}

// Initialize animation controller
const animationController = new AnimationController();

// CSS for ripple animation
const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(rippleStyle);

// Export for global use
window.AnimationController = AnimationController;
window.animationController = animationController;
