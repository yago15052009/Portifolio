document.addEventListener('DOMContentLoaded', function() {
    // Tema
    const themeBtn = document.getElementById('theme-toggle');
    if (themeBtn) {
        const theme = localStorage.getItem('theme') || 'light';
        document.body.setAttribute('data-theme', theme);
        themeBtn.innerHTML = theme === 'dark' ? '☀️' : '🌙';
        
        themeBtn.onclick = () => {
            const newTheme = document.body.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
            document.body.setAttribute('data-theme', newTheme);
            localStorage.setItem('theme', newTheme);
            themeBtn.innerHTML = newTheme === 'dark' ? '☀️' : '🌙';
        };
    }
    
    // Menu Mobile
    const mobileToggle = document.getElementById('mobile-toggle');
    const links = document.querySelector('.links');
    
    if (mobileToggle) {
        mobileToggle.onclick = () => {
            mobileToggle.classList.toggle('active');
            links.classList.toggle('active');
        };
        
        // Fechar menu ao clicar em link
        document.querySelectorAll('.link').forEach(link => {
            link.onclick = () => {
                mobileToggle.classList.remove('active');
                links.classList.remove('active');
            };
        });
    }
    
    // Animações com delay escalonado
    document.querySelectorAll('.fade').forEach((el, index) => {
        setTimeout(() => el.classList.add('show'), 200 + (index * 100));
    });
    
    // Modal
    const modal = document.getElementById('modal');
    const openBtn = document.querySelector('[data-open]');
    const closeBtn = document.querySelector('[data-close]');
    
    if (openBtn) openBtn.onclick = () => modal.style.display = 'flex';
    if (closeBtn) closeBtn.onclick = () => modal.style.display = 'none';
    
    // Formulário
    const phone = document.getElementById('telefone');
    const form = document.getElementById('form');
    
    if (phone) {
        phone.oninput = e => {
            let v = e.target.value.replace(/\D/g, '');
            v = v.replace(/(\d{2})(\d)/, '($1) $2').replace(/(\d{5})(\d)/, '$1-$2');
            e.target.value = v;
        };
    }
    
    if (form) {
        form.onsubmit = e => {
            e.preventDefault();
            alert('Enviado!');
            form.reset();
        };
    }
});