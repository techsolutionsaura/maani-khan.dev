document.addEventListener('DOMContentLoaded', function() {
    // Preloader
    const preloader = document.querySelector('.preloader');
    
    setTimeout(() => {
        preloader.classList.add('loaded');
        setTimeout(() => {
            preloader.style.display = 'none';
        }, 500);
    }, 1500);

    // Typing Effect
    const texts = [
        "UX/UI Designer",
        "Web Developer", 
        "Software Developer",
        "Cyber Security Expert",
        "Full Stack Developer"
    ];
    
    let textIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let isPaused = false;
    const typingSpeed = 100;
    const deletingSpeed = 50;
    const pauseDuration = 2000;
    
    function typeEffect() {
        const currentText = texts[textIndex];
        const typedTextElement = document.getElementById('typed-text');
        
        if (!isPaused) {
            if (!isDeleting && charIndex < currentText.length) {
                typedTextElement.textContent += currentText.charAt(charIndex);
                charIndex++;
                setTimeout(typeEffect, typingSpeed);
            } else if (!isDeleting && charIndex === currentText.length) {
                isPaused = true;
                setTimeout(() => {
                    isPaused = false;
                    isDeleting = true;
                    typeEffect();
                }, pauseDuration);
            } else if (isDeleting && charIndex > 0) {
                typedTextElement.textContent = currentText.substring(0, charIndex - 1);
                charIndex--;
                setTimeout(typeEffect, deletingSpeed);
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                textIndex = (textIndex + 1) % texts.length;
                setTimeout(typeEffect, 500);
            }
        }
    }
    
    // Start typing effect
    setTimeout(typeEffect, 1000);

    // Navigation
    const navItems = document.querySelectorAll('.nav-item');
    const sections = document.querySelectorAll('.content-section');
    
    navItems.forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Remove active class from all items
            navItems.forEach(i => i.classList.remove('active'));
            sections.forEach(s => s.classList.remove('active'));
            
            // Add active class to clicked item
            this.classList.add('active');
            
            // Show corresponding section
            const targetId = this.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            targetSection.classList.add('active');
            
            // Add animation
            targetSection.classList.add('animate-fade-in');
            
            // Scroll to top of section
            setTimeout(() => {
                targetSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }, 100);
        });
    });

    // CV Download Functionality
    const formatBtns = document.querySelectorAll('.format-btn');
    const shareBtns = document.querySelectorAll('.share-btn');
    const downloadCvBtn = document.querySelector('.download-cv-btn');
    const viewFullCvBtn = document.querySelector('.view-full-cv');
    
    function downloadCV(format) {
        showNotification(`Downloading CV in ${format.toUpperCase()} format...`);
        
        // Simulate download
        setTimeout(() => {
            showNotification('CV downloaded successfully!', 'success');
        }, 1500);
    }
    
    function shareCV(platform) {
        const text = "Check out Maani Khan's portfolio and CV!";
        const url = window.location.href;
        let shareUrl;
        
        switch(platform) {
            case 'whatsapp':
                shareUrl = `https://wa.me/?text=${encodeURIComponent(text + ' ' + url)}`;
                break;
            case 'email':
                shareUrl = `mailto:?subject=Maani Khan's Portfolio&body=${encodeURIComponent(text + '\n\n' + url)}`;
                break;
            case 'linkedin':
                shareUrl = `https://www.linkedin.com/shareArticle?mini=true&url=${encodeURIComponent(url)}&title=${encodeURIComponent(text)}`;
                break;
        }
        
        window.open(shareUrl, '_blank');
        showNotification(`Sharing via ${platform}...`);
    }
    
    formatBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const format = this.getAttribute('data-format');
            downloadCV(format);
        });
    });
    
    shareBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const platform = this.getAttribute('data-platform');
            shareCV(platform);
        });
    });
    
    if (downloadCvBtn) {
        downloadCvBtn.addEventListener('click', () => downloadCV('pdf'));
    }
    
    if (viewFullCvBtn) {
        viewFullCvBtn.addEventListener('click', () => {
            showNotification('Opening full CV preview...');
        });
    }

    // Contact Form
    const contactForm = document.getElementById('contactForm');
    const formResponse = document.getElementById('formResponse');
    const budgetSlider = document.getElementById('budget');
    const budgetDisplay = document.getElementById('budgetDisplay');
    
    if (budgetSlider && budgetDisplay) {
        budgetSlider.addEventListener('input', function() {
            const value = parseInt(this.value);
            budgetDisplay.textContent = `$${value.toLocaleString()}`;
        });
    }
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Show loading state
            const submitBtn = this.querySelector('.submit-btn');
            const originalText = submitBtn.innerHTML;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
            submitBtn.disabled = true;
            
            // Simulate API call
            setTimeout(() => {
                formResponse.innerHTML = `
                    <div class="success-message">
                        <i class="fas fa-check-circle"></i>
                        <div>
                            <strong>Message Sent Successfully!</strong>
                            <p>I'll get back to you within 24 hours. You'll receive a confirmation email shortly.</p>
                        </div>
                    </div>
                `;
                formResponse.style.display = 'block';
                
                // Reset form
                contactForm.reset();
                budgetDisplay.textContent = '$2,500';
                
                // Reset button
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
                
                // Hide response after 5 seconds
                setTimeout(() => {
                    formResponse.style.display = 'none';
                }, 5000);
                
                showNotification('Message sent successfully!', 'success');
            }, 2000);
        });
    }

    // Live Chat
    const chatInput = document.getElementById('chatInput');
    const sendMessageBtn = document.getElementById('sendMessage');
    const chatMessages = document.getElementById('chatMessages');
    const typingIndicator = document.getElementById('typingIndicator');
    const quickReplies = document.querySelectorAll('.quick-reply');
    const suggestionBtns = document.querySelectorAll('.suggestion-btn');
    
    const chatResponses = {
        "services": "I offer comprehensive services including UX/UI design, web development (frontend & backend), mobile app development, cybersecurity audits, and digital strategy consulting. Each project is tailored to client needs.",
        "availability": "Yes! I'm currently available for new projects. I can take on 1-2 major projects or several smaller ones. Let's schedule a call to discuss your requirements.",
        "portfolio": "You're currently viewing my portfolio! You can explore my projects in the 'Projects' section. I've worked with various industries including e-commerce, fintech, healthcare, and education.",
        "pricing": "Pricing depends on project scope, complexity, and timeline. I offer flexible engagement models: hourly ($50-80/hr), fixed-price projects, or monthly retainers. Contact me for a detailed quote.",
        "timeline": "Typical project timelines: UX/UI Design (2-4 weeks), Web Development (4-8 weeks), Full Applications (8-12 weeks). Timelines can be adjusted based on project priorities.",
        "contact": "You can reach me via: Email: info@maanikhan.dev, WhatsApp: +966 535142076, LinkedIn: linkedin.com/maani_dev. I typically respond within 2 hours during business hours.",
        "experience": "I have 5+ years of professional experience, working with companies like Toyota, Cisco, and various startups. My expertise spans UX design, full-stack development, and cybersecurity.",
        "default": "I'm here to help! Please ask specific questions about my services, availability, portfolio, or pricing. You can also use the quick suggestions below."
    };
    
    let chatHistory = [];
    
    function addMessage(text, isUser = false) {
        const messageGroup = document.createElement('div');
        messageGroup.className = 'message-group';
        
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${isUser ? 'user' : 'bot'}`;
        
        const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        
        messageDiv.innerHTML = `
            <div class="message-content">
                <div class="message-sender">
                    <strong>${isUser ? 'You' : 'AI Assistant'}</strong>
                    <span class="message-time">${time}</span>
                </div>
                <p class="message-text">${text}</p>
            </div>
        `;
        
        messageGroup.appendChild(messageDiv);
        chatMessages.appendChild(messageGroup);
        chatMessages.scrollTop = chatMessages.scrollHeight;
        
        // Add to history
        chatHistory.push({
            text,
            isUser,
            time
        });
    }
    
    function getResponse(message) {
        const lowerMessage = message.toLowerCase();
        
        for (const [key, response] of Object.entries(chatResponses)) {
            if (lowerMessage.includes(key)) {
                return response;
            }
        }
        
        return chatResponses.default;
    }
    
    function sendMessage() {
        const message = chatInput.value.trim();
        if (message) {
            addMessage(message, true);
            chatInput.value = '';
            
            // Show typing indicator
            typingIndicator.style.display = 'flex';
            
            // Simulate thinking delay
            setTimeout(() => {
                typingIndicator.style.display = 'none';
                const response = getResponse(message);
                addMessage(response);
                
                // Add quick replies for some responses
                if (message.includes('services') || message.includes('what do you')) {
                    setTimeout(() => {
                        const quickReplyGroup = document.createElement('div');
                        quickReplyGroup.className = 'message-group';
                        quickReplyGroup.innerHTML = `
                            <div class="message bot">
                                <div class="message-content">
                                    <div class="quick-replies">
                                        <button class="quick-reply" data-reply="pricing">Pricing details</button>
                                        <button class="quick-reply" data-reply="timeline">Project timeline</button>
                                        <button class="quick-reply" data-reply="portfolio">See portfolio</button>
                                    </div>
                                </div>
                            </div>
                        `;
                        chatMessages.appendChild(quickReplyGroup);
                        chatMessages.scrollTop = chatMessages.scrollHeight;
                    }, 500);
                }
            }, 1000 + Math.random() * 1000);
        }
    }
    
    // Event Listeners
    sendMessageBtn.addEventListener('click', sendMessage);
    
    chatInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            sendMessage();
        }
    });
    
    quickReplies.forEach(btn => {
        btn.addEventListener('click', function() {
            const reply = this.getAttribute('data-reply');
            const response = chatResponses[reply] || chatResponses.default;
            addMessage(response);
        });
    });
    
    suggestionBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const suggestion = this.getAttribute('data-suggestion');
            chatInput.value = `Tell me about ${suggestion}`;
            chatInput.focus();
        });
    });

    // Project Filter
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');
    
    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            // Remove active class from all buttons
            filterBtns.forEach(b => b.classList.remove('active'));
            
            // Add active class to clicked button
            this.classList.add('active');
            
            const filter = this.getAttribute('data-filter');
            
            // Filter projects
            projectCards.forEach(card => {
                if (filter === 'all' || card.getAttribute('data-category') === filter) {
                    card.style.display = 'block';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }, 100);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(20px)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300);
                }
            });
        });
    });

    // Notification System
    function showNotification(message, type = 'info') {
        const toast = document.getElementById('notificationToast');
        const toastMessage = toast.querySelector('.toast-message');
        
        // Set message and type
        toastMessage.textContent = message;
        
        // Reset classes
        toast.className = 'notification-toast';
        toast.classList.add(type);
        
        // Show toast
        toast.classList.add('show');
        
        // Auto hide after 5 seconds
        setTimeout(() => {
            toast.classList.remove('show');
        }, 5000);
        
        // Close button
        toast.querySelector('.toast-close').addEventListener('click', () => {
            toast.classList.remove('show');
        });
    }

    // Scroll Animations
    const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');
    
    function checkScroll() {
        const windowHeight = window.innerHeight;
        const revealPoint = 150;
        
        revealElements.forEach(element => {
            const revealTop = element.getBoundingClientRect().top;
            
            if (revealTop < windowHeight - revealPoint) {
                element.classList.add('active');
            }
        });
    }
    
    window.addEventListener('scroll', checkScroll);
    window.addEventListener('load', checkScroll);

    // Initialize
    checkScroll();

    // Initialize Particles
    initParticles();

    // Parallax Effect
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const parallaxElements = document.querySelectorAll('.parallax');
        
        parallaxElements.forEach(element => {
            const speed = element.dataset.speed || 0.5;
            element.style.transform = `translateY(${scrolled * speed}px)`;
        });
    });

    // Tooltips
    const tooltipElements = document.querySelectorAll('[data-tooltip]');
    
    tooltipElements.forEach(element => {
        element.addEventListener('mouseenter', function(e) {
            const tooltip = document.createElement('div');
            tooltip.className = 'tooltip';
            tooltip.textContent = this.getAttribute('data-tooltip');
            document.body.appendChild(tooltip);
            
            const rect = this.getBoundingClientRect();
            tooltip.style.position = 'fixed';
            tooltip.style.left = rect.left + rect.width / 2 - tooltip.offsetWidth / 2 + 'px';
            tooltip.style.top = rect.top - tooltip.offsetHeight - 10 + 'px';
            tooltip.style.opacity = '0';
            
            setTimeout(() => {
                tooltip.style.opacity = '1';
                tooltip.style.transform = 'translateY(-5px)';
            }, 10);
            
            this.tooltip = tooltip;
        });
        
        element.addEventListener('mouseleave', function() {
            if (this.tooltip) {
                this.tooltip.style.opacity = '0';
                this.tooltip.style.transform = 'translateY(0)';
                setTimeout(() => {
                    if (this.tooltip && this.tooltip.parentNode) {
                        this.tooltip.parentNode.removeChild(this.tooltip);
                    }
                }, 300);
            }
        });
    });

    // File Upload Preview
    const fileInput = document.getElementById('file');
    if (fileInput) {
        fileInput.addEventListener('change', function() {
            if (this.files && this.files[0]) {
                const fileName = this.files[0].name;
                showNotification(`File "${fileName}" attached successfully!`);
            }
        });
    }

    // Smooth Scrolling for Anchor Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href !== '#') {
                e.preventDefault();
                const targetElement = document.querySelector(href);
                if (targetElement) {
                    targetElement.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });

    // Initialize Floating Elements Animation
    initFloatingElements();
});

function initParticles() {
    particlesJS("particles-js", {
        particles: {
            number: { value: 80, density: { enable: true, value_area: 800 } },
            color: { value: "#6366f1" },
            shape: { type: "circle" },
            opacity: { value: 0.5, random: true },
            size: { value: 3, random: true },
            line_linked: {
                enable: true,
                distance: 150,
                color: "#6366f1",
                opacity: 0.2,
                width: 1
            },
            move: {
                enable: true,
                speed: 2,
                direction: "none",
                random: true,
                straight: false,
                out_mode: "out",
                bounce: false
            }
        },
        interactivity: {
            detect_on: "canvas",
            events: {
                onhover: { enable: true, mode: "grab" },
                onclick: { enable: true, mode: "push" },
                resize: true
            }
        },
        retina_detect: true
    });
}

function initFloatingElements() {
    const container = document.querySelector('.floating-elements');
    
    // Create additional floating elements
    for (let i = 0; i < 8; i++) {
        const element = document.createElement('div');
        element.className = 'float-circle';
        element.style.width = `${Math.random() * 100 + 50}px`;
        element.style.height = element.style.width;
        element.style.background = `rgba(${Math.random() * 100 + 155}, ${Math.random() * 100 + 155}, 241, ${Math.random() * 0.2 + 0.1})`;
        element.style.top = `${Math.random() * 100}%`;
        element.style.left = `${Math.random() * 100}%`;
        element.style.animationDelay = `${Math.random() * -20}s`;
        element.style.animationDuration = `${Math.random() * 10 + 15}s`;
        container.appendChild(element);
    }
}

// Add Intersection Observer for animations
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animated');
        }
    });
}, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
});

// Observe all animated elements
document.querySelectorAll('.animate-on-scroll').forEach(el => {
    observer.observe(el);
});

// Add keyboard shortcuts
document.addEventListener('keydown', function(e) {
    // Ctrl/Cmd + S to download CV
    if ((e.ctrlKey || e.metaKey) && e.key === 's') {
        e.preventDefault();
        showNotification('Downloading CV...');
        setTimeout(() => {
            showNotification('CV downloaded successfully!', 'success');
        }, 1000);
    }
    
    // Escape to close modals
    if (e.key === 'Escape') {
        document.querySelectorAll('.modal.open').forEach(modal => {
            modal.classList.remove('open');
        });
    }
});

// Add service worker for offline functionality
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js').then(registration => {
            console.log('ServiceWorker registered:', registration);
        }).catch(error => {
            console.log('ServiceWorker registration failed:', error);
        });
    });
}

// Add performance monitoring
window.addEventListener('load', () => {
    const perfData = window.performance.timing;
    const loadTime = perfData.loadEventEnd - perfData.navigationStart;
    console.log(`Page loaded in ${loadTime}ms`);
    
    if (loadTime > 3000) {
        console.warn('Page load time is high. Consider optimizing assets.');
    }
});

// Add error handling
window.addEventListener('error', function(e) {
    console.error('Error:', e.error);
    showNotification('An error occurred. Please try again.', 'error');
});

// Add beforeunload confirmation for form submission
window.addEventListener('beforeunload', function(e) {
    const contactForm = document.getElementById('contactForm');
    if (contactForm && contactForm.checkValidity()) {
        // Don't show confirmation if form is valid and submitted
        return;
    }
    
    // Check if there's unsaved data
    const inputs = document.querySelectorAll('input, textarea');
    let hasUnsavedData = false;
    
    inputs.forEach(input => {
        if (input.value && !input.hasAttribute('data-saved')) {
            hasUnsavedData = true;
        }
    });
    
    if (hasUnsavedData) {
        e.preventDefault();
        e.returnValue = 'You have unsaved changes. Are you sure you want to leave?';
        return e.returnValue;
    }
});

