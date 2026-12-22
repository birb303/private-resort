document.addEventListener('DOMContentLoaded', function() {
    // Only run accordion on mobile (768px or less)
    function initAccordion() {
        if (window.innerWidth <= 768) {
            const accordionHeaders = document.querySelectorAll('.pages h2, .contact h2, .follow h2');
            
            accordionHeaders.forEach(header => {
                // Remove any existing listeners by cloning
                const newHeader = header.cloneNode(true);
                header.parentNode.replaceChild(newHeader, header);
            });
            
            // Re-select after cloning
            const headers = document.querySelectorAll('.pages h2, .contact h2, .follow h2');
            
            headers.forEach(header => {
                header.addEventListener('click', function() {
                    const content = this.nextElementSibling;
                    const isActive = this.classList.contains('active');
                    
                    // Close all accordions
                    headers.forEach(h => {
                        h.classList.remove('active');
                        if (h.nextElementSibling) {
                            h.nextElementSibling.classList.remove('active');
                        }
                    });
                    
                    // Toggle current accordion
                    if (!isActive) {
                        this.classList.add('active');
                        if (content) {
                            content.classList.add('active');
                        }
                    }
                });
            });
        }
    }
    
    initAccordion();
    
    let resizeTimer;
    window.addEventListener('resize', function() {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(initAccordion, 250);
    });
});
