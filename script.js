const btn = document.getElementById('theme-toggle');
const body = document.body;

btn.addEventListener('click', function() {
    body.classList.toggle('dark');
    
    if (body.classList.contains('dark')) {
        btn.textContent = 'Светлая тема';
    } else {
        btn.textContent = 'Тёмная тема';
    }
});