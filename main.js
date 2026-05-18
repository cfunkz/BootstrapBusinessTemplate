const services = [
    { dayId: 'dayService1', priceId: 'priceService1', slider: 'daySlider1', price: 35 },
    { dayId: 'dayService2', priceId: 'priceService2', slider: 'daySlider2', price: 50 },
    { dayId: 'dayService3', priceId: 'priceService3', slider: 'daySlider3', price: 55 },
    { dayId: 'dayService4', priceId: 'priceService4', slider: 'daySlider4', price: 60 }
];

const DISCOUNT_WEEK  = 0.7;
const DISCOUNT_MONTH = 0.6;

document.addEventListener('DOMContentLoaded', () => {

    // Price sliders
    document.querySelectorAll('.form-range').forEach(slider => {
        slider.addEventListener('input', () => updatePrice(slider.value, slider.id));
    });

    function updatePrice(days, sliderId) {
        const service = services.find(s => s.slider === sliderId);
        if (!service) return;
        const rate  = days >= 28 ? DISCOUNT_MONTH : days >= 7 ? DISCOUNT_WEEK : 1;
        const total = days * service.price * rate;
        document.getElementById(service.dayId).textContent  = days + ' Day' + (days > 1 ? 's' : '');
        document.getElementById(service.priceId).textContent = '£' + total.toFixed(2);
    }

    // Navbar compact on scroll
    const nav = document.getElementById('mainNav');
    const backBtn = document.getElementById('backToTopBtn');

    window.addEventListener('scroll', () => {
        const y = window.scrollY;
        nav.classList.toggle('scrolled', y > 50);
        backBtn.style.display = y > 400 ? 'flex' : 'none';
    });

    // Back to top
    backBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

    // Highlight active nav link on scroll
    const sections  = document.querySelectorAll('section[id]');
    const navLinks  = document.querySelectorAll('.navbar-nav .nav-link[href^="#"]');

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(sec => {
            if (window.scrollY >= sec.offsetTop - 90) current = sec.id;
        });
        navLinks.forEach(link => {
            link.classList.toggle('active', link.getAttribute('href') === '#' + current);
        });
    });

});
