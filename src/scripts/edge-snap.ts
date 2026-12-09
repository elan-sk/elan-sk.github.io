const heroSection = document.getElementById('inicio');
const contactSection = document.getElementById('contacto');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const SETTLE_MS = 140;
const BOTTOM_TRIGGER_RATIO = 0.6;
const TOP_TRIGGER_RATIO = 0.75;

let lastSettledY = window.scrollY;
let snapping = false;
let settleTimer = 0;

const maxScroll = () => document.documentElement.scrollHeight - window.innerHeight;

const isLocked = () => document.body.style.overflow === 'hidden' || document.querySelector('dialog[open]') !== null;

const snapTo = (y: number) => {
  snapping = true;
  window.scrollTo({ top: y, behavior: reducedMotion.matches ? 'auto' : 'smooth' });
};

const onSettle = () => {
  const y = window.scrollY;
  const movedDown = y > lastSettledY;
  const movedUp = y < lastSettledY;
  lastSettledY = y;
  if (snapping) {
    snapping = false;
    return;
  }
  if (isLocked()) return;
  if (movedDown && contactSection && contactSection.getBoundingClientRect().top < window.innerHeight * BOTTOM_TRIGGER_RATIO && maxScroll() - y > 4) {
    snapTo(maxScroll());
    return;
  }
  if (movedUp && heroSection && y > 4 && y < heroSection.offsetHeight * TOP_TRIGGER_RATIO) snapTo(0);
};

window.addEventListener(
  'scroll',
  () => {
    window.clearTimeout(settleTimer);
    settleTimer = window.setTimeout(onSettle, SETTLE_MS);
  },
  { passive: true },
);
