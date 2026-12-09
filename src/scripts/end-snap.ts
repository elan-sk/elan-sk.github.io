const target = document.getElementById('contacto');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const SETTLE_MS = 140;
const TRIGGER_RATIO = 0.6;

let lastSettledY = window.scrollY;
let snapping = false;
let settleTimer = 0;

const maxScroll = () => document.documentElement.scrollHeight - window.innerHeight;

const isLocked = () => document.body.style.overflow === 'hidden' || document.querySelector('dialog[open]') !== null;

const onSettle = () => {
  const y = window.scrollY;
  const movedDown = y > lastSettledY;
  lastSettledY = y;
  if (snapping) {
    snapping = false;
    return;
  }
  if (!target || !movedDown || isLocked()) return;
  const reached = target.getBoundingClientRect().top < window.innerHeight * TRIGGER_RATIO;
  if (!reached || maxScroll() - y <= 4) return;
  snapping = true;
  window.scrollTo({ top: maxScroll(), behavior: reducedMotion.matches ? 'auto' : 'smooth' });
};

window.addEventListener(
  'scroll',
  () => {
    window.clearTimeout(settleTimer);
    settleTimer = window.setTimeout(onSettle, SETTLE_MS);
  },
  { passive: true },
);
