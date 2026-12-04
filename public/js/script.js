// Home Page JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Mobile menu functionality
    const openBtn = document.getElementById('mobile-menu-open');
    const closeBtn = document.getElementById('mobile-menu-close');
    const mobileMenu = document.getElementById('mobile-menu');
    const navbar = document.getElementById('navbar');
    
    if (openBtn && closeBtn && mobileMenu) {
        // Open mobile menu
        openBtn.addEventListener('click', function(e) {
            e.preventDefault();
            mobileMenu.classList.remove('hidden');
        });
        
        // Close mobile menu
        closeBtn.addEventListener('click', function(e) {
            e.preventDefault();
            mobileMenu.classList.add('hidden');
        });
        
        // Close on backdrop click
        const backdrop = mobileMenu.querySelector('.bg-black');
        if (backdrop) {
            backdrop.addEventListener('click', function() {
                mobileMenu.classList.add('hidden');
            });
        }
    }
    
    // Navbar scroll effect
    if (navbar) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 50) {
                navbar.classList.add('shadow-xl', 'bg-white/95', 'backdrop-blur-sm');
            } else {
                navbar.classList.remove('shadow-xl', 'bg-white/95', 'backdrop-blur-sm');
            }
        });
    }
    
    // Intersection Observer for scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-fade-in-up');
            } else {
                // Remove animation class when element is out of viewport
                entry.target.classList.remove('animate-fade-in-up');
            }
        });
    }, observerOptions);
    
    // Observe all elements with scroll-animation class
    document.querySelectorAll('.scroll-animation').forEach(el => {
        observer.observe(el);
    });
    
    // Memastikan semua button dapat diklik
    const buttons = document.querySelectorAll('button');
    buttons.forEach(button => {
        button.style.pointerEvents = 'auto';
        button.style.cursor = 'pointer';
    });
    
    console.log('Home page functionality telah diinisialisasi');
});

// Fungsi untuk toggle mobile menu (fallback)
function toggleMobileMenu() {
    const mobileMenu = document.getElementById('mobile-menu');
    if (mobileMenu) {
        mobileMenu.style.display = mobileMenu.style.display === 'none' ? 'block' : 'none';
    }
}