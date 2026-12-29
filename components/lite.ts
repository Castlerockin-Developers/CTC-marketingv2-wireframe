// Light mode for slow machines: set once per visit, when the page cannot hold a steady frame rate. The hero then draws an even 30 frames a second and rests while the page scrolls; globals.css calms the rest.
const root = () => document.documentElement;
export const isLite = () => root().hasAttribute('data-lite');
const KEY = 'ctc-lite';
let scrolled = -1e9;
export const isScrolling = () => performance.now() - scrolled < 160;

export function goLite() {
  root().setAttribute('data-lite', '');
  try { sessionStorage.setItem(KEY, '1'); } catch { /* storage blocked: measured again on the next page */ }
}

/** Counts late frames in three samples of 60 (after load, then during the next two scrolls); a third of them late means a slow machine. */
export function watchFrames() {
  try { if (sessionStorage.getItem(KEY)) goLite(); } catch { /* storage blocked */ }
  let raf = 0, last = 0, n = 0, late = 0, left = 3, running = false;
  const frame = (now: number) => {
    if (last) { n++; if (now - last > 24) late++; }
    last = now;
    if (n < 60) { raf = requestAnimationFrame(frame); return; }
    running = false; left--;
    if (late > 20) goLite();
  };
  const sample = () => { if (running || !left || isLite()) return; running = true; last = n = late = 0; raf = requestAnimationFrame(frame); };
  const onScroll = () => { scrolled = performance.now(); if (left < 3) sample(); };
  const first = setTimeout(sample, 1000); // the start-up work itself is not a fair sample
  addEventListener('scroll', onScroll, { passive: true });
  return () => { clearTimeout(first); cancelAnimationFrame(raf); removeEventListener('scroll', onScroll); };
}
