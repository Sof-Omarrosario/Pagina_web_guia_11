/* =============================================
   SRS.doc — script.js
   Typewriter, tabs, scroll animations
   ============================================= */

// ── NAVBAR SCROLL ────────────────────────────
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
});

// ── TYPEWRITER EFFECT ────────────────────────
const messages = [
  'Iniciando análisis de requisitos...',
  'Definiendo alcance del sistema...',
  'Identificando stakeholders...',
  'Clasificando requisitos funcionales...',
  'Validando especificaciones...',
  'SRS listo para revisión ✓'
];

let msgIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typeEl = document.getElementById('typewriter');

function typeLoop() {
  const current = messages[msgIndex];

  if (!isDeleting) {
    typeEl.textContent = current.slice(0, charIndex + 1);
    charIndex++;
    if (charIndex === current.length) {
      // pause then start deleting
      setTimeout(() => { isDeleting = true; typeLoop(); }, 2000);
      return;
    }
  } else {
    typeEl.textContent = current.slice(0, charIndex - 1);
    charIndex--;
    if (charIndex === 0) {
      isDeleting = false;
      msgIndex = (msgIndex + 1) % messages.length;
    }
  }

  const speed = isDeleting ? 32 : 55;
  setTimeout(typeLoop, speed);
}

typeLoop();

// ── TABS ─────────────────────────────────────
const tabBtns = document.querySelectorAll('.tab-btn');
const tabContents = document.querySelectorAll('.tab-content');

tabBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    const target = btn.dataset.tab;

    tabBtns.forEach(b => b.classList.remove('active'));
    tabContents.forEach(c => c.classList.remove('active'));

    btn.classList.add('active');
    const targetEl = document.getElementById('tab-' + target);
    if (targetEl) targetEl.classList.add('active');
  });
});

// ── ATTRIBUTE BARS ANIMATION ─────────────────
const fills = document.querySelectorAll('.attr-fill');

const barObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      // stagger each bar slightly
      const idx = Array.from(fills).indexOf(entry.target);
      setTimeout(() => {
        entry.target.classList.add('animated');
      }, idx * 120);
      barObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.4 });

fills.forEach(fill => barObserver.observe(fill));

// ── SMOOTH SCROLL FOR NAV LINKS ───────────────
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = 72; // navbar height
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

// ── SCROLL REVEAL ────────────────────────────
const revealEls = document.querySelectorAll(
  '.info-card, .def-card, .flow-item, .nf-card, .attr-item, .req-row'
);

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

revealEls.forEach((el, i) => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(18px)';
  el.style.transition = `opacity 0.5s ease ${i * 0.04}s, transform 0.5s ease ${i * 0.04}s`;
  revealObserver.observe(el);
});

// ── ACTIVE NAV HIGHLIGHT ─────────────────────
const sections = document.querySelectorAll('section[id], header[id]');
const navAnchors = document.querySelectorAll('.nav-links a');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navAnchors.forEach(a => {
        a.style.color = '';
        if (a.getAttribute('href') === '#' + entry.target.id) {
          a.style.color = 'var(--cyan)';
        }
      });
    }
  });
}, { threshold: 0.4 });

sections.forEach(s => sectionObserver.observe(s));
