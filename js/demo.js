// The demo has no server, so forms show a note instead of being sent
document.querySelectorAll('form[data-demo]').forEach(form => {
    form.addEventListener('submit', e => {
        e.preventDefault();
        if (typeof calendarManager !== 'undefined' && !calendarManager.validateDate()) return;
        let note = form.querySelector('.demo-sent');
        if (!note) {
            note = document.createElement('p');
            note.className = 'demo-sent';
            note.setAttribute('role', 'status');
            form.appendChild(note);
        }
        note.textContent = 'This is a demo, so nothing was sent. Everything you filled in looks good!';
    });
});
