const menuButton = document.querySelector('.menu-toggle');
const menuLinks = document.querySelector('#nav-links');
function closeMenu() {
  menuButton.setAttribute('aria-expanded', 'false');
  menuLinks.classList.remove('open');
  const services = menuLinks.querySelector('.services-dropdown');
  if (services) services.open = false;
}
menuButton.addEventListener('click', () => {
  const expanded = menuButton.getAttribute('aria-expanded') === 'true';
  if (expanded) { closeMenu(); return; }
  updateMobileMenuHeight();
  menuButton.setAttribute('aria-expanded', String(!expanded));
  menuLinks.classList.toggle('open', !expanded);
});
menuLinks.addEventListener('click', event => {
  if (event.target.closest('a')) closeMenu();
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !document.querySelector('.services-dropdown[open]') && menuButton.getAttribute('aria-expanded') === 'true') {
    closeMenu();
    menuButton.focus();
  }
});
window.matchMedia('(min-width: 1440px)').addEventListener('change', closeMenu);

// Open the selected industry when visitors follow a direct industry link.
function revealIndustry() {
  const section = document.getElementById(location.hash.slice(1));
  if (section instanceof HTMLDetailsElement && section.closest('.industry-list')) {
    section.open = true;
  }
}
window.addEventListener('hashchange', revealIndustry);
revealIndustry();

const servicesDropdown = document.querySelector('.services-dropdown');
if (servicesDropdown) {
  document.addEventListener('click', event => {
    if (!servicesDropdown.contains(event.target)) servicesDropdown.open = false;
  });
  servicesDropdown.addEventListener('click', event => {
    if (event.target.closest('a')) servicesDropdown.open = false;
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && servicesDropdown.open) {
      servicesDropdown.open = false;
      servicesDropdown.querySelector('summary').focus();
    }
  });
  if (matchMedia('(hover: hover) and (min-width: 1440px)').matches) {
    servicesDropdown.addEventListener('pointerenter', () => { servicesDropdown.open = true; });
    document.querySelector('header').addEventListener('pointerleave', () => {
      if (!servicesDropdown.contains(document.activeElement)) servicesDropdown.open = false;
    });
  }
}

function updateMobileMenuHeight() {
  menuLinks.style.setProperty('--mobile-menu-top', Math.max(0, document.querySelector('header').getBoundingClientRect().bottom) + 'px');
}
window.addEventListener('resize', updateMobileMenuHeight);
window.addEventListener('scroll', () => {
  if (menuButton.getAttribute('aria-expanded') === 'true') updateMobileMenuHeight();
}, { passive: true });
