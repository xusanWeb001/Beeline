// Intersection Observer — animate on scroll into view
function observe(el, cb) {
    const io = new IntersectionObserver(entries => {
        entries.forEach(e => { if (e.isIntersecting) { cb(); io.disconnect(); } });
    }, { threshold: 0.1 });
    io.observe(el);
}

const footerTop = document.getElementById('footerTop');
const footerBottom = document.getElementById('footerBottom');

observe(footerTop, () => footerTop.classList.add('is-visible'));
observe(footerBottom, () => footerBottom.classList.add('is-visible'));

// If already in view on load
window.addEventListener('load', () => {
    [footerTop, footerBottom].forEach(el => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight) el.classList.add('is-visible');
    });
});