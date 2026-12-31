import { Fragment } from 'react';
import { BriefcaseIcon, BuildingsIcon, GraduationCapIcon } from '@phosphor-icons/react/ssr';
import { Pill, TextLink } from '@/components/brand';
import { Icon } from '@/components/ui';
import HeroCards from '@/components/HeroCards';

// Home page hero; app/page.tsx swaps its copy by URL hash (#students, #institutions, #companies), the page body stays the same.

const AUD = [['students', 'Students'], ['institutions', 'Institutions'], ['companies', 'Companies']] as const;
type Aud = (typeof AUD)[number][0];
const AUD_ICON = { students: GraduationCapIcon, institutions: BuildingsIcon, companies: BriefcaseIcon };

/** Competitor names as look-alike wordmarks (not their real logos). */
const WORD = 'whitespace-nowrap font-head font-extrabold tracking-[-.02em] text-ink';
const HACKERRANK = <span className={WORD}>HackerRank<span aria-hidden="true" className="ml-[.08em] inline-block h-[.72em] w-[.42em] bg-act align-baseline" /></span>;
const LEETCODE = <span className={WORD}>Leet<span className="text-[#B45309]">Code</span></span>;
const INDIABIX = (
  <span className="whitespace-nowrap text-[1.15em] leading-none"><span className="font-[family-name:var(--font-hand)] text-ink">India</span><span className="font-[family-name:var(--font-round)] font-semibold text-[#1A5FD0]">BIX</span></span>
);

const HERO_COPY: Record<Aud, [h1: string, lead: React.ReactNode]> = {
  students: ['Campus placements for the AI era', <>Freshers now build with AI, but {HACKERRANK} puzzles and {INDIABIX} question banks still test them like it’s 2015.</>],
  institutions: ['Placement training for the AI era', 'Your students already build with AI, but CRT still drills old question banks and counts attendance. Track a proctored CTC Score instead.'],
  companies: ['Campus hiring for the AI era', <>AI writes the code now, but {HACKERRANK} and {LEETCODE} still grade freshers on reversing a linked list.</>],
};

/** Audience switcher: plain hash links (AudienceSwitch catches the click); aria-current marks the selected one, a white pill with its icon in a round frame, like the photo on the cards. */
function Tabs({ aud }: { aud: Aud }) {
  return (
    <nav aria-label="Who are you?" className="inline-flex gap-0.5 rounded-full border border-white/80 bg-white/40 p-[3px]">
      {AUD.map(([k, t]) => { const on = k === aud, I = AUD_ICON[k]; return (
        <a key={k} href={`#${k}`} aria-current={on ? 'true' : undefined}
          className={`flex h-9 items-center gap-2 rounded-full text-[14px] !no-underline transition-[background-color,color,box-shadow] duration-200 m:h-11 m:px-4 ${
            on ? 'bg-white pl-[5px] pr-4 font-semibold !text-[#4938B2] shadow-[0_2px_10px_rgb(60_44_130/.16)]' : 'px-3.5 font-medium !text-[#1C1641] hover:bg-white/60 hover:!text-[#4938B2]'}`}>
          <span aria-hidden="true" className={`grid place-items-center m:hidden ${on ? 'size-[26px] rounded-full bg-[#4938B2] text-white' : ''}`}><I size={on ? 15 : 18} weight={on ? 'fill' : 'regular'} /></span>{t}
        </a>
      ); })}
    </nav>
  );
}

/** Hero shared by every audience: the whole screen under the top bar (--bar, set in Header.tsx), with the menu lying on top. Sizes and places: .hero in app/globals.css. */
export function Hero({ aud, cta, link }: { aud: Aud; cta: [string, string]; link?: [string, string] }) {
  const [h1, lead] = HERO_COPY[aud];
  return (
    <section data-hide-sticky>
      <div className="hero relative isolate overflow-hidden text-ink">
        <Tabs aud={aud} />
        <h1 data-now className="mt-9 whitespace-nowrap font-head leading-[1] text-ink m:mt-8">
          {/* word by word like the other headings (Motion.tsx), but in CSS so it starts with the first paint */}
          {h1.split(' ').map((w, i) => <Fragment key={i}>{i > 0 && ' '}{w === 'for' && <br />}<span className={`inline-block hero-word ${w === 'AI' || w === 'era' ? 'font-[family-name:var(--font-serif)] text-[1.1em] italic leading-[.9]' : ''}`} style={{ animationDelay: `${i * 0.07}s` }}>{w}</span></Fragment>)}
        </h1>
        <p className="mt-7 text-pretty font-head text-[20px] leading-[1.55] text-ink m:mt-5 m:text-[15px]">{lead}</p>
        <div className="mt-10 flex flex-wrap items-center gap-3 m:mt-7">
          <Pill href={cta[1]}>{cta[0]}</Pill>
          {link && <TextLink href={link[1]} className="border border-ink bg-white/60 px-6 hover:bg-white">{link[0]}</TextLink>}
        </div>
        <HeroCards />
        <a href="#explore" className="group absolute bottom-6 left-1/2 flex min-h-11 -translate-x-1/2 flex-col items-center gap-2.5 whitespace-nowrap text-[14px] font-medium !text-ink !no-underline m:bottom-5">
          Scroll to explore
          <span className="flex h-10 w-10 items-center justify-center rounded-full border border-ink transition-colors duration-fast group-hover:bg-white [&_svg]:h-5 [&_svg]:w-5">
            <span className="flex motion-safe:animate-cue"><Icon name="down" /></span>
          </span>
        </a>
      </div>
      {/* lands with the hero just out of view under the menu */}
      <span id="explore" className="relative top-2 block h-0" />
    </section>
  );
}
