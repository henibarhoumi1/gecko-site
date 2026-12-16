// GECKO motion, kept quiet on purpose: smooth scrolling, links that glide to a section, and content that settles
// in as it comes into view. Everything is skipped with reduced motion, and the page reads fine without it.
import Lenis from 'lenis';

const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const root = document.documentElement;
const headerH = () => parseFloat(getComputedStyle(root).getPropertyValue('--header')) || 72;

// ---- Smooth scroll -------------------------------------------------------------------------------------
let lenis: Lenis | null = null;
if (!still) {
  lenis = new Lenis({ lerp: 0.1, smoothWheel: true, wheelMultiplier: 0.95, touchMultiplier: 1.4 });
  const raf = (t: number) => { lenis!.raf(t); requestAnimationFrame(raf); };
  requestAnimationFrame(raf);
  // Stop smooth scrolling while the menu sheet is open.
  new MutationObserver(() => (root.classList.contains('locked') ? lenis!.stop() : lenis!.start()))
    .observe(root, { attributes: true, attributeFilter: ['class'] });
}

// Links to a section of this page glide there, clear of the header.
document.addEventListener('click', (e) => {
  const a = (e.target as Element).closest?.('a[href*="#"]') as HTMLAnchorElement | null;
  if (!a || a.origin !== location.origin || a.pathname !== location.pathname || a.hash.length < 2) return;
  const el = document.getElementById(decodeURIComponent(a.hash.slice(1)));
  if (!el) return;
  e.preventDefault();
  if (lenis) lenis.scrollTo(el, { offset: -headerH() + 1, duration: 1.2 });
  else el.scrollIntoView({ block: 'start' });
  history.pushState(null, '', a.hash);
  const h = el.querySelector<HTMLElement>('[tabindex="-1"]');
  if (h) setTimeout(() => h.focus({ preventScroll: true }), still ? 0 : 800);
});
if (location.hash.length > 1) {
  const el = document.getElementById(decodeURIComponent(location.hash.slice(1)));
  if (el) addEventListener('load', () => (lenis ? lenis.scrollTo(el, { offset: -headerH() + 1, immediate: true }) : el.scrollIntoView()), { once: true });
}

// ---- Reveal --------------------------------------------------------------------------------------------
// .rv settles in; [data-in] only gets the class "in" (the stitched gecko uses it to draw itself).
const items = [...document.querySelectorAll<HTMLElement>('.rv, [data-in]')];
if (still || !('IntersectionObserver' in window)) items.forEach((el) => el.classList.add('in'));
else {
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return;
    e.target.classList.add('in');
    io.unobserve(e.target);
  }), { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
  items.forEach((el) => io.observe(el));
}
