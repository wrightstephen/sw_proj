// The full set of links stays visible if JavaScript is unavailable.
const menu = document.querySelector('.masthead button');
const nav = document.getElementById('navigation');
const phone = window.matchMedia('(max-width: 55rem)');

function setMenu(open) {
  menu.hidden = !phone.matches;
  menu.setAttribute('aria-expanded', String(open));
  nav.hidden = phone.matches && !open;
}
setMenu(false);
phone.addEventListener('change', () => setMenu(false));
menu.addEventListener('click', () => setMenu(nav.hidden));
nav.addEventListener('click', () => setMenu(false));
document.addEventListener('click', event => {
  if (!event.target.closest('.masthead')) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !menu.hidden && !nav.hidden) {
    setMenu(false);
    menu.focus();
  }
});

// Keep the current section underlined as the reader scrolls.
const links = Array.from(nav.querySelectorAll('a[href^="#"]'));
if (links.length) {
  const sections = links.map(link => document.getElementById(link.hash.slice(1)));
  function markSection() {
    let index = 0;
    sections.forEach((section, i) => {
      if (section.getBoundingClientRect().top <= 135) index = i;
    });
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
      index = links.length - 1;
    }
    if (!links[index].hasAttribute('aria-current')) {
      links.forEach(link => link.removeAttribute('aria-current'));
      links[index].setAttribute('aria-current', 'location');
    }
  }
  window.addEventListener('scroll', markSection, { passive: true });
  window.addEventListener('resize', markSection);
  markSection();
}
