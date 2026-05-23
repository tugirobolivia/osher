import { initAnimations, initPageReveal } from './modules/animations.js';
import { initIndustriesCarousel } from './modules/carousel.js';
import { initContactForm } from './modules/contact-form.js';
import { initNavbar } from './modules/navbar.js';
import { initNavigation } from './modules/navigation.js';
import { initHeroSlideshow } from './modules/hero-slideshow.js';

document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  initNavbar();
  initIndustriesCarousel();
  initAnimations();
  initContactForm();
  initPageReveal();
  initHeroSlideshow();
});
