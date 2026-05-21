import { initAnimations } from './animations.js';

export function initNavigation() {
  const navbarMenu = document.getElementById('navbar-menu');
  const navLinks = document.querySelectorAll('[data-nav]');
  const pageSections = document.querySelectorAll('.page-section');

  if ('scrollRestoration' in history) {
    history.scrollRestoration = 'manual';
  }

  function navigateTo(sectionId, options = {}) {
    const { scroll = true, behavior = 'auto' } = options;

    pageSections.forEach((section) => {
      section.classList.remove('active');
    });

    const target = document.getElementById(sectionId);
    if (target) {
      target.classList.add('active');
    }

    navLinks.forEach((link) => {
      link.classList.remove('active');
      if (link.getAttribute('data-nav') === sectionId) {
        link.classList.add('active');
      }
    });

    if (scroll) {
      window.scrollTo({ top: 0, left: 0, behavior });
    }

    navbarMenu?.classList.remove('open');

    setTimeout(() => {
      initAnimations();
    }, 100);
  }

  navLinks.forEach((link) => {
    link.addEventListener('click', (event) => {
      event.preventDefault();
      const sectionId = link.getAttribute('data-nav');
      navigateTo(sectionId, { behavior: 'smooth' });
      history.pushState(null, '', `#${sectionId}`);
    });
  });

  document.addEventListener('click', (event) => {
    const anchor = event.target.closest('a[href^="#"]');
    if (anchor && !anchor.hasAttribute('data-nav')) {
      event.preventDefault();
      const hash = anchor.getAttribute('href').substring(1);
      if (hash && document.getElementById(hash)) {
        navigateTo(hash, { behavior: 'smooth' });
        history.pushState(null, '', `#${hash}`);
      }
    }
  });

  window.addEventListener('popstate', () => {
    const hash = window.location.hash.substring(1) || 'inicio';
    navigateTo(hash, { behavior: 'auto' });
  });

  const initialHash = window.location.hash.substring(1);
  if (initialHash && document.getElementById(initialHash)) {
    navigateTo(initialHash, { behavior: 'auto' });
  } else {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }

  requestAnimationFrame(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  });
}
