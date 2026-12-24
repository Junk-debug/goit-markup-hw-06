const menu = document.querySelector('.mobile-menu');
const menuButton = document.querySelector('.menu-open');
const backdrop = document.querySelector('.backdrop');

function setMenuOpen(isOpen) {
  menu.classList.toggle('is-open', isOpen);
  menuButton.setAttribute('aria-expanded', isOpen);
}

function setModalOpen(isOpen) {
  backdrop.classList.toggle('is-open', isOpen);
}

menuButton.addEventListener('click', () => setMenuOpen(true));
document
  .querySelector('.mobile-menu-close')
  .addEventListener('click', () => setMenuOpen(false));
menu.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener('click', () => setMenuOpen(false));
});

document
  .querySelector('.hero .primary-action')
  .addEventListener('click', () => setModalOpen(true));
document
  .querySelector('.modal-close')
  .addEventListener('click', () => setModalOpen(false));
backdrop.addEventListener('click', (event) => {
  if (event.target === backdrop) {
    setModalOpen(false);
  }
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    setMenuOpen(false);
    setModalOpen(false);
  }
});

// The menu belongs to the mobile layout only.
window.matchMedia('(min-width: 768px)').addEventListener('change', (event) => {
  if (event.matches) {
    setMenuOpen(false);
  }
});
