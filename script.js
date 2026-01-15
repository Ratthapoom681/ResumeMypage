// CYBER_RESUME.JS - INTERACTIVE CYBERPUNK FUNCTIONALITY

// Global variable to track skill animation state
let hasAnimatedOnce = false;

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all cyber systems
    initBootSequence();
    initSmoothScrolling();
    initTypingEffects();
    initGlitchEffects();
    initCursorEffect();
    initParallaxEffects();
    initProjectInteractions();
    initContactForm();
    initScrollRevealAnimations();
    initDustEffect();
    
    // Remove old references to deleted functions
    console.log('🧹 Removing old animation function references');
    
    // Debug: Check if scroll reveal is working
    setTimeout(() => {
        if (window.debugScrollReveal) {
            window.debugScrollReveal.getStatus();
        }
    }, 2000);
});
    
    // Fallback: Trigger skill animation after page load
    window.addEventListener('load', function() {
        setTimeout(() => {
            const skillFills = document.querySelectorAll('.skill-fill');
            if (skillFills.length > 0) {
                // Check if skills are already animated
                let needsAnimation = false;
                skillFills.forEach(skill => {
                    if (skill.style.width === '0%' || skill.style.width === '') {
                        needsAnimation = true;
                    }
                });
                
                if (needsAnimation && !hasAnimatedOnce) {
                    console.log('Fallback: Triggering skill animations');
                    skillFills.forEach((skill, index) => {
                        const level = skill.getAttribute('data-level');
                        skill.style.transition = 'none';
                        skill.style.width = '0%';
                        void skill.offsetHeight;
                        skill.style.transition = 'width 1.5s ease';
                        setTimeout(() => {
                            skill.style.width = level + '%';
                        }, 4000 + (index * 100)); // After boot sequence + stagger
                    });
                    hasAnimatedOnce = true;
                }
            }
        }, 5000);
    });

// ===== BOOT SEQUENCE =====
function initBootSequence() {
    const bootSequence = document.getElementById('boot-sequence');
    const mainInterface = document.getElementById('main-interface');
    
    setTimeout(() => {
        bootSequence.style.opacity = '0';
        setTimeout(() => {
            bootSequence.style.display = 'none';
            mainInterface.classList.add('active');
        }, 1000);
    }, 3000);
}

// ===== SMOOTH SCROLLING =====
function initSmoothScrolling() {
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                console.log('Navigating to:', targetId);
                const navHeight = document.querySelector('.nav-terminal').offsetHeight;
                const offsetTop = targetSection.offsetTop - navHeight - 20;
                
                console.log('Target section offset:', targetSection.offsetTop, 'Nav height:', navHeight, 'Final offset:', offsetTop);
                
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start',
                    inline: 'nearest'
                });
                
                // Alternative method if scrollIntoView doesn't work
                setTimeout(() => {
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }, 100);
                
                // Add active state to nav
                navLinks.forEach(l => l.classList.remove('active'));
                this.classList.add('active');
                
                // Trigger skill animation if navigating to skills section and it was already animated
                if (targetId === '#skills') {
                    setTimeout(() => {
                        const skillsSection = document.getElementById('skills');
                        const skillFills = skillsSection.querySelectorAll('.skill-fill');
                        
                        // Check if any skill bar has already been set (was animated before)
                        const wasAnimated = Array.from(skillFills).some(skill => skill.style.width !== '' && skill.style.width !== '0%');
                        
                        if (wasAnimated) {
                            console.log('Navigation-based skill animation trigger');
                            // Trigger re-animation
                            skillFills.forEach((skill, index) => {
                                const level = skill.getAttribute('data-level');
                                skill.style.transition = 'none';
                                skill.style.width = '0%';
                                void skill.offsetHeight;
                                skill.style.transition = 'width 1.5s ease';
                                setTimeout(() => {
                                    skill.style.width = level + '%';
                                }, index * 100);
                            });
                        }
                    }, 800);
                }
            } else {
                console.log('Target section not found:', targetId);
            }
        });
    });
}

{ threshold: 0.2 }
observer.observe(skillsSection);

// ===== SCROLL REVEAL ANIMATIONS =====
function initScrollRevealAnimations() {
    // Configuration for scroll reveal system
    const config = {
        threshold: 0.2,           // When to trigger animation (0.1-0.4)
        staggerDelay: 150,        // ⚡ SPEED CONTROL: Delay between elements (ms) - LOWER = FASTER
        animationDuration: 800,     // Base animation speed (ms) - LOWER = FASTER
        resetOnExit: true,        // Reset when leaving viewport
        mobileOptimized: true      // Better performance on mobile
    };
    
    // Elements to animate with their animation types
    const revealElements = [
        {
            selector: '.skill-item',
            animation: 'fade-up',
            container: '#skills'
        },
        {
            selector: '.timeline-item',
            animation: 'fade-up',
            container: '#experience'
        },
        {
            selector: '.project-card',
            animation: 'scale',
            container: '#projects'
        },
        {
            selector: '.node-item',
            animation: 'fade-left',
            container: '#contact'
        }
    ];
    
    // Store observer references for cleanup
    const observers = new Map();
    
    // Create reveal animation for each element type
    revealElements.forEach(({ selector, animation, container }) => {
        const elements = document.querySelectorAll(selector);
        if (elements.length === 0) return;
        
        console.log(`🎯 Initializing scroll reveal for: ${selector} (${elements.length} elements)`);
        
        // Add reveal classes to all elements
        elements.forEach(element => {
            element.classList.add('reveal');
            element.classList.add(`reveal-${animation}`);
        });
        
        // Create intersection observer for this container
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                const elementsInContainer = entry.target.querySelectorAll(selector);
                
                if (entry.isIntersecting) {
                    // Elements entering viewport - animate them
                    console.log(`📍 ${selector} entering viewport`);
                    
                    elementsInContainer.forEach((element, index) => {
                        setTimeout(() => {
                            element.classList.add('active');
                            console.log(`✨ Animated ${selector}[${index}] with ${animation}`);
                        }, index * config.staggerDelay);
                    });
                    
                } else if (config.resetOnExit) {
                    // Elements leaving viewport - reset them
                    console.log(`📍 ${selector} leaving viewport - resetting`);
                    
                    elementsInContainer.forEach(element => {
                        element.classList.remove('active');
                    });
                }
            });
        }, {
            threshold: config.threshold,
            rootMargin: '0px'
        });
        
        // Observe the container
        const containerElement = document.querySelector(container);
        if (containerElement) {
            observer.observe(containerElement);
            observers.set(selector, observer);
            console.log(`👀 Observer attached to ${container}`);
        }
    });
    
    // Performance optimization for mobile
    if (config.mobileOptimized && window.innerWidth <= 768) {
        console.log('📱 Mobile mode - reducing animation frequency');
        // Reduce stagger delay on mobile for better performance
        revealElements.forEach(({ selector }) => {
            const elements = document.querySelectorAll(selector);
            elements.forEach((element, index) => {
                // Reduce delay on mobile
                const mobileDelay = Math.min(index * 50, 200);
                element.style.transitionDelay = `${mobileDelay}ms`;
            });
        });
    }
    
    // Cleanup function
    const cleanup = () => {
        console.log('🧹 Cleaning up scroll reveal observers');
        observers.forEach((observer, selector) => {
            observer.disconnect();
            console.log(`🔌 Disconnected observer for ${selector}`);
        });
    };
    
    // Handle resize
    const handleResize = () => {
        console.log('📐 Window resized - checking animations');
        // Briefly pause and restart animations on resize
        revealElements.forEach(({ selector }) => {
            const elements = document.querySelectorAll(selector);
            elements.forEach(element => {
                element.classList.remove('active');
            });
            
            setTimeout(() => {
                elements.forEach((element, index) => {
                    setTimeout(() => {
                        element.classList.add('active');
                    }, index * config.staggerDelay);
                });
            }, 100);
        });
    };
    
    // Add resize listener with debounce
    let resizeTimeout;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(handleResize, 250);
    });
    
    console.log('🎬 Scroll reveal animations initialized');
    console.log(`⚙️ Config: threshold=${config.threshold}, delay=${config.staggerDelay}ms, reset=${config.resetOnExit}`);
    
    return {
        cleanup,
        reanimate: (selector) => {
            const elements = document.querySelectorAll(selector);
            elements.forEach((element, index) => {
                element.classList.remove('active');
                setTimeout(() => {
                    element.classList.add('active');
                }, index * config.staggerDelay);
            });
        }
    };
}



// ===== TYPING EFFECTS =====
function initTypingEffects() {
    const typingTexts = document.querySelectorAll('.typing-text');
    
    typingTexts.forEach(element => {
        const text = element.getAttribute('data-text');
        let index = 0;
        
        function typeText() {
            if (index < text.length) {
                element.textContent = text.substring(0, index + 1);
                index++;
                setTimeout(typeText, 100);
            } else {
                // Restart typing after a pause
                setTimeout(() => {
                    element.textContent = '';
                    index = 0;
                    typeText();
                }, 3000);
            }
        }
        
        // Start typing after boot sequence
        setTimeout(typeText, 3500);
    });
}

// ===== GLITCH EFFECTS =====
function initGlitchEffects() {
    const glitchElements = document.querySelectorAll('.name-glitch');
    
    glitchElements.forEach(element => {
        setInterval(() => {
            element.style.animation = 'none';
            setTimeout(() => {
                element.style.animation = '';
            }, 10);
        }, 5000);
    });
}

// ===== CURSOR PARTICLE EFFECT =====
function initCursorEffect() {
    let particleTimer;
    
    document.addEventListener('mousemove', (e) => {
        // Create particles with controlled frequency
        if (!particleTimer) {
            particleTimer = setTimeout(() => {
                createCursorParticle(e.clientX, e.clientY);
                particleTimer = null;
            }, 50);
        }
    });
    
    function createCursorParticle(x, y) {
        const particle = document.createElement('div');
        particle.className = 'cursor-particle';
        
        // Position at cursor
        particle.style.left = x + 'px';
        particle.style.top = y + 'px';
        
        // Random cyberpunk color
        const colors = [
            'var(--primary-cyan)', 
            'var(--primary-magenta)', 
            'var(--primary-green)',
            'var(--terminal-green)'
        ];
        const randomColor = colors[Math.floor(Math.random() * colors.length)];
        
        // Apply styles
        particle.style.background = randomColor;
        particle.style.boxShadow = `0 0 8px ${randomColor}`;
        
        // Random movement direction for fade
        const angle = Math.random() * Math.PI * 2;
        const distance = 20 + Math.random() * 30;
        const tx = Math.cos(angle) * distance;
        const ty = Math.sin(angle) * distance;
        
        particle.style.setProperty('--tx', tx + 'px');
        particle.style.setProperty('--ty', ty + 'px');
        
        document.body.appendChild(particle);
        
        // Remove particle after animation
        setTimeout(() => {
            particle.remove();
        }, 1500);
    }
    
    // Don't run on mobile devices
    if (window.innerWidth <= 768) {
        return;
    }
}

// ===== DUST EFFECT =====
function initDustEffect() {
    const dustElements = document.querySelectorAll('.nav-link, .project-card, .skill-item, .node-item, .timeline-item, .cyber-btn');
    
    dustElements.forEach(element => {
        element.addEventListener('mouseenter', function(e) {
            createDustBurst(e.clientX, e.clientY);
        });
    });
    
    function createDustBurst(x, y) {
        // Create burst effect
        const burst = document.createElement('div');
        burst.className = 'dust-burst';
        burst.style.left = x + 'px';
        burst.style.top = y + 'px';
        document.body.appendChild(burst);
        
        // Create individual dust particles
        const particleCount = 8 + Math.floor(Math.random() * 7); // 8-14 particles
        
        for (let i = 0; i < particleCount; i++) {
            setTimeout(() => {
                createDustParticle(x, y);
            }, i * 30); // Stagger particle creation
        }
        
        // Remove burst effect
        setTimeout(() => {
            burst.remove();
        }, 600);
    }
    
    function createDustParticle(x, y) {
        const particle = document.createElement('div');
        particle.className = 'dust-particle';
        
        // Random dust color
        const colorClasses = ['magenta', 'green', 'terminal', '']; // empty = default cyan
        const randomClass = colorClasses[Math.floor(Math.random() * colorClasses.length)];
        if (randomClass) {
            particle.classList.add(randomClass);
        }
        
        // Position at cursor
        particle.style.left = x + 'px';
        particle.style.top = y + 'px';
        
        // Random spread direction
        const angle = (Math.PI * 2 * i / particleCount) + (Math.random() - 0.5) * 0.5;
        const distance = 30 + Math.random() * 40; // 30-70px spread
        const dustX = Math.cos(angle) * distance;
        const dustY = Math.sin(angle) * distance;
        
        particle.style.setProperty('--dust-x', dustX + 'px');
        particle.style.setProperty('--dust-y', dustY + 'px');
        
        document.body.appendChild(particle);
        
        // Remove particle after animation
        setTimeout(() => {
            particle.remove();
        }, 1200);
    }
    
    // Don't run on mobile devices
    if (window.innerWidth <= 768) {
        return;
    }
}

// ===== PARALLAX EFFECTS =====
function initParallaxEffects() {
    const cyberGrid = document.querySelector('.cyber-grid');
    const scanlines = document.querySelector('.scanlines');
    
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        
        if (cyberGrid) {
            cyberGrid.style.transform = `translateY(${scrolled * 0.5}px)`;
        }
        
        if (scanlines) {
            scanlines.style.transform = `translateY(${scrolled * 0.3}px)`;
        }
    });
}

// ===== INTERSECTION OBSERVER =====
function initIntersectionObserver() {
    const sections = document.querySelectorAll('.section');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                
                // Update active nav
                const navLinks = document.querySelectorAll('.nav-link');
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === '#' + entry.target.id) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, { threshold: 0.1 });
    
    sections.forEach(section => {
        observer.observe(section);
    });
}

// ===== PROJECT INTERACTIONS =====
function initProjectInteractions() {
    const projectCards = document.querySelectorAll('.project-card');
    const cyberBtns = document.querySelectorAll('.cyber-btn');
    
    projectCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    cyberBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Create ripple effect
            const ripple = document.createElement('span');
            ripple.style.position = 'absolute';
            ripple.style.width = '20px';
            ripple.style.height = '20px';
            ripple.style.background = 'rgba(0, 255, 255, 0.5)';
            ripple.style.borderRadius = '50%';
            ripple.style.transform = 'translate(-50%, -50%)';
            ripple.style.pointerEvents = 'none';
            ripple.style.animation = 'ripple 0.6s ease-out';
            
            const rect = this.getBoundingClientRect();
            ripple.style.left = (e.clientX - rect.left) + 'px';
            ripple.style.top = (e.clientY - rect.top) + 'px';
            
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
            
            // Simulate project navigation
            console.log('Navigating to project...');
        });
    });
}

// ===== CONTACT FORM =====
function initContactForm() {
    const nodeItems = document.querySelectorAll('.node-item');
    
    nodeItems.forEach(node => {
        node.addEventListener('click', function() {
            const link = this.querySelector('.node-link');
            if (link && link.href !== '#') {
                // Create connection effect
                this.style.background = 'rgba(0, 255, 255, 0.2)';
                this.style.boxShadow = '0 0 20px rgba(0, 255, 255, 0.5)';
                
                setTimeout(() => {
                    this.style.background = '';
                    this.style.boxShadow = '';
                }, 300);
                
                // Open link in new tab
                window.open(link.href, '_blank');
            }
        });
    });
}

// ===== KEYBOARD NAVIGATION =====
document.addEventListener('keydown', function(e) {
    // Press 'Escape' to return to top
    if (e.key === 'Escape') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    
    // Press 'S' to manually trigger skill animations
    if (e.key === 's' || e.key === 'S') {
        const skillsSection = document.getElementById('skills');
        if (skillsSection) {
            const skillFills = skillsSection.querySelectorAll('.skill-fill');
            skillFills.forEach((skill, index) => {
                const level = skill.getAttribute('data-level');
                
                // Reset first then animate
                skill.style.transition = 'none';
                skill.style.width = '0%';
                skill.offsetHeight; // Force reflow
                
                skill.style.transition = 'width 1.5s ease';
                setTimeout(() => {
                    skill.style.width = level + '%';
                }, index * 100);
            });
        }
    }
    
    // Press 'D' for debug navigation
    if (e.key === 'd' || e.key === 'D') {
        debugNavigation();
    }
    
    // Press number keys for navigation
    const navLinks = document.querySelectorAll('.nav-link');
    if (e.key >= '1' && e.key <= '5') {
        const index = parseInt(e.key) - 1;
        if (navLinks[index]) {
            navLinks[index].click();
        }
    }
});

// ===== MATRIX RAIN EFFECT =====
function createMatrixRain() {
    const canvas = document.createElement('canvas');
    canvas.style.position = 'fixed';
    canvas.style.top = '0';
    canvas.style.left = '0';
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.pointerEvents = 'none';
    canvas.style.zIndex = '-1';
    canvas.style.opacity = '0.1';
    document.body.appendChild(canvas);
    
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    const matrix = "ABCDEFGHIJKLMNOPQRSTUVWXYZ123456789@#$%^&*()*&^%+-/~{[|`]}";
    const matrixArray = matrix.split("");
    
    const fontSize = 10;
    const columns = canvas.width / fontSize;
    
    const drops = [];
    for (let x = 0; x < columns; x++) {
        drops[x] = 1;
    }
    
    function drawMatrix() {
        ctx.fillStyle = 'rgba(0, 0, 0, 0.04)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        ctx.fillStyle = '#0F0';
        ctx.font = fontSize + 'px monospace';
        
        for (let i = 0; i < drops.length; i++) {
            const text = matrixArray[Math.floor(Math.random() * matrixArray.length)];
            ctx.fillText(text, i * fontSize, drops[i] * fontSize);
            
            if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
                drops[i] = 0;
            }
            drops[i]++;
        }
    }
    
    setInterval(drawMatrix, 35);
}

// ===== WINDOW RESIZE HANDLER =====
window.addEventListener('resize', function() {
    // Cursor particles handle themselves automatically
});

// ===== PERFORMANCE OPTIMIZATION =====
let ticking = false;
function requestTick(callback) {
    if (!ticking) {
        requestAnimationFrame(callback);
        ticking = true;
        setTimeout(() => { ticking = false; }, 100);
    }
}

// ===== EASTER EGG =====
let konamiCode = [];
const konamiPattern = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

document.addEventListener('keydown', function(e) {
    konamiCode.push(e.key);
    konamiCode = konamiCode.slice(-10);
    
    if (konamiCode.join(',') === konamiPattern.join(',')) {
        activateEasterEgg();
    }
});

function activateEasterEgg() {
    document.body.style.animation = 'glitch-1 0.3s infinite';
    createMatrixRain();
    
    setTimeout(() => {
        document.body.style.animation = '';
    }, 3000);
}

// ===== RIPPLE ANIMATION =====
const style = document.createElement('style');
style.textContent = `
    @keyframes ripple {
        to {
            width: 200px;
            height: 200px;
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ===== CONSOLE MESSAGE =====
console.log('%c CYBER_RESUME.SYSTEM ', 'background: #00ffff; color: #000; font-size: 20px; font-weight: bold; padding: 10px;');
console.log('%c System initialized successfully ', 'color: #00ff41; font-size: 12px;');
console.log('%c Ready for connection... ', 'color: #ff00ff; font-size: 12px;');

// ===== DEBUG NAVIGATION =====
function debugNavigation() {
    console.log('=== NAVIGATION DEBUG ===');
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach((link, index) => {
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        console.log(`Nav ${index + 1}: ${link.textContent} -> ${targetId}`);
        if (targetSection) {
            console.log(`  Section found: ${targetSection.tagName}#${targetSection.id}`);
            console.log(`  Section offset: ${targetSection.offsetTop}`);
        } else {
            console.log(`  Section NOT FOUND!`);
        }
    });
    console.log('========================');
}

// Run debug after page loads
setTimeout(debugNavigation, 1000);