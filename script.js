// 1. Keep the copyright year up to date
const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();

// 2. "Back to top" button, shown after scrolling down
const topButton = document.createElement('button');
topButton.className = 'to-top';
topButton.type = 'button';
topButton.textContent = '↑';
topButton.setAttribute('aria-label', 'Back to top');
topButton.hidden = true;
topButton.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
document.body.appendChild(topButton);

// 3. Highlight the menu link for the section on screen
const menuLinks = document.querySelectorAll('.links a');

function onScroll() {
  topButton.hidden = window.scrollY < 400;

  let current = 'home';
  menuLinks.forEach((link) => {
    const section = document.querySelector(link.getAttribute('href'));
    if (section && section.getBoundingClientRect().top <= 160) current = section.id;
  });
  // The last sections cannot scroll to the top, so handle the bottom of the page:
  // keep Skills if it was just chosen, otherwise highlight Contact
  if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
    current = location.hash === '#skills' ? 'skills' : 'contact';
  }

  menuLinks.forEach((link) => link.classList.toggle('active', link.getAttribute('href') === '#' + current));
}

window.addEventListener('scroll', onScroll, { passive: true });
window.addEventListener('resize', onScroll);
window.addEventListener('hashchange', onScroll);
onScroll();
