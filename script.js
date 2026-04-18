/* ===========================
   PMJ NET - script.js
   Internet Service Provider
   =========================== */

// ---- FAQ Accordion ----
function toggleFAQ(item) {
  const isOpen = item.classList.contains('open');
  document.querySelectorAll('.faq-item').forEach(el => el.classList.remove('open'));
  if (!isOpen) item.classList.add('open');
}

// ---- Mobile Menu ----
function toggleMenu() {
  const navLinks = document.querySelector('.nav-links');
  const isVisible = navLinks.style.display === 'flex';

  if (isVisible) {
    navLinks.style.display = 'none';
  } else {
    navLinks.style.display    = 'flex';
    navLinks.style.flexDirection = 'column';
    navLinks.style.position   = 'absolute';
    navLinks.style.top        = '72px';
    navLinks.style.left       = '0';
    navLinks.style.right      = '0';
    navLinks.style.background = 'rgba(5,14,26,0.98)';
    navLinks.style.padding    = '20px 5%';
    navLinks.style.borderBottom = '1px solid rgba(0,201,177,0.15)';
  }
}

// ---- Form Submit ----
function submitForm() {
  alert('Terima kasih! Tim PMJ Net akan segera menghubungi Anda dalam 1x24 jam.');
}

// ---- Navbar Scroll Shadow ----
window.addEventListener('scroll', () => {
  const nav = document.querySelector('nav');
  if (window.scrollY > 20) {
    nav.style.boxShadow = '0 4px 30px rgba(0,0,0,0.3)';
  } else {
    nav.style.boxShadow = 'none';
  }
});

// ---- Scroll Reveal (Intersection Observer) ----
document.addEventListener('DOMContentLoaded', () => {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity   = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.feature-card, .pkg-card, .testi-card, .step').forEach(el => {
    el.style.opacity    = '0';
    el.style.transform  = 'translateY(20px)';
    el.style.transition = 'opacity 0.5s ease, transform 0.5s ease, border-color 0.3s, box-shadow 0.3s';
    observer.observe(el);
  });
});
