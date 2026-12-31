'use client';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { Icon } from '@/components/ui';
import { ROUTES } from '@/content/routes';

type Co = [name: string, body: string, href: string, link: string, tags?: string[]];

// The featured (big, dark) card starts on a random company and follows the hovered card.
export function CompanyGrid({ cos }: { cos: Co[] }) {
  const picks = cos.flatMap((c, i) => (c[2] === ROUTES.contact ? [] : [i]));
  const [active, setActive] = useState(picks[0]); // server/no-JS render keeps the first card featured
  const last = useRef('');
  useEffect(() => setActive(picks[Math.floor(Math.random() * picks.length)]), []); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <ul className="grid list-none grid-flow-dense grid-cols-4 gap-4 t:grid-cols-2 m:grid-cols-1" data-reveal="kids"
      onPointerMove={(e) => {
        // Only real pointer movement counts: the grid reflows under a still cursor, which would otherwise flip-flop.
        const p = `${e.clientX},${e.clientY}`;
        if (e.pointerType !== 'mouse' || p === last.current) return;
        last.current = p;
        const i = Number((e.target as HTMLElement).closest('li')?.dataset.i);
        if (picks.includes(i)) setActive(i);
      }}>
      {cos.map(([name, body, href, link, tags], k) => {
        const lead = k === active, more = href === ROUTES.contact;
        return (
          <li key={name} data-i={k} className={lead ? 'col-span-2 row-span-2 m:col-span-1' : more ? 'col-span-2 m:col-span-1' : ''}>
            <Link href={href} className={`group relative flex h-full flex-col rounded-[24px] p-7 !no-underline transition-[transform,box-shadow,border-color,background-color,color] duration-200 hover:-translate-y-0.5 ${lead ? 'bg-[var(--panel)] p-10 text-white hover:shadow-[0_24px_60px_rgba(29,29,31,.25)] m:p-7' : more ? 'border-[1.5px] border-dashed border-line-2 bg-transparent hover:border-ink' : 'border border-line bg-s1 hover:border-line-2 hover:shadow-2'}`}>
              <span className={`flex items-center ${lead ? 'gap-5 m:gap-3' : 'gap-3'}`}>
              {/* eslint-disable-next-line @next/next/no-img-element -- static export; slug = lowercased name, marks exist for every listed company */}
              {!more && <span className={`flex flex-none items-center justify-center rounded-xl border border-line bg-white ${lead ? 'h-16 w-16 p-3 m:h-12 m:w-12 m:p-2' : 'h-12 w-12 p-2'}`}><img src={`/images/logos/marks/${name.toLowerCase()}.svg`} alt={`${name} logo`} className="h-full w-full object-contain" loading="lazy" /></span>}
              <span className={`font-head font-extrabold tracking-[-.025em] ${lead ? 'text-[56px] leading-[60px] text-white m:text-[28px] m:leading-9' : 'text-[28px] leading-9 text-ink'}`}>{name}</span>
              </span>
              {lead && tags && <span className="mt-6 flex flex-wrap gap-2">{tags.map((t) => <span key={t} className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[14px] font-medium text-white">{t}</span>)}</span>}
              <span className={`mt-4 block ${lead ? 'max-w-[440px] text-[18px] leading-[30px] text-white/75' : 'text-[15px] leading-6 text-body'}`}>{body}</span>
              <span className={`mt-auto flex items-center gap-2 pt-8 font-medium ${lead ? 'text-lav' : 'text-act'}`}>{link}<span className="transition-transform duration-200 group-hover:translate-x-1"><Icon name="arrow" /></span></span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
