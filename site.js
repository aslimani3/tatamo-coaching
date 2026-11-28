const nav = document.querySelector('.nav');
const toggle = document.querySelector('.nav-toggle');
const links = document.querySelector('.nav-links');

function setMenu(open) {
  nav.classList.toggle('is-open', open);
  links.classList.toggle('is-open', open);
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
  document.body.style.overflow = open ? 'hidden' : '';
}

toggle.addEventListener('click', () => setMenu(!nav.classList.contains('is-open')));

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && nav.classList.contains('is-open')) {
    setMenu(false);
    toggle.focus();
  }
});

// Remove the demo notice from the footer on every page.
document.querySelectorAll('.footer-legal span').forEach((span) => {
  if (span.textContent.trim() === 'Maquette de démonstration') span.remove();
});

const dynamics = document.querySelectorAll('.dyn-item');

function openDynamic(target) {
  dynamics.forEach((item) => {
    const open = item === target;
    item.classList.toggle('is-open', open);
    item.querySelector('.dyn-btn').setAttribute('aria-expanded', String(open));
  });
}

dynamics.forEach((item) => {
  const button = item.querySelector('.dyn-btn');
  button.addEventListener('click', () => openDynamic(item));
  button.addEventListener('focus', () => openDynamic(item));
  if (window.matchMedia('(hover: hover) and (min-width: 761px)').matches) {
    item.addEventListener('mouseenter', () => openDynamic(item));
  }
});
