// Smooth Scrolling

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Mobile Menu

const mobileMenuBtn = document.querySelector('.mobile-menu-button');
const mobileMenu = document.querySelector('.mobile-menu');

mobileMenuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('open');
});

// Form Handling
const form = document.querySelector('form');

form.addEventListener('submit', (e) => {
    e.preventDefault();
    const formData = new FormData(form);
    // Handle form submission (e.g., send data to server)
});

// Filtering
const filterInput = document.querySelector('#filter-input');
const items = document.querySelectorAll('.filterable-item');

filterInput.addEventListener('input', () => {
    const filterValue = filterInput.value.toLowerCase();
    items.forEach(item => {
        const text = item.textContent.toLowerCase();
        item.style.display = text.includes(filterValue) ? 'block' : 'none';
    });
});

// Carousel
let currentSlide = 0;
const slides = document.querySelectorAll('.carousel-slide');
const totalSlides = slides.length;

function showSlide(index) {
    slides.forEach((slide, idx) => {
        slide.style.display = (idx === index) ? 'block' : 'none';
    });
}

showSlide(currentSlide);

// Animations
function addAnimation(element) {
    element.classList.add('animate');
    // Remove animation class after animation ends
    element.addEventListener('animationend', () => {
        element.classList.remove('animate');
    });
}

// CMS Hooks (example placeholder)
function cmsHookExample() {
    console.log("CMS Hook Triggered");
}

// Analytics Tracking (example placeholder)
function trackEvent(action) {
    console.log(`Event tracked: ${action}`);
}

// Integrate analytics tracking (e.g., for button clicks)
document.querySelectorAll('button').forEach(button => {
    button.addEventListener('click', () => trackEvent(`Button clicked: ${button.innerText}`));
});