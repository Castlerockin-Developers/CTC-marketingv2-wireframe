'use client';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { useGSAP } from '@gsap/react';
import { watchFrames } from './lite';

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);

// Scroll reveals. Content is fully visible in the HTML; GSAP only hides what is still
// off-screen after hydration, so no-JS and reduced-motion see the final state.
const REVEAL = '[data-reveal]';
const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export default function Motion() {
  const path = usePathname();

  // Scrolling is the browser's own (globals.css): it stays smooth while scripts are busy, which a scripted scroll cannot on a slow laptop.
  useEffect(() => {
    if (calm()) return;
    // Glide only after a click on a same-page link: always-on smooth scrolling breaks the Back button's return to where the reader was.
    let t = 0;
    const rush = () => { document.documentElement.style.scrollBehavior = ''; };
    const land = () => { clearInterval(t); rush(); };
    const glide = (e: MouseEvent) => {
      const a = (e.target as Element).closest?.<HTMLAnchorElement>('a[href*="#"]');
      if (!a || a.pathname !== location.pathname || a.host !== location.host) return;
      land();
      document.documentElement.style.scrollBehavior = 'smooth';
      // A ScrollTrigger refresh (late content, load, resize) can stop the glide halfway: while it lasts, carry on whenever the page stands still.
      let y = -1;
      const end = performance.now() + 2500; // by the clock: timers run late on a busy machine
      t = window.setInterval(() => {
        const to = document.getElementById(a.hash.slice(1));
        if (performance.now() > end) { land(); to?.scrollIntoView(); return; } // too slow to glide there: go straight to it
        if (y === scrollY) to?.scrollIntoView({ behavior: 'smooth' });
        y = scrollY;
      }, 150);
    };
    const TAKEOVER = ['wheel', 'pointerdown', 'keydown'] as const; // the reader moves on
    document.addEventListener('click', glide, true);
    TAKEOVER.forEach((n) => window.addEventListener(n, land, { passive: true }));
    ScrollTrigger.addEventListener('refreshInit', rush); // it measures at the top of the page: its own jumps must not glide
    const stop = watchFrames();
    return () => {
      stop(); land(); document.removeEventListener('click', glide, true);
      TAKEOVER.forEach((n) => window.removeEventListener(n, land));
      ScrollTrigger.removeEventListener('refreshInit', rush);
    };
  }, []);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      // Signature: headings resolve word by word (no blur: it is redrawn every frame and stalls slow laptops).
      // every page heading gets it, except inside article text and forms, and [data-now] headings that must show at once (same selector as globals.css)
      gsap.utils.toArray<HTMLElement>('[data-blur], main h1, main h2').filter((el) => !el.closest('article, form, [data-now]')).forEach((el) => {
        const split = SplitText.create(el, { type: 'words', aria: 'auto' });
        el.classList.add('is-split');
        gsap.from(split.words, {
          opacity: 0, y: 18, duration: 1, ease: 'power3.out', stagger: 0.07,
          scrollTrigger: { trigger: el, start: 'top 88%', once: true },
        });
      });

      // Painted art drifts slower than the page.
      gsap.utils.toArray<HTMLElement>('[data-parallax]').forEach((img) => {
        gsap.fromTo(img, { yPercent: -7 }, { yPercent: 7, ease: 'none', scrollTrigger: { trigger: img.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } });
      });

      const fold = window.innerHeight;
      const below = (els: Element[]) => els.filter((el) => el.getBoundingClientRect().top > fold * 0.9);
      // nested reveals would double-animate, so only the outermost one moves
      const items = below(gsap.utils.toArray<Element>(REVEAL)).filter((el) => !el.parentElement?.closest('[data-reveal]'));
      gsap.set(items, { opacity: 0, y: 24 });
      ScrollTrigger.batch(items, {
        start: 'top 90%', once: true,
        onEnter: (batch) => gsap.to(batch, { opacity: 1, y: 0, duration: 0.9, ease: 'expo.out', stagger: 0.08, overwrite: true }),
      });

      // Score bars "compute" once when they scroll in.
      below(gsap.utils.toArray<Element>('main [data-bar]')).forEach((bar) => {
        gsap.from(bar, { scaleX: 0, transformOrigin: 'left center', duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: bar, start: 'top 92%', once: true } });
      });
    });
    // Fonts, images and late content change page height after the triggers measure; re-measure (debounced) whenever it does,
    // or scroll-linked UI like the home JourneyBar lights the wrong section.
    let t = 0, h = document.body.offsetHeight;
    const ro = new ResizeObserver(() => {
      if (document.body.offsetHeight === h) return;
      h = document.body.offsetHeight;
      clearTimeout(t); t = window.setTimeout(() => ScrollTrigger.refresh(), 150);
    });
    ro.observe(document.body);
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
    return () => { ro.disconnect(); clearTimeout(t); };
  }, { dependencies: [path], revertOnUpdate: true });

  return null;
}
