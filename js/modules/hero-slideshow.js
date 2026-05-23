export function initHeroSlideshow() {
  const slides = document.querySelectorAll('.hero-slide');
  if (!slides.length) return;

  let current = 0;
  const INTERVAL = 5000;  // ms por imagen
  const FADE    = 1400;   // debe coincidir con transition en CSS

  function next() {
    slides[current].classList.remove('active');
    current = (current + 1) % slides.length;
    slides[current].classList.add('active');
  }

  setInterval(next, INTERVAL);
}
