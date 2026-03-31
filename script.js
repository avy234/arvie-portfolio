// Smooth Scroll Animation on Page Load
window.addEventListener('load', () => {
    document.body.style.opacity = '1';
});

// Intersection Observer for scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = window.getComputedStyle(entry.target).animation || 'fadeInUp 0.8s ease-out forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all sections and elements
document.addEventListener('DOMContentLoaded', () => {
    const sections = document.querySelectorAll('.about, .contact');
    const titles = document.querySelectorAll('.section-title');
    
    sections.forEach(section => {
        observer.observe(section);
    });
    
    titles.forEach(title => {
        observer.observe(title);
    });
});

// Navbar active link highlighting
const navLinks = document.querySelectorAll('.nav-links a');
const sections = document.querySelectorAll('section');

window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.style.borderBottom = 'none';
        if (link.getAttribute('href').slice(1) === current) {
            link.style.textDecoration = 'underline';
            link.style.textDecorationColor = 'var(--light-green)';
            link.style.textUnderlineOffset = '8px';
            link.style.textDecorationThickness = '3px';
        }
    });
});

// Parallax effect on hero section
const hero = document.querySelector('.hero');
const floatingShapes = document.querySelectorAll('.floating-shape');

window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    floatingShapes.forEach((shape, index) => {
        shape.style.transform = `translateY(${scrolled * 0.5 * (index + 1)}px)`;
    });
});

// Button hover animation
const buttons = document.querySelectorAll('.btn');
buttons.forEach(button => {
    button.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-3px) scale(1.05)';
    });
    
    button.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

// Smooth scroll for internal links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Add stagger animation to skill tags
const skillTags = document.querySelectorAll('.skill-tag');
skillTags.forEach((tag, index) => {
    tag.style.animation = `fadeInUp 0.6s ease-out ${0.1 * index}s backwards`;
});

// Social link hover animation
const socialLinks = document.querySelectorAll('.social-link');
socialLinks.forEach(link => {
    link.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-5px) scale(1.05)';
    });
    
    link.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

// Add page visibility animation
document.addEventListener('visibilitychange', () => {
    if (!document.hidden) {
        document.body.style.opacity = '1';
    }
});

// Animate on scroll for about section text
const aboutText = document.querySelector('.about-text');
const aboutVisual = document.querySelector('.about-visual');

const scrollCallback = () => {
    if (aboutText && aboutVisual) {
        const elementTop = aboutText.getBoundingClientRect().top;
        const elementBottom = aboutText.getBoundingClientRect().bottom;
        
        if (elementBottom > 0 && elementTop < window.innerHeight) {
            aboutText.style.opacity = '1';
            aboutVisual.style.opacity = '1';
        }
    }
};

window.addEventListener('scroll', scrollCallback);

// Initialize animations on page load
window.addEventListener('load', () => {
    scrollCallback();
});
