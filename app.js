// Scroll reveal + Lightbox with keyboard navigation
const reveals = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });
  reveals.forEach((el) => io.observe(el));
} else {
  reveals.forEach((el) => el.classList.add('in'));
}

const shots = Array.from(document.querySelectorAll('.shot'));
const lb = document.getElementById('lightbox');
if (lb && shots.length) {
  const lbImg = document.getElementById('lbImg');
  const lbTitle = document.getElementById('lbTitle');
  const lbDesc = document.getElementById('lbDesc');
  const lbPrev = document.getElementById('lbPrev');
  const lbNext = document.getElementById('lbNext');
  const lbClose = document.getElementById('lbClose');
  let currentIndex = 0;

  function openAt(idx) {
    currentIndex = (idx + shots.length) % shots.length;
    const card = shots[currentIndex];
    const img = card.querySelector('img');
    lbImg.src = img.src;
    lbImg.alt = img.alt;
    lbTitle.textContent = card.querySelector('h3').textContent;
    lbDesc.textContent = card.querySelector('p').textContent;
    if (!lb.open) lb.showModal();
  }

  shots.forEach((card, idx) => card.addEventListener('click', () => openAt(idx)));
  lbPrev?.addEventListener('click', () => openAt(currentIndex - 1));
  lbNext?.addEventListener('click', () => openAt(currentIndex + 1));
  lbClose?.addEventListener('click', () => lb.close());
  lb.addEventListener('click', (e) => { if (e.target === lb) lb.close(); });
  document.addEventListener('keydown', (e) => {
    if (!lb.open) return;
    if (e.key === 'ArrowLeft') openAt(currentIndex - 1);
    if (e.key === 'ArrowRight') openAt(currentIndex + 1);
  });
}
