// Year
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// Reveal tool bars when About section is in view
const toolItems = document.querySelectorAll('.tools-list li');
const bars = document.querySelectorAll('.tool-bar');

const io = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in');
    }
  });
}, { threshold: 0.4 });

bars.forEach(bar => io.observe(bar));

// Gallery + Lightbox
const galleryItems = Array.from(document.querySelectorAll('.g-item img'));
galleryItems.forEach((img, i) => {
  img.closest('.g-item').setAttribute('data-index', String(i + 1).padStart(2, '0'));
});

const lightbox = document.getElementById('lightbox');
const lbImg = document.getElementById('lbImg');
const lbCap = document.getElementById('lbCap');
const lbClose = document.getElementById('lbClose');
const lbPrev = document.getElementById('lbPrev');
const lbNext = document.getElementById('lbNext');
let currentIndex = 0;

function openLightbox(i) {
  currentIndex = i;
  const img = galleryItems[currentIndex];
  lbImg.src = img.src;
  lbImg.alt = img.alt;
  lbCap.textContent = img.dataset.cap || img.alt;
  lightbox.classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeLightbox() {
  lightbox.classList.remove('open');
  document.body.style.overflow = '';
}
function showRelative(delta) {
  currentIndex = (currentIndex + delta + galleryItems.length) % galleryItems.length;
  const img = galleryItems[currentIndex];
  lbImg.src = img.src;
  lbImg.alt = img.alt;
  lbCap.textContent = img.dataset.cap || img.alt;
}

galleryItems.forEach((img, i) => {
  img.closest('.g-item').addEventListener('click', () => openLightbox(i));
});
lbClose.addEventListener('click', closeLightbox);
lbPrev.addEventListener('click', () => showRelative(-1));
lbNext.addEventListener('click', () => showRelative(1));
lightbox.addEventListener('click', (e) => {
  if (e.target === lightbox) closeLightbox();
});
document.addEventListener('keydown', (e) => {
  if (!lightbox.classList.contains('open')) return;
  if (e.key === 'Escape') closeLightbox();
  if (e.key === 'ArrowLeft') showRelative(-1);
  if (e.key === 'ArrowRight') showRelative(1);
});

// Simple fade/slide-up reveal for cards
const cards = document.querySelectorAll('.card');
const cardObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      entry.target.style.transition = 'opacity .6s ease, transform .6s ease';
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      cardObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

cards.forEach(card => {
  card.style.opacity = '0';
  card.style.transform = 'translateY(30px)';
  cardObserver.observe(card);
});
