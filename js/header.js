const header = document.querySelector('.top-bar');
const sections = [...document.querySelectorAll('#features, #team, #portfolio')];
const navLinks = document.querySelectorAll(
  '.navigation-anchor, .mobile-menu-anchor',
);

function updateHeader() {
  // A section becomes current when it reaches the upper third of the screen.
  const line = header.offsetHeight + window.innerHeight / 3;
  const reached = sections.filter(
    (section) => section.getBoundingClientRect().top <= line,
  );
  const currentSection = reached.at(-1) ?? sections[0];

  navLinks.forEach((link) => {
    link.classList.toggle('current', link.hash === `#${currentSection.id}`);
  });
  header.classList.toggle('is-scrolled', window.scrollY > 0);
}

window.addEventListener('scroll', updateHeader, { passive: true });
window.addEventListener('resize', updateHeader);
updateHeader();
