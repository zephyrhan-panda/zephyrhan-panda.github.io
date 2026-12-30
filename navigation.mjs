const header = document.querySelector('.site-header');
const menuToggle = header?.querySelector('.menu-toggle');
const menu = header?.querySelector('#section-menu');

if (header && menuToggle && menu) {
  const compactLayout = window.matchMedia('(max-width: 1200px)');
  const links = [...header.querySelectorAll('a[href^="#"]')];
  const sections = links.map(link => ({
    link,
    section: document.getElementById(link.hash.slice(1))
  })).filter(entry => entry.section);

  function setMenuOpen(open, restoreFocus = false) {
    header.classList.toggle('is-menu-open', open);
    menuToggle.setAttribute('aria-expanded', String(open));
    if (restoreFocus) menuToggle.focus();
  }

  menuToggle.addEventListener('click', () => {
    if (compactLayout.matches) {
      setMenuOpen(menuToggle.getAttribute('aria-expanded') !== 'true');
    }
  });

  header.addEventListener('click', event => {
    // Leave anchor navigation, browser history and modifier-clicks native.
    if (event.target.closest('a[href^="#"]')) setMenuOpen(false);
  });

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && header.classList.contains('is-menu-open')) {
      event.preventDefault();
      setMenuOpen(false, true);
    }
  });

  document.addEventListener('pointerdown', event => {
    if (!header.contains(event.target)) setMenuOpen(false);
  });

  compactLayout.addEventListener('change', () => {
    setMenuOpen(false);
    scheduleUpdate();
  });

  let frame = 0;
  let currentLink;

  function updateCurrentSection() {
    frame = 0;
    if (!sections.length) return;
    const threshold = Math.min(window.innerHeight * .3, 220);
    let current;
    for (const entry of sections) {
      if (entry.section.getBoundingClientRect().top <= threshold) current = entry;
    }
    const pageHeight = document.documentElement.scrollHeight;
    if (window.scrollY + window.innerHeight >= pageHeight - 2) {
      current = sections.at(-1);
    }
    const nextLink = current?.link;
    if (nextLink === currentLink) return;
    for (const link of links) {
      if (link === nextLink) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
    currentLink = nextLink;
  }

  function scheduleUpdate() {
    if (!frame) frame = requestAnimationFrame(updateCurrentSection);
  }

  window.addEventListener('scroll', scheduleUpdate, { passive: true });
  window.addEventListener('resize', scheduleUpdate, { passive: true });
  window.addEventListener('hashchange', () => {
    setMenuOpen(false);
    scheduleUpdate();
  });
  window.addEventListener('pageshow', scheduleUpdate);
  document.addEventListener('load', scheduleUpdate, true);
  document.addEventListener('toggle', scheduleUpdate, true);
  if (typeof ResizeObserver !== 'undefined') {
    new ResizeObserver(scheduleUpdate).observe(document.body);
  }
  scheduleUpdate();
}
