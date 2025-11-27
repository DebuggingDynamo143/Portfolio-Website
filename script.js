// script.js
document.addEventListener('DOMContentLoaded', function() {
    // Initialize AOS
    AOS.init({
        duration: 800,
        once: true,
        offset: 100
    });

    // Theme Toggle
    const themeBtn = document.getElementById('theme-btn');
    const currentTheme = localStorage.getItem('theme') || 'light';
    
    document.documentElement.setAttribute('data-theme', currentTheme);
    updateThemeButton(currentTheme);

    themeBtn.addEventListener('click', function() {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        updateThemeButton(newTheme);
    });

    function updateThemeButton(theme) {
        themeBtn.textContent = theme === 'light' ? '🌙' : '☀️';
        themeBtn.style.fontWeight = 'bold';
    }

    // Mobile Navigation
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    hamburger.addEventListener('click', function() {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close mobile menu when clicking on links
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', function() {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Navbar background on scroll
    window.addEventListener('scroll', function() {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 100) {
            navbar.style.background = 'var(--surface-color)';
            navbar.style.backdropFilter = 'blur(10px)';
        } else {
            navbar.style.background = 'var(--surface-color)';
            navbar.style.backdropFilter = 'blur(10px)';
        }
    });

    // Project data
    const projects = [
        {
            title: "Conversational BI Assistant",
            description: "AI-powered chatbot that converts natural language queries into optimized SQL for PostgreSQL databases. Improved query accuracy by 25%.",
            tech: ["LLMs", "Gemini API", "Langchain", "PostgreSQL"],
            github: "https://github.com/DebuggingDynamo143/your-bi-assistant-repo",
            demo: "#",
            image: "assets/images/bi-assistant.jpg"
        },
        {
            title: "LearnPath",
            description: "AI-driven system that recommends customized learning paths, resources, and projects based on user skill inputs.",
            tech: ["Python", "Gemini API", "Pinecone", "Vector DB"],
            github: "https://github.com/DebuggingDynamo143/your-learnpath-repo", 
            demo: "#",
            image: "assets/images/learnpath.jpg"
        },
        {
            title: "MineToZero Carbon Footprint",
            description: "Portal for Indian coal mines to quantify carbon footprints and provide steps to neutralize emissions.",
            tech: ["Java", "PHP", "JavaScript", "HTML/CSS"],
            github: "https://github.com/DebuggingDynamo143/your-carbon-repo",
            demo: "#",
            image: "assets/images/carbon-footprint.jpg"
        }
    ];

    // Add loading animation
    window.addEventListener('load', function() {
        document.body.classList.add('loaded');
        
        // Add loaded class to hero for animation
        const hero = document.querySelector('.hero');
        hero.classList.add('loaded');
    });

    // Typing effect for hero text
    const heroTitle = document.querySelector('.hero-text h1');
    const originalText = heroTitle.textContent;
    let isTyping = false;

    function typeWriter() {
        if (isTyping) return;
        isTyping = true;
        
        heroTitle.textContent = '';
        let i = 0;
        
        function type() {
            if (i < originalText.length) {
                heroTitle.textContent += originalText.charAt(i);
                i++;
                setTimeout(type, 100);
            } else {
                isTyping = false;
            }
        }
        
        type();
    }

    // Start typing effect when hero section is in view
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !isTyping) {
                setTimeout(typeWriter, 500);
            }
        });
    });

    observer.observe(document.querySelector('.hero'));

    // Add hover effects to skill tags
    document.querySelectorAll('.skill-tag').forEach(tag => {
        tag.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.1)';
        });
        
        tag.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    });

    // Add click effects to buttons
    document.querySelectorAll('.btn').forEach(btn => {
        btn.addEventListener('click', function(e) {
            // Ripple effect
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.classList.add('ripple');
            
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });
});

// Add console welcome message
console.log(`%cWelcome to Mohammad Hasan Sheikh's Portfolio!`, 
    'color: #2563eb; font-size: 18px; font-weight: bold;');
console.log(`%cBuilt with passion and modern web technologies.`, 
    'color: #64748b; font-size: 14px;');
console.log(`%cGitHub: https://github.com/DebuggingDynamo143`, 
    'color: #10b981; font-size: 12px;');