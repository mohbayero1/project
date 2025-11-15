// ======== Mobile Menu ========
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

menuToggle?.addEventListener('click', () => {
  const open = navLinks.classList.toggle('show');
  menuToggle.setAttribute('aria-expanded', String(open));
});

// Close menu after clicking a link (mobile)
navLinks?.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => navLinks.classList.remove('show'));
});

// ======== Dark Mode (with persistence) ========
const darkToggle = document.getElementById('darkToggle');
const root = document.documentElement;
const saved = localStorage.getItem('kawo-theme');
if (saved === 'dark') root.classList.add('dark');

function updateDarkIcon(){
  const i = darkToggle.querySelector('i');
  if (root.classList.contains('dark')) { i.className = 'fa-solid fa-sun'; }
  else { i.className = 'fa-solid fa-moon'; }
}
updateDarkIcon();

darkToggle?.addEventListener('click', () => {
  root.classList.toggle('dark');
  localStorage.setItem('kawo-theme', root.classList.contains('dark') ? 'dark' : 'light');
  updateDarkIcon();
});

// ======== Scroll Reveal (Intersection Observer) ========
const revealEls = document.querySelectorAll('.reveal');
const io = new IntersectionObserver((entries, obs) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('show');
      obs.unobserve(e.target);
    }
  });
}, { threshold: 0.2 });

revealEls.forEach(el => io.observe(el));

// ======== FAQ Accordion ========
document.querySelectorAll('.acc-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const expanded = btn.getAttribute('aria-expanded') === 'true';
    // Close others (optional)
    document.querySelectorAll('.acc-btn[aria-expanded="true"]').forEach(b => {
      if (b !== btn) b.setAttribute('aria-expanded', 'false');
    });
    btn.setAttribute('aria-expanded', String(!expanded));
  });
});

// ======== Testimonials Slider ========
const slides = document.querySelector('.slides');
const slideEls = document.querySelectorAll('.slide');
const dotsWrap = document.getElementById('dots');
let idx = 0;

function renderDots(){
  dotsWrap.innerHTML = '';
  slideEls.forEach((_, i) => {
    const b = document.createElement('button');
    if (i === idx) b.classList.add('active');
    b.addEventListener('click', () => { idx = i; updateSlider(); });
    dotsWrap.appendChild(b);
  });
}
function updateSlider(){
  slides.style.transform = `translateX(-${idx * 100}%)`;
  dotsWrap.querySelectorAll('button').forEach((d,i)=>d.classList.toggle('active', i===idx));
}
renderDots(); updateSlider();

document.getElementById('prev')?.addEventListener('click', () => {
  idx = (idx - 1 + slideEls.length) % slideEls.length; updateSlider();
});
document.getElementById('next')?.addEventListener('click', () => {
  idx = (idx + 1) % slideEls.length; updateSlider();
});
// Auto-play
setInterval(() => { idx = (idx + 1) % slideEls.length; updateSlider(); }, 6000);

// ======== Blog "Read more" ========
document.querySelectorAll('.post').forEach(post => {
  const p = post.querySelector('p.clamp');
  const btn = post.querySelector('.more');
  if (!p || !btn) return;

  let expanded = false;
  btn.addEventListener('click', () => {
    expanded = !expanded;
    p.style.display = expanded ? 'block' : '';
    if (!expanded) p.classList.add('clamp'); else p.classList.remove('clamp');
    btn.textContent = expanded ? 'Show less' : 'Read more';
  });
});

// ======== Gallery Lightbox ========
const lightbox = document.getElementById('lightbox');
document.querySelectorAll('.gallery-grid img').forEach(img => {
  img.addEventListener('click', () => {
    lightbox.innerHTML = '';
    const big = new Image();
    big.src = img.src;
    big.alt = img.alt;
    lightbox.appendChild(big);
    lightbox.classList.add('show');
    lightbox.setAttribute('aria-hidden', 'false');
  });
});
lightbox.addEventListener('click', () => {
  lightbox.classList.remove('show');
  lightbox.setAttribute('aria-hidden', 'true');
});
