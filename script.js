// ============================================
// ULTRA FAST PRELOADER - 0.5 SECONDS
// ============================================
window.addEventListener('DOMContentLoaded', () => {
    const preloader = document.getElementById('preloader');
    setTimeout(() => {
        if (preloader) {
            preloader.style.display = 'none';
        }
    }, 500);
});

// ============================================
// MENU TOGGLE
// ============================================
let menu = document.querySelector('#menu-bars');
let navbar = document.querySelector('.navbar');

if (menu && navbar) {
    menu.onclick = () => {
        menu.classList.toggle('fa-times');
        navbar.classList.toggle('active');
    }
}

// ============================================
// THEME TOGGLER
// ============================================
let themeToggler = document.querySelector('.theme-toggler');
let toggleBtn = document.querySelector('.toggle-btn');

if (toggleBtn && themeToggler) {
    toggleBtn.onclick = () => {
        themeToggler.classList.toggle('active');
    }
}

// ============================================
// SCROLL BEHAVIOR
// ============================================
window.onscroll = () => {
    if (menu && navbar) {
        menu.classList.remove('fa-times');
        navbar.classList.remove('active');
    }
    
    // Scroll to top button
    let scrollTopBtn = document.getElementById('scrollTopBtn');
    if (scrollTopBtn) {
        if (document.body.scrollTop > 300 || document.documentElement.scrollTop > 300) {
            scrollTopBtn.classList.add('show');
        } else {
            scrollTopBtn.classList.remove('show');
        }
    }
}

// ============================================
// SCROLL TO TOP FUNCTIONALITY
// ============================================
const scrollTopBtn = document.getElementById('scrollTopBtn');
if (scrollTopBtn) {
    scrollTopBtn.onclick = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

// ============================================
// ACTIVE NAV LINK ON SCROLL
// ============================================
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.navbar a');

window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (current && link.getAttribute('href').includes(current)) {
            link.classList.add('active');
        }
    });
});

// ============================================
// THEME COLOR CHANGE
// ============================================
document.querySelectorAll('.theme-toggler .theme-btn').forEach(btn => {
    btn.onclick = () => {
        let color = btn.style.background;
        document.querySelector(':root').style.setProperty('--main-color', color);
    }
});

// ============================================
// HOME SLIDER - SWIPER
// ============================================
var homeSwiper = new Swiper(".home-slider", {
    effect: "coverflow",
    grabCursor: true,
    centeredSlides: true,
    slidesPerView: "auto",
    coverflowEffect: {
        rotate: 0,
        stretch: 0,
        depth: 100,
        modifier: 2,
        slideShadows: true,
    },
    loop: true,
    autoplay: {
        delay: 3000,
        disableOnInteraction: false,
    },
});

// ============================================
// REVIEW SLIDER - SWIPER
// ============================================
var reviewSwiper = new Swiper(".review-slider", {
    slidesPerView: 1,
    grabCursor: true,
    loop: true,
    spaceBetween: 20,
    breakpoints: {
        0: {
            slidesPerView: 1,
        },
        700: {
            slidesPerView: 2,
        },
        1050: {
            slidesPerView: 3,
        },
    },
    autoplay: {
        delay: 5000,
        disableOnInteraction: false,
    },
});

// ============================================
// INTERACTIVE PANELS
// ============================================
const panels = document.querySelectorAll('.panel');

function toggleOpen() {
    panels.forEach(panel => panel.classList.remove('open'));
    this.classList.toggle('open');
}

function toggleActive(e) {
    if (e.propertyName.includes('flex')) {
        this.classList.toggle('open-active');
    }
}

panels.forEach(panel => panel.addEventListener('click', toggleOpen));
panels.forEach(panel => panel.addEventListener('transitionend', toggleActive));

// ============================================
// COUNTER ANIMATION
// ============================================
const counters = document.querySelectorAll('.counter');
const speed = 200;
let counterAnimated = false;

const runCounter = () => {
    counters.forEach(counter => {
        const target = +counter.getAttribute('data-target');
        const count = +counter.innerText;
        const increment = target / speed;

        if (count < target) {
            counter.innerText = Math.ceil(count + increment);
            setTimeout(() => runCounter(), 1);
        } else {
            counter.innerText = target + '+';
        }
    });
};

// Intersection Observer for counter
const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !counterAnimated) {
            counterAnimated = true;
            runCounter();
            counterObserver.disconnect();
        }
    });
}, { threshold: 0.5 });

const statsContainer = document.querySelector('.stats-container');
if (statsContainer) {
    counterObserver.observe(statsContainer);
}

// ============================================
// AOS ANIMATION INITIALIZATION
// ============================================
AOS.init({
    duration: 800,
    offset: 100,
    once: true,
    easing: 'ease-in-out',
});

// ============================================
// LIGHTBOX FUNCTIONALITY
// ============================================
function openLightbox(event, imgSrc) {
    event.preventDefault();
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    
    if (lightbox && lightboxImg) {
        lightbox.classList.add('active');
        lightboxImg.src = imgSrc;
        document.body.style.overflow = 'hidden';
    }
}

function closeLightbox() {
    const lightbox = document.getElementById('lightbox');
    if (lightbox) {
        lightbox.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
}

// Close lightbox on ESC key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeLightbox();
    }
});

// Close lightbox on outside click
const lightboxElement = document.getElementById('lightbox');
if (lightboxElement) {
    lightboxElement.addEventListener('click', (e) => {
        if (e.target.id === 'lightbox') {
            closeLightbox();
        }
    });
}

// ============================================
// SMOOTH SCROLL FOR ANCHOR LINKS
// ============================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        
        if (href === '#') return;
        
        e.preventDefault();
        const target = document.querySelector(href);
        
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
            
            if (menu && navbar) {
                menu.classList.remove('fa-times');
                navbar.classList.remove('active');
            }
        }
    });
});

// ============================================
// LAZY LOADING FOR IMAGES - PERFORMANCE OPTIMIZATION
// ============================================
const lazyImages = document.querySelectorAll('img[loading="lazy"]');
const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const img = entry.target;
            img.classList.add('loaded');
            observer.unobserve(img);
        }
    });
});

lazyImages.forEach(img => imageObserver.observe(img));

// ============================================
// WHATSAPP FLOATING BUTTON ANIMATION
// ============================================
const whatsappFloat = document.querySelector('.whatsapp-float');
if (whatsappFloat) {
    setInterval(() => {
        whatsappFloat.style.animation = 'none';
        setTimeout(() => {
            whatsappFloat.style.animation = 'pulse 2s infinite';
        }, 10);
    }, 10000);
}

// ============================================
// TYPING EFFECT FOR TAGLINE
// ============================================
const tagline = document.querySelector('.tagline');
if (tagline) {
    const text = tagline.textContent;
    tagline.textContent = '';
    let i = 0;
    
    function typeWriter() {
        if (i < text.length) {
            tagline.textContent += text.charAt(i);
            i++;
            setTimeout(typeWriter, 100);
        }
    }
    
    setTimeout(typeWriter, 1000);
}

// ============================================
// PRICE BOX HOVER EFFECT - ENHANCED
// ============================================
const priceBoxes = document.querySelectorAll('.box-container-price .box');
priceBoxes.forEach(box => {
    box.addEventListener('mouseenter', () => {
        priceBoxes.forEach(b => {
            if (b !== box) {
                b.style.opacity = '0.6';
            }
        });
    });
    
    box.addEventListener('mouseleave', () => {
        priceBoxes.forEach(b => {
            b.style.opacity = '1';
        });
    });
});

// ============================================
// AUTO-UPDATE COPYRIGHT YEAR
// ============================================
const copyrightYear = document.querySelector('.credit');
if (copyrightYear) {
    const currentYear = new Date().getFullYear();
    copyrightYear.innerHTML = copyrightYear.innerHTML.replace('2025', currentYear);
}

// ============================================
// DETECT MOBILE DEVICE
// ============================================
const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
if (isMobile) {
    document.body.classList.add('mobile-device');
}

// ============================================
// PERFORMANCE MONITORING
// ============================================
if ('performance' in window) {
    window.addEventListener('load', () => {
        const perfData = window.performance.timing;
        const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
        console.log(`%cPage Load Time: ${pageLoadTime}ms`, 'color: #25D366; font-size: 14px; font-weight: bold;');
    });
}

// ============================================
// DISABLE RIGHT CLICK ON IMAGES
// ============================================
document.querySelectorAll('img').forEach(img => {
    img.addEventListener('contextmenu', (e) => {
        e.preventDefault();
    });
});

// ============================================
// CONSOLE BRANDING MESSAGE
// ============================================
console.log('%cShri Shyam Safa House', 'color: #3867d6; font-size: 20px; font-weight: bold;');
console.log('%cRoyal | Classy | Premium Look', 'color: #E80022; font-size: 16px;');
console.log('%cWebsite optimized for fast loading and mobile devices', 'color: #666; font-size: 14px;');

// ============================================
// ERROR HANDLING
// ============================================
window.addEventListener('error', (e) => {
    console.error('An error occurred:', e.error);
});

// ============================================
// PREVENT FOUC (Flash of Unstyled Content)
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    document.body.style.visibility = 'visible';
});
