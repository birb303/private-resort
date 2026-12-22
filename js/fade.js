const fadeClasses = ['fade-up', 'fade-zoom-out', 'fade-opacity'];

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.15 });

fadeClasses.forEach(cls => {
    document.querySelectorAll('.' + cls).forEach(el => observer.observe(el));
});
