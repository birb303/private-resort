// Accordion Functionality
document.addEventListener('DOMContentLoaded', function() {
    const contentBoxes = document.querySelectorAll('.content-box');

    contentBoxes.forEach(box => {
        const label = box.querySelector('.label');
        const content = box.querySelector('.content');

        if (!label || !content) return;

        // Add click event to label
        label.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Close all other boxes
            contentBoxes.forEach(otherBox => {
                if (otherBox !== box) {
                    otherBox.classList.remove('active');
                    const otherContent = otherBox.querySelector('.content');
                    if (otherContent) {
                        otherContent.style.height = '0';
                    }
                }
            });

            // Toggle current box
            box.classList.toggle('active');
            
            if (box.classList.contains('active')) {
                // Open - set height to scrollHeight
                content.style.height = content.scrollHeight + 'px';
                
                // Recalculate if content changes
                content.addEventListener('load', function recalculate() {
                    content.style.height = content.scrollHeight + 'px';
                });
            } else {
                // Close
                content.style.height = '0';
            }
        });

        // Make label clickable
        label.style.cursor = 'pointer';
        label.style.userSelect = 'none';
    });
});
