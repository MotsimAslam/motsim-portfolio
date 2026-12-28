const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const revealItems = document.querySelectorAll('.project-card, .timeline-item, .paper, .research-feature, .about-card');
const enhancedRevealItems = document.querySelectorAll('.recognition-card, .skill-groups > div, .contact-card, .marquee-band');

if (!reducedMotion) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => { if (entry.isIntersecting) entry.target.classList.add('is-visible'); });
  }, { threshold: 0.12 });
  const revealStyle = document.createElement('style');
  revealStyle.textContent = '.project-card,.timeline-item,.paper,.research-feature,.about-card{transition:opacity .6s ease,transform .6s ease}.project-card:not(.is-visible),.timeline-item:not(.is-visible),.paper:not(.is-visible),.research-feature:not(.is-visible),.about-card:not(.is-visible){opacity:0;transform:translateY(18px)}.is-visible{opacity:1!important;transform:translateY(0)!important}';
  document.head.appendChild(revealStyle);
  revealItems.forEach((el) => observer.observe(el));
  enhancedRevealItems.forEach((el) => { el.classList.add('reveal-soft'); observer.observe(el); });
}

const canvas = document.querySelector('#ambient-canvas');
const ctx = canvas?.getContext('2d');
let particles = [];
function resizeCanvas() {
  if (!canvas || !ctx) return;
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = window.innerWidth * ratio; canvas.height = window.innerHeight * ratio;
  canvas.style.width = `${window.innerWidth}px`; canvas.style.height = `${window.innerHeight}px`;
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  particles = Array.from({ length: Math.min(95, Math.floor(window.innerWidth / 15)) }, () => ({ x: Math.random() * window.innerWidth, y: Math.random() * window.innerHeight, vx: (Math.random() - .5) * .18, vy: (Math.random() - .5) * .18, r: Math.random() * 1.5 + .4 }));
}
function drawAmbient() {
  if (!ctx || reducedMotion) return;
  ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
  particles.forEach((particle, index) => {
    particle.x += particle.vx; particle.y += particle.vy;
    if (particle.x < -10 || particle.x > window.innerWidth + 10) particle.vx *= -1;
    if (particle.y < -10 || particle.y > window.innerHeight + 10) particle.vy *= -1;
    ctx.beginPath(); ctx.fillStyle = index % 4 === 0 ? 'rgba(156,124,255,.7)' : 'rgba(101,229,255,.58)'; ctx.arc(particle.x, particle.y, particle.r, 0, Math.PI * 2); ctx.fill();
    particles.slice(index + 1, index + 4).forEach((other) => { const distance = Math.hypot(particle.x - other.x, particle.y - other.y); if (distance < 125) { ctx.beginPath(); ctx.strokeStyle = `rgba(101,229,255,${(1 - distance / 125) * .11})`; ctx.moveTo(particle.x, particle.y); ctx.lineTo(other.x, other.y); ctx.stroke(); } });
  });
  requestAnimationFrame(drawAmbient);
}
window.addEventListener('resize', resizeCanvas); resizeCanvas(); drawAmbient();

const cursor = document.querySelector('.cursor-orb');
window.addEventListener('pointermove', (event) => {
  if (cursor && !reducedMotion) { cursor.style.opacity = '1'; cursor.style.left = `${event.clientX}px`; cursor.style.top = `${event.clientY}px`; }
  if (window.innerWidth < 800 || reducedMotion) return;
  document.querySelectorAll('.project-card').forEach((card) => {
    const rect = card.getBoundingClientRect(); const within = event.clientX > rect.left && event.clientX < rect.right && event.clientY > rect.top && event.clientY < rect.bottom;
    if (within) { const rotateX = ((event.clientY - rect.top) / rect.height - .5) * -5; const rotateY = ((event.clientX - rect.left) / rect.width - .5) * 5; card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`; } else card.style.transform = '';
  });
});
window.addEventListener('pointerleave', () => { if (cursor) cursor.style.opacity = '0'; });
window.addEventListener('scroll', () => {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  document.querySelector('.scroll-progress').style.width = `${(window.scrollY / max) * 100}%`;
  const hero = document.querySelector('.hero-media'); if (hero && !reducedMotion) hero.style.setProperty('--parallax', `${Math.min(window.scrollY * .08, 45)}px`);
}, { passive: true });

// Section-aware navigation gives the long portfolio the same guided feel as a research profile.
const navLinks = [...document.querySelectorAll('.nav-link')];
const observedSections = [...document.querySelectorAll('main > section[id], main#top')];
const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    const current = entry.target.id || 'top';
    navLinks.forEach((link) => link.classList.toggle('active', link.getAttribute('href') === `#${current}`));
  });
}, { rootMargin: '-35% 0px -55% 0px', threshold: 0 });
observedSections.forEach((section) => sectionObserver.observe(section));

// Gentle magnetic response on primary actions.
document.querySelectorAll('.magnetic').forEach((element) => {
  element.addEventListener('pointermove', (event) => {
    if (reducedMotion) return;
    const box = element.getBoundingClientRect();
    const x = (event.clientX - box.left - box.width / 2) * .12;
    const y = (event.clientY - box.top - box.height / 2) * .18;
    element.style.transform = `translate(${x}px, ${y}px)`;
  });
  element.addEventListener('pointerleave', () => { element.style.transform = ''; });
});

// Count-up stats when they enter the viewport.
const counters = document.querySelectorAll('[data-count]');
const counterObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting || reducedMotion) return;
    const node = entry.target;
    const target = Number(node.dataset.count);
    const decimal = String(target).includes('.') ? 2 : 0;
    const start = performance.now();
    const tick = (now) => {
      const progress = Math.min((now - start) / 900, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      node.textContent = (target * eased).toFixed(decimal);
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
    observer.unobserve(node);
  });
}, { threshold: .7 });
counters.forEach((counter) => counterObserver.observe(counter));

// Lightweight admin bridge. The static demo can be edited from admin.html without a backend.
try {
  const saved = JSON.parse(localStorage.getItem('motsim-portfolio-content') || '{}');
  const apply = (selector, value, html = false) => { const node = document.querySelector(selector); if (node && value) html ? node.innerHTML = value : node.textContent = value; };
  apply('#hero-title', saved.heroTitle, true); apply('#hero-lede', saved.heroLede); apply('#about-title', saved.aboutTitle); apply('#about-copy', saved.aboutCopy); apply('#contact-title', saved.contactTitle, true);
  if (saved.email) { const contact = document.querySelector('#contact-email'); if (contact) contact.href = `mailto:${saved.email}`; }
} catch (error) { console.warn('Portfolio draft could not be loaded.', error); }

document.querySelectorAll('.filter-chip').forEach((chip) => chip.addEventListener('click', () => {
  document.querySelectorAll('.filter-chip').forEach((item) => item.classList.remove('active')); chip.classList.add('active');
}));
