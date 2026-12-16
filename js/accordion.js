const contentBoxes = document.getElementsByClassName('content-box');

for (let i = 0; i < contentBoxes.length; i++) {
    contentBoxes[i].addEventListener('click', function() {
        // Close all other boxes
        for (let j = 0; j < contentBoxes.length; j++) {
            if (contentBoxes[j] !== this) {
                contentBoxes[j].classList.remove('active');
            }
        }
        // Toggle current box
        this.classList.toggle('active');
    });
}