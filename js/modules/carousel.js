export function initIndustriesCarousel() {
  const carouselTrack = document.getElementById('carousel-track');
  const prevBtn = document.getElementById('carousel-prev');
  const nextBtn = document.getElementById('carousel-next');

  if (!carouselTrack || !prevBtn || !nextBtn) return;

  const originalCards = Array.from(carouselTrack.querySelectorAll('.carousel-card'));
  const originalCount = originalCards.length;
  let currentIndex = 0;
  let autoplayId;

  if (!originalCount) return;

  originalCards.forEach((card) => {
    carouselTrack.appendChild(card.cloneNode(true));
  });

  function getCardWidth() {
    const card = carouselTrack.querySelector('.carousel-card');
    if (!card) return 220;
    const styles = window.getComputedStyle(carouselTrack);
    const gap = parseFloat(styles.columnGap || styles.gap) || 0;
    return card.offsetWidth + gap;
  }

  function updateCarousel(withTransition = true) {
    carouselTrack.style.transition = withTransition ? 'transform 0.5s ease' : 'none';
    carouselTrack.style.transform = `translateX(-${currentIndex * getCardWidth()}px)`;
  }

  function nextSlide() {
    currentIndex += 1;
    updateCarousel();

    if (currentIndex >= originalCount) {
      window.setTimeout(() => {
        currentIndex = 0;
        updateCarousel(false);
      }, 520);
    }
  }

  function prevSlide() {
    if (currentIndex === 0) {
      currentIndex = originalCount;
      updateCarousel(false);
      carouselTrack.offsetHeight;
    }

    currentIndex -= 1;
    updateCarousel();
  }

  function startAutoplay() {
    window.clearInterval(autoplayId);
    autoplayId = window.setInterval(nextSlide, 3200);
  }

  prevBtn.addEventListener('click', () => {
    prevSlide();
    startAutoplay();
  });

  nextBtn.addEventListener('click', () => {
    nextSlide();
    startAutoplay();
  });

  carouselTrack.addEventListener('mouseenter', () => window.clearInterval(autoplayId));
  carouselTrack.addEventListener('mouseleave', startAutoplay);

  window.addEventListener('resize', () => {
    currentIndex = 0;
    updateCarousel(false);
  });

  updateCarousel(false);
  startAutoplay();
}
