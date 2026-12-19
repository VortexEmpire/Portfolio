const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
mobileMenuBtn.setAttribute('aria-expanded', 'false');
mobileMenuBtn.addEventListener('click', () => {
    const isOpen = !mobileMenu.classList.toggle('hidden');
    mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
    mobileMenuBtn.innerHTML = isOpen ? '<i class="fa-solid fa-xmark text-xl"></i>' : '<i class="fa-solid fa-bars text-xl"></i>';
});
mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
        mobileMenuBtn.innerHTML = '<i class="fa-solid fa-bars text-xl"></i>';
    });
});

function showToast(message) {
    const toast = document.getElementById('toast');
    document.getElementById('toast-message').textContent = message;
    toast.classList.remove('translate-y-20', 'opacity-0');
    setTimeout(() => toast.classList.add('translate-y-20', 'opacity-0'), 3000);
}

async function copyText(text, successMsg) {
    try {
        if (navigator.clipboard && window.isSecureContext) {
            await navigator.clipboard.writeText(text);
        } else {
            const tempInput = document.createElement('input');
            tempInput.value = text;
            document.body.appendChild(tempInput);
            tempInput.select();
            document.execCommand('copy');
            document.body.removeChild(tempInput);
        }
        showToast(successMsg);
    } catch (err) {
        showToast('Kopieren fehlgeschlagen.');
    }
}

// Kontaktformular: öffnet das E-Mail-Programm mit vorausgefüllter Nachricht (statische Seite, kein Backend nötig)
document.getElementById('contact-form').addEventListener('submit', function(e) {
    e.preventDefault();
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const subject = document.getElementById('subject').value.trim();
    const message = document.getElementById('message').value.trim();
    const body = `${message}\n\n---\n${name}\n${email}`;
    window.location.href = `mailto:raoul.eymard.rosamond@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    showToast(`Vielen Dank, ${name}! Ihr E-Mail-Programm wird geöffnet.`);
});

// Aktiver Navigationslink + Einblend-Animation
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section[id]');
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            navLinks.forEach(link => link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`));
        }
    });
}, { threshold: 0.15 });
sections.forEach(section => observer.observe(section));

const backToTop = document.getElementById('back-to-top');
window.addEventListener('scroll', () => {
    const show = window.scrollY > 600;
    backToTop.classList.toggle('hidden', !show);
    backToTop.classList.toggle('flex', show);
}, { passive: true });
backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// --- Interactions modernes (2026-12-19) ---
// Barre de progression de lecture
const progress = document.createElement('div');
progress.id = 'scroll-progress';
document.body.appendChild(progress);
window.addEventListener('scroll', () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    progress.style.width = (max > 0 ? (scrollY / max) * 100 : 0) + '%';
}, { passive: true });

// Effet machine à écrire dans le hero
const typingEl = document.getElementById('typing');
if (typingEl) {
    const words = ['PHP · CodeIgniter', 'Java', 'JavaScript', 'Webentwicklung'];
    let wi = 0, ci = 0, deleting = false;
    (function type() {
        const word = words[wi];
        typingEl.textContent = word.slice(0, ci);
        if (!deleting && ci < word.length) { ci++; setTimeout(type, 90); }
        else if (!deleting) { deleting = true; setTimeout(type, 1600); }
        else if (ci > 0) { ci--; setTimeout(type, 45); }
        else { deleting = false; wi = (wi + 1) % words.length; setTimeout(type, 350); }
    })();
}

// Cartes 3D qui suivent la souris (tilt)
document.querySelectorAll('.card-hover').forEach(card => {
    card.addEventListener('pointermove', (e) => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - .5;
        const y = (e.clientY - r.top) / r.height - .5;
        card.style.transform = `perspective(800px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg) translateY(-4px)`;
    });
    card.addEventListener('pointerleave', () => { card.style.transform = ''; });
});

// --- Changeur de mode clair / sombre ---
const themeBtn = document.getElementById('theme-toggle');
function applyTheme(light) {
    document.body.classList.toggle('light', light);
    themeBtn.innerHTML = light ? '<i class="fa-solid fa-moon"></i>' : '<i class="fa-solid fa-sun"></i>';
    themeBtn.setAttribute('aria-label', light ? 'Dunkelmodus' : 'Hellmodus');
    localStorage.setItem('theme-v2', light ? 'light' : 'dark');
}
applyTheme(localStorage.getItem('theme-v2') === 'light');
themeBtn.addEventListener('click', () => applyTheme(!document.body.classList.contains('light')));
