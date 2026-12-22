// Burger menu toggle
const burgerMenu = document.querySelector('.burger-menu');
const mobileMenu = document.querySelector('.mobile-menu');
const menuOverlay = document.querySelector('.menu-overlay');
const mobileLinks = document.querySelectorAll('.mobile-menu a');

function toggleMenu() {
    burgerMenu.classList.toggle('active');
    mobileMenu.classList.toggle('active');
    menuOverlay.classList.toggle('active');
    document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
}

burgerMenu.addEventListener('click', toggleMenu);
menuOverlay.addEventListener('click', toggleMenu);

// Close menu when clicking a link
mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
        if (mobileMenu.classList.contains('active')) {
            toggleMenu();
        }
    });
});

// Close menu on escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileMenu.classList.contains('active')) {
        toggleMenu();
    }
});

// Smooth in-page scrolling for anchor links with support for fixed header offset
(function() {
    // Calculates header offset if header is fixed
    function getHeaderOffset() {
        const header = document.querySelector('.header');
        if (!header) return 0;
        const style = window.getComputedStyle(header);
        if (style.position === 'fixed' || style.position === 'sticky') {
            return header.offsetHeight;
        }
        return 0;
    }

    function scrollToHash(hash, updateHistory = true) {
        if (!hash) return;
        const id = hash.replace('#', '');
        const el = document.getElementById(id);
        if (!el) return;
        const offset = getHeaderOffset();
        const top = el.getBoundingClientRect().top + window.pageYOffset - offset - 8; // small padding
        window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
        if (updateHistory && history.pushState) {
            history.pushState(null, '', '#' + id);
        }
    }

    // Delegate clicks on links that target same-page anchors
    document.addEventListener('click', function(e) {
        const anchor = e.target.closest('a[href^="#"]');
        if (!anchor) return;

        // Only handle same-page anchors (no external hash links)
        const href = anchor.getAttribute('href');
        if (!href || href.length === 0 || href === '#') return;

        // Prevent default and smooth-scroll
        e.preventDefault();

        // If mobile menu is open, close it first for a clean scroll
        if (mobileMenu && mobileMenu.classList.contains('active')) {
            toggleMenu();
        }

        scrollToHash(href, true);
    }, { passive: false });

    // When navigating history (back/forward), ensure we scroll to the hash
    window.addEventListener('popstate', function() {
        const hash = location.hash;
        if (hash) {
            // Do not push history here
            setTimeout(() => scrollToHash(hash, false), 0);
        }
    });
})();
