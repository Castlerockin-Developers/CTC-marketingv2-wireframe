import Link from 'next/link';
import type { ReactNode } from 'react';
import { Logo } from './home';
import { Contract, Laptop, Notebook, Report } from './scenes';
import { btn, tw } from './tw';
import { COMPANIES } from '@/content/site';
import type { Quote } from '@/content/dummy';

// Shared building blocks of the v4 look (first built for the homepage): one filled button per screen,
// text links for everything secondary, painted art cards, result cards.
type PillKind = 'act' | 'white';

/** The one filled button on a screen. Same look as every other primary button (btn('p')); `white` is for photos. */
export function Pill({ href, kind = 'act', children, className = '' }: { href: string; kind?: PillKind; children: ReactNode; className?: string }) {
  // white = the secondary style without its border; overriding btn('p') would fight its !text-white
  return <Link href={href} data-btn="p" className={`${kind === 'white' ? `${btn('s')} !border-transparent` : btn('p')} ${className}`}>{children}</Link>;
}

/** Secondary action: a text link with a sliding arrow (light or on-dark). */
export function TextLink({ href, children, dark, className = '' }: { href: string; children: ReactNode; dark?: boolean; className?: string }) {
  return (
    <Link href={href} className={`group inline-flex min-h-11 items-center gap-1.5 rounded-full text-[16px] font-medium !no-underline ${dark ? 'bg-[color-mix(in_srgb,var(--panel)_70%,transparent)] px-5 !text-white backdrop-blur-md' : '!text-ink'} ${className}`}>
      {children}<span className="transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true">→</span>
    </Link>
  );
}

export const H2 = 'font-head text-h2 font-medium tracking-[-.03em] text-ink';
export const initials = (n: string) => n.split(' ').map((w) => w[0]).slice(0, 2).join('');
const placedAt = (q: Quote) => COMPANIES.find((c) => q.meta.includes(`placed at ${c.name}`));
const scoreIn = (q: Quote) => q.meta.match(/CTC Score ([\d.]+)/)?.[1];

/** Student result card: the outcome (company logo or score) is the headline, the quote backs it up. */
export function Scorecard({ q }: { q: Quote }) {
  const co = placedAt(q), score = scoreIn(q);
  return (
    <figure className="mt-20 grid grid-cols-[220px_1fr] overflow-hidden rounded-[24px] border border-line bg-s1 m:mt-14 m:grid-cols-1" data-reveal="">
      <div className="flex flex-col justify-between gap-6 bg-alt p-7 m:flex-row m:items-center m:p-5">
        <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-s1 font-head text-[20px] font-bold text-muted" aria-hidden="true">{initials(q.name)}</span>
        {co ? <span><span className="block text-[13px] font-medium text-muted">Placed at</span><span className="mt-2 flex h-8 items-center"><Logo c={co} alt={co.name} /></span></span>
          : score ? <span><span className="block text-[13px] font-medium text-muted">CTC Score</span><span className="font-mono text-[34px] font-medium leading-none text-act">{score}<span className="text-[16px] text-muted"> / 10</span></span></span> : null}
      </div>
      <div className="p-8 m:p-6">
        <blockquote className="m-0 font-head text-[22px] font-bold leading-[32px] tracking-[-.01em] text-ink m:text-[19px] m:leading-7">“{q.text}”</blockquote>
        <figcaption className="mt-4 text-[15px] text-body"><b className="font-medium text-ink">{q.name}</b> · {co || score ? q.meta.replace(/,\s*(placed at|CTC Score) .*$/, '') : q.meta}</figcaption>
      </div>
    </figure>
  );
}

export const GLOW = 'rounded-[24px] [background:var(--glow)]';
export const GLASS = 'rounded-[24px] border border-white/15 bg-white/[.08] p-8 text-white backdrop-blur-xl m:p-6';

/** Each hub page's drawing and its ground colour. */
const BANNERS = { notebook: [Notebook, '#D3C9FF'], laptop: [Laptop, '#CDC1FF'], report: [Report, '#BDB1F8'], contract: [Contract, '#DDD5FF'] } as const;

/** Page banner for hub pages: eyebrow, H1, one line, one filled button and a moving drawing. */
export function PageBanner({ scene, eyebrow, h1, sub, cta, link, crumb }: { scene: keyof typeof BANNERS; eyebrow?: string; h1: string; sub: ReactNode; cta?: [string, string]; link?: [string, string]; crumb?: ReactNode }) {
  const [Art, tone] = BANNERS[scene];
  return (
    <section className="py-14 text-ink m:py-9" style={{ background: tone }} data-hide-sticky>
      <div className={`${tw.wrap} grid min-h-[380px] grid-cols-[7fr_5fr] items-center gap-16 nav:grid-cols-1 nav:gap-9`}>
        <div>
          {crumb && <div className="mb-5 [&_*]:!text-inherit">{crumb}</div>}
          {eyebrow && <p className="text-[15px] font-medium">{eyebrow}</p>}
          <h1 className="mt-3 text-balance font-head text-h1 font-bold tracking-[-.035em]">{h1}</h1>
          <p className="mt-5 max-w-[600px] text-lead">{sub}</p>
          {(cta || link) && <div className="mt-8 flex flex-wrap items-center gap-3">{cta && <Pill href={cta[1]}>{cta[0]}</Pill>}{link && <Link href={link[1]} className="inline-flex min-h-11 items-center px-3 font-medium !text-inherit !underline underline-offset-4">{link[0]}</Link>}</div>}
        </div>
        <div className="mx-auto w-full max-w-[460px]"><Art /></div>
      </div>
    </section>
  );
}
