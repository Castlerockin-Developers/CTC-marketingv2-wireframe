'use client';
import Link from 'next/link';
import { useEffect, useId, useRef, useState, type ReactNode } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ROUTES } from '@/content/routes';
import { Icon } from './ui';

gsap.registerPlugin(useGSAP, ScrollTrigger);
const calm = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

type Co = { slug: string; name: string; logoH: number };

/** Company logo SVG at its tuned optical height. */
export function Logo({ c, alt = '', className = '' }: { c: { slug: string; logoH: number }; alt?: string; className?: string }) {
  // eslint-disable-next-line @next/next/no-img-element -- static export; SVGs are tiny and scale themselves
  return <img src={`/images/logos/${c.slug}.svg`} alt={alt} style={{ height: c.logoH }} className={`w-auto max-w-full ${className}`} decoding="async" />;
}

const CELL = 'absolute inset-0 flex items-center justify-center px-6';
const CELL_LOGO = 'transition-transform duration-500 ease-snap group-hover:scale-105 m:scale-90';

/* ---------- Company logo grid whose cells roll to the next set every few seconds ---------- */
export function CompanySwap({ items, cells = 4, every = 3200 }: { items: Co[]; cells?: number; every?: number }) {
  const [k, setK] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  const at = (set: number, i: number) => items[(set * cells + i) % items.length];

  useEffect(() => {
    if (calm() || items.length <= cells) return;
    let t: ReturnType<typeof setInterval> | undefined;
    // Only roll while visible, so it never moves off-screen or steals attention elsewhere.
    const io = new IntersectionObserver(([e]) => {
      clearInterval(t);
      if (e.isIntersecting) t = setInterval(() => setK((x) => x + 1), every);
    });
    if (root.current) io.observe(root.current);
    return () => { io.disconnect(); clearInterval(t); };
  }, [items.length, cells, every]);

  useGSAP(() => {
    if (k === 0) return;
    const q = gsap.utils.selector(root);
    gsap.fromTo(q('[data-prev]'), { yPercent: 0, opacity: 1 }, { yPercent: -100, opacity: 0, duration: 0.9, ease: 'expo.out', stagger: 0.075 });
    gsap.fromTo(q('[data-cur]'), { yPercent: 100, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.9, ease: 'expo.out', stagger: 0.075 });
  }, { dependencies: [k], scope: root });

  return (
    <div ref={root} className="grid grid-cols-4 border-l border-t border-line bg-s1 m:grid-cols-2">
      {Array.from({ length: cells }, (_, i) => {
        const cur = at(k, i), prev = k ? at(k - 1, i) : null;
        return (
          <Link key={i} href={ROUTES.company(cur.slug)} className="group relative h-[112px] overflow-hidden border-b border-r border-line !no-underline transition-colors duration-300 hover:bg-alt m:h-[88px]">
            {prev && <span data-prev aria-hidden="true" className={CELL}><Logo c={prev} className={CELL_LOGO} /></span>}
            <span data-cur className={CELL}><Logo c={cur} alt={`${cur.name} test prep`} className={CELL_LOGO} /></span>
          </Link>
        );
      })}
    </div>
  );
}

/* ---------- Auto-advancing feature tabs with a filling progress bar ---------- */
export type Tab = { title: string; body: ReactNode; visual: ReactNode };

export function FeatureTabs({ tabs, ms = 6000 }: { tabs: Tab[]; ms?: number }) {
  const [cur, setCur] = useState(0);
  const [run, setRun] = useState(false);
  const [paused, setPaused] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const id = useId();

  useEffect(() => {
    if (calm()) return;
    const io = new IntersectionObserver(([e]) => setRun(e.isIntersecting), { threshold: 0.35 });
    if (root.current) io.observe(root.current);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={root} className="grid grid-cols-[5fr_7fr] items-center gap-14 t:gap-10 nav:grid-cols-1 nav:gap-8"
      onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocusCapture={() => setPaused(true)} onBlurCapture={() => setPaused(false)}>
      <div role="tablist" aria-label="Features" aria-orientation="vertical" className="flex flex-col">
        {tabs.map((t, i) => (
          <button key={t.title} id={`${id}-t${i}`} role="tab" type="button" aria-selected={i === cur} aria-controls={`${id}-p${i}`} onClick={() => setCur(i)}
            className={`relative flex cursor-pointer flex-col items-start justify-start border-l-2 border-line bg-transparent py-5 pl-6 text-left transition-opacity duration-300 ${i === cur ? '' : 'opacity-55 hover:opacity-100'}`}>
            {i === cur && <span key={cur} className="absolute -left-[2px] top-0 h-full w-[2px] origin-top bg-act" style={run ? { animation: `tab-fill-y ${ms}ms linear both`, animationPlayState: paused ? 'paused' : 'running' } : undefined}
              onAnimationEnd={() => setCur((c) => (c + 1) % tabs.length)} />}
            <span className="block font-head text-[20px] font-medium leading-7 text-ink">{t.title}</span>
            {/* body opens like an accordion under the active tab */}
            <span className={`grid transition-[grid-template-rows] duration-500 ease-snap ${i === cur ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
              <span className="overflow-hidden"><span className="block pt-2 text-[15px] leading-6 text-body">{t.body}</span></span>
            </span>
          </button>
        ))}
      </div>
      <div className="relative overflow-hidden rounded-[24px] [background:var(--glow)]">
        <div className="grid grid-cols-[minmax(0,1fr)] aspect-[4/3] has-[[data-shot]]:aspect-auto nav:aspect-[16/10] m:aspect-auto m:min-h-[320px] m:has-[[data-shot]]:min-h-0">
          {tabs.map((t, i) => (
            <div key={t.title} id={`${id}-p${i}`} role="tabpanel" aria-labelledby={`${id}-t${i}`}
              className={`[grid-area:1/1] flex items-center justify-center p-10 has-[[data-shot]]:p-3 transition-[opacity,transform,filter] duration-700 ease-snap m:p-5 m:has-[[data-shot]]:p-4 ${i === cur ? 'opacity-100 scale-100 blur-0' : 'pointer-events-none opacity-0 scale-[.98] blur-[6px]'}`}
              inert={i !== cur}>
              <div className="w-full max-w-[440px] has-[[data-shot]]:max-w-none drop-shadow-[0_24px_48px_rgba(29,29,31,.14)]">{t.visual}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ---------- Journey bar: sticky under the header across the three chapters, filling as you read each ---------- */
export function JourneyBar({ items }: { items: [string, string][] }) {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    items.forEach(([, id], i) => {
      const fill = root.current?.querySelectorAll<HTMLElement>('[data-fill]')[i];
      const link = root.current?.querySelectorAll<HTMLElement>('a')[i];
      const sec = document.getElementById(id);
      if (!fill || !sec || !link) return;
      ScrollTrigger.create({
        // fixed line just below the sticky bars (a tab click lands a section's top at ~224px: scroll-mt-36 + scroll-padding 80),
        // so the lit tab is the section being read, at any viewport height
        trigger: sec, start: 'top 240px', end: 'bottom 240px',
        onUpdate: (s) => { fill.style.transform = `scaleX(${s.progress})`; },
        onToggle: (s) => {
          link.toggleAttribute('data-on', s.isActive);
          // Mobile: the tab row scrolls sideways, so keep the active tab in view.
          const row = link.closest('ol');
          if (s.isActive && row && row.scrollWidth > row.clientWidth) row.scrollTo({ left: link.offsetLeft - 16, behavior: 'smooth' });
        },
      });
    });
  }, { scope: root });
  return (
    <nav ref={root} aria-label="How it works" className="sticky top-[72px] z-30 bg-[var(--panel)] shadow-[0_10px_24px_rgb(28_22_65/.22)] m:top-16">
      <ol className="mx-auto flex max-w-[calc(1200px+var(--mar)*2)] list-none items-center gap-3 px-mar py-2.5 nav:overflow-x-auto nav:[scrollbar-width:none] nav:[&::-webkit-scrollbar]:hidden m:gap-2">
        {items.map(([t, id], i) => {
          const end = i === items.length - 1;
          return (
            <li key={id} className={`flex items-center gap-3 m:gap-2 ${end ? 'flex-none' : 'flex-auto nav:flex-none'}`}>
              <a href={`#${id}`} className="group flex h-11 flex-none items-center gap-2.5 whitespace-nowrap rounded-full pl-1.5 pr-4 text-[15px] font-medium !text-white !no-underline transition-colors hover:bg-white/10 data-[on]:bg-white data-[on]:!text-act t:text-[14px]">
                <span className="grid h-8 w-8 place-items-center rounded-full border border-white/40 font-head text-[14px] font-bold transition-colors group-data-[on]:border-act group-data-[on]:bg-act group-data-[on]:text-white">{i + 1}</span>{t}
              </a>
              {/* fills on the way to the next step */}
              <span aria-hidden="true" className={`relative h-[3px] flex-1 overflow-hidden rounded-full bg-white/20 ${end ? 'hidden' : 'nav:w-6 nav:flex-none'}`}><span data-fill className="absolute inset-0 origin-left scale-x-0 rounded-full bg-lav" /></span>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

/* ---------- Student video testimonials: tall poster cards, Watch opens one shared player in a native <dialog> ---------- */
type Story = { name: string; college: string; company: string; headline: string; sub: string; video: string; poster: string; pos: string; captions?: string };
export function VideoStories({ items, companies }: { items: Story[]; companies: Co[] }) {
  const dlg = useRef<HTMLDialogElement>(null);
  const [cur, setCur] = useState<Story | null>(null);
  const row = useRef<HTMLUListElement>(null);
  const open = (s: Story) => { setCur(s); dlg.current?.showModal(); };
  // one card width per click; smooth unless the user prefers reduced motion
  const step = (dir: 1 | -1) => { const r = row.current, li = r?.firstElementChild as HTMLElement | null; if (r && li) r.scrollBy({ left: dir * (li.offsetWidth + 20), behavior: calm() ? 'auto' : 'smooth' }); };
  const ARW = 'flex h-11 w-11 items-center justify-center rounded-full border border-line bg-s1 text-ink transition-colors duration-fast hover:bg-alt [&_svg]:h-5 [&_svg]:w-5';
  return (
    <>
      <div className="mt-8 flex justify-end gap-3 m:hidden">
        <button type="button" onClick={() => step(-1)} aria-label="Previous stories" className={ARW}><span className="rotate-180"><Icon name="arrow" /></span></button>
        <button type="button" onClick={() => step(1)} aria-label="Next stories" className={ARW}><Icon name="arrow" /></button>
      </div>
      {/* one swipe row at every width, scrollbar hidden; bleeds to the screen edge but stays inside the page width */}
      <ul ref={row} className="-mx-mar mt-6 flex list-none snap-x snap-mandatory scroll-px-mar gap-5 overflow-x-auto px-mar [scrollbar-width:none] t:gap-4 [&::-webkit-scrollbar]:hidden" data-reveal="">
        {items.map((s) => {
          const co = companies.find((c) => c.slug === s.company);
          return (
            <li key={s.name} className="relative isolate flex aspect-[9/14] w-[265px] flex-none snap-start flex-col justify-between overflow-hidden rounded-[24px] bg-ink p-6 text-white t:w-[calc((100vw-80px)/3.3)] t:p-5 m:w-[78%]">
              {/* eslint-disable-next-line @next/next/no-img-element -- static export; poster is pre-compressed site art */}
              <img src={s.poster} alt="" loading="lazy" decoding="async" className="absolute inset-0 -z-10 h-full w-full object-cover" style={{ objectPosition: s.pos }} />
              <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(8,16,48,.45),rgba(8,16,48,0)_22%,rgba(8,16,48,.55)_45%,rgba(8,16,48,.92)_70%,rgba(8,16,48,.96))]" />
              {co && <span className="flex h-8 items-center"><Logo c={co} alt={`Placed at ${co.name}`} className="brightness-0 invert" /></span>}
              <div className="[text-shadow:0_1px_12px_rgba(8,16,48,.6)]">
                <p className="text-balance font-head text-[24px] font-medium leading-[1.15] tracking-[-.02em] t:text-[22px]">{s.headline}</p>
                <p className="mt-3 text-[14px] leading-[21px] text-white/95">{s.sub}</p>
                <p className="mt-1 text-[13px] text-white/80">{s.name}, {s.college}</p>
                {/* stretched button: the whole card is the tap target */}
                <button type="button" onClick={() => open(s)} aria-label={`Watch ${s.name}’s story`}
                  className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-full bg-white [text-shadow:none] px-5 text-[15px] font-medium text-ink transition-transform duration-fast after:absolute after:inset-0 after:content-[''] hover:scale-[1.03] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white [&_svg]:h-4 [&_svg]:w-4">
                  <Icon name="play" />Watch
                </button>
              </div>
            </li>
          );
        })}
      </ul>
      <dialog ref={dlg} onClose={() => setCur(null)} onClick={(e) => e.target === dlg.current && dlg.current.close()} aria-label={cur ? `${cur.name}’s story` : 'Student story'}
        className="m-auto w-[min(92vw,440px)] overflow-visible rounded-[24px] bg-transparent p-0 backdrop:bg-[rgba(8,16,48,.8)] backdrop:backdrop-blur-sm">
        {cur && (
          <div className="relative">
            {/* unmounts on close, which stops playback */}
            <video src={cur.video} poster={cur.poster} controls autoPlay playsInline className="block aspect-[9/14] max-h-[85vh] w-full rounded-[24px] bg-black object-cover">
              {cur.captions && <track kind="captions" src={cur.captions} srcLang="en" label="English" default />}
            </video>
            <button type="button" onClick={() => dlg.current?.close()} aria-label="Close video" className="absolute -top-3 -right-3 flex h-11 w-11 items-center justify-center rounded-full bg-white text-ink shadow-2 [&_svg]:h-5 [&_svg]:w-5"><Icon name="x" /></button>
          </div>
        )}
      </dialog>
    </>
  );
}
