const header = document.querySelector<HTMLElement>('[data-site-header]');
const toggle = document.querySelector<HTMLButtonElement>('[data-menu-toggle]');
const menu = document.querySelector<HTMLElement>('[data-menu]');
const links = Array.from(document.querySelectorAll<HTMLAnchorElement>('[data-menu] a[href^="#"]'));
const mobileQuery = window.matchMedia('(max-width: 767px)');

const setMenuOpen = (open: boolean) => {
  if (!toggle || !menu) return;
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
  menu.dataset.open = String(open);
  document.body.style.overflow = open && mobileQuery.matches ? 'hidden' : '';
};

if (toggle && menu) {
  menu.dataset.enhanced = 'true';
  setMenuOpen(false);
  toggle.addEventListener('click', () => setMenuOpen(toggle.getAttribute('aria-expanded') !== 'true'));
  links.forEach((link) => link.addEventListener('click', () => setMenuOpen(false)));
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      setMenuOpen(false);
      toggle.focus();
    }
  });
  mobileQuery.addEventListener('change', () => setMenuOpen(false));
}

const updateHeaderState = () => {
  if (header) header.dataset.scrolled = String(window.scrollY > 8);
};
updateHeaderState();
window.addEventListener('scroll', updateHeaderState, { passive: true });

const sections = links
  .map((link) => document.getElementById(link.hash.slice(1)))
  .filter((section): section is HTMLElement => section !== null);

const setActive = (id: string) => {
  links.forEach((link) => {
    if (link.hash === `#${id}`) link.setAttribute('aria-current', 'true');
    else link.removeAttribute('aria-current');
  });
};

if ('IntersectionObserver' in window && sections.length > 0) {
  const visible = new Map<string, number>();
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => visible.set(entry.target.id, entry.intersectionRatio));
      const current = sections.find((section) => (visible.get(section.id) ?? 0) > 0 && section.getBoundingClientRect().bottom > window.innerHeight * 0.35);
      if (current) setActive(current.id);
    },
    { rootMargin: '-35% 0px -55% 0px', threshold: [0, 0.01] },
  );
  sections.forEach((section) => observer.observe(section));
}
