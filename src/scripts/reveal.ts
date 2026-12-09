const STAGGER_MS = 90;
const REVEAL_MS = 600;
const MAX_STAGGER = 5;

const items = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));

const reveal = (item: HTMLElement, order: number) => {
  const step = Math.min(order, MAX_STAGGER);
  item.style.setProperty('--stagger', String(step));
  item.classList.add('is-visible');
  window.setTimeout(() => {
    item.style.setProperty('--stagger', '0');
  }, step * STAGGER_MS + REVEAL_MS);
};

if (!('IntersectionObserver' in window)) {
  items.forEach((item) => item.classList.add('is-visible'));
} else {
  const observer = new IntersectionObserver(
    (entries) => {
      entries
        .filter((entry) => entry.isIntersecting)
        .map((entry) => entry.target as HTMLElement)
        .sort((a, b) => items.indexOf(a) - items.indexOf(b))
        .forEach((item, order) => {
          reveal(item, order);
          observer.unobserve(item);
        });
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.12 },
  );
  items.forEach((item) => observer.observe(item));
}
