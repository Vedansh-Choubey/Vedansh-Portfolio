const menuButton = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

menuButton.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
});

navLinks.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
  });
});

// Small hero text rotation; respects reduced-motion preferences.
const words = ['code', 'AI', 'ideas', 'solutions'];
const wordTarget = document.querySelector('.rotating-word');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!reduceMotion && wordTarget) {
  let index = 0;
  window.setInterval(() => {
    index = (index + 1) % words.length;
    wordTarget.textContent = words[index];
  }, 1900);
}