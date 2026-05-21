export function initNavbar() {
  const navbar = document.getElementById('navbar');
  const navbarMenu = document.getElementById('navbar-menu');
  const navbarToggle = document.getElementById('navbar-toggle');
  let lastScrollY = window.scrollY;

  navbarToggle?.addEventListener('click', () => {
    navbarMenu?.classList.toggle('open');
    navbar?.classList.remove('hidden');
  });

  document.addEventListener('click', (event) => {
    if (!navbarMenu?.contains(event.target) && !navbarToggle?.contains(event.target)) {
      navbarMenu?.classList.remove('open');
    }
  });

  window.addEventListener('scroll', () => {
    if (!navbar) {
      return;
    }

    const currentScrollY = window.scrollY;
    const isScrollingDown = currentScrollY > lastScrollY;
    const isMenuOpen = navbarMenu?.classList.contains('open');

    navbar.classList.toggle('scrolled', currentScrollY > 16);

    if (currentScrollY <= 16 || isMenuOpen) {
      navbar.classList.remove('hidden');
    } else if (isScrollingDown) {
      navbar.classList.add('hidden');
      navbarMenu?.classList.remove('open');
    } else {
      navbar.classList.remove('hidden');
    }

    lastScrollY = Math.max(currentScrollY, 0);
  }, { passive: true });
}
