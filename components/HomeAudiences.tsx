import { Pill, TextLink } from '@/components/brand';

// Home page hero; app/page.tsx swaps its copy by URL hash (#students, #institutions, #companies), the page body stays the same.

const AUD = [['students', 'Students'], ['institutions', 'Institutions'], ['companies', 'Companies']] as const;
type Aud = (typeof AUD)[number][0];

/** Competitor names as look-alike wordmarks in our own colours (not their real logos or colours). */
const HACKERRANK = (
  <span className="whitespace-nowrap font-head font-extrabold tracking-[-.02em] text-ink">HackerRank<span aria-hidden="true" className="ml-[.08em] inline-block h-[.72em] w-[.42em] bg-act align-baseline" /></span>
);
const INDIABIX = (
  <span className="whitespace-nowrap text-[1.15em] leading-none"><span className="font-[family-name:var(--font-hand)] text-ink">India</span><span className="font-[family-name:var(--font-round)] font-semibold text-[#1A5FD0]">BIX</span></span>
);

const HERO_COPY: Record<Aud, [h1: string, lead: React.ReactNode]> = {
  students: ['Campus placements for the AI era', <>Freshers now build with AI, but {HACKERRANK} puzzles and {INDIABIX} question banks still test them like it’s 2015.</>],
  institutions: ['Placement training for the AI era', 'Your students already build with AI, but CRT still drills old question banks and counts attendance. Track a proctored CTC Score instead.'],
  companies: ['Campus hiring for the AI era', <>AI writes the code now, but {HACKERRANK} and LeetCode still grade freshers on reversing a linked list.</>],
};

/** Audience switcher: underline text tabs, plain hash links (AudienceSwitch catches the click); aria-current marks the selected one. */
function Tabs({ aud }: { aud: Aud }) {
  return (
    <nav aria-label="Who are you?" className="inline-flex items-center gap-7 border-b border-line m:gap-5">
      {AUD.map(([k, t]) => (
        <a key={k} href={`#${k}`} aria-current={k === aud ? 'true' : undefined}
          className={`relative flex h-9 items-center text-[14px] font-medium !no-underline transition-colors after:absolute after:inset-x-0 after:-bottom-px after:h-0.5 after:rounded-full after:content-[''] m:h-11 ${
            k === aud ? '!text-ink after:bg-act' : '!text-muted hover:!text-ink'}`}>{t}</a>
      ))}
    </nav>
  );
}

/** AI gradient in the brand lavender scale: a glowing horizon rising from the bottom, drifting slowly. Pure CSS; still for reduced motion. */
function AiGradient() {
  const blob = 'absolute rounded-full blur-[90px] will-change-transform motion-safe:animate-drift m:blur-[60px]';
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden rounded-[32px] bg-[linear-gradient(180deg,#FFFFFF_0%,#F7F5FE_50%,#ECE9FE_100%)] m:rounded-[20px]">
      <div className={`${blob} -bottom-[30%] left-[-10%] h-[70%] w-[55%] bg-[#7765EC] opacity-55 [animation-duration:18s]`} />
      <div className={`${blob} -bottom-[35%] left-[25%] h-[75%] w-[50%] bg-[#4938B2] opacity-55 [animation-delay:-6s] [animation-duration:22s]`} />
      <div className={`${blob} -bottom-[30%] right-[-10%] h-[70%] w-[50%] bg-[#A294F9] opacity-70 [animation-delay:-11s] [animation-duration:20s]`} />
      <div className={`${blob} bottom-[10%] left-[40%] h-[30%] w-[25%] bg-[#BCB2FA] opacity-70 [animation-delay:-3s] [animation-duration:16s]`} />
      {/* fine grain keeps the gradient from banding */}
      <svg className="absolute inset-0 h-full w-full opacity-[.12] mix-blend-overlay">
        <filter id="hero-grain"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" stitchTiles="stitch" /></filter>
        <rect width="100%" height="100%" filter="url(#hero-grain)" />
      </svg>
    </div>
  );
}

/** Hero shared by every audience: tabs, heading, description and actions, centred over the AI gradient. */
export function Hero({ aud, cta, link }: { aud: Aud; cta: [string, string]; link?: [string, string] }) {
  const [h1, lead] = HERO_COPY[aud];
  return (
    <section className="px-4 pt-2 m:px-2" data-hide-sticky>
      <div className="relative isolate flex min-h-[min(82vh,780px)] flex-col items-center justify-center px-6 py-24 text-center m:min-h-[600px] m:px-3 m:py-16">
        <AiGradient />
        <Tabs aud={aud} />
        <h1 data-blur className="mt-10 whitespace-nowrap font-head text-[clamp(36px,4.6vw,76px)] font-bold leading-[.98] tracking-[-.045em] text-ink m:mt-8 m:max-w-[980px] m:whitespace-normal m:text-balance m:text-[40px]">{h1}</h1>
        <p className="mt-7 max-w-[660px] text-balance text-[20px] leading-[1.5] text-body m:mt-5 m:text-[16px]">{lead}</p>
        <div className="mt-10 flex items-center justify-center gap-7 m:mt-8 m:w-full m:flex-col m:gap-3">
          <Pill href={cta[1]}>{cta[0]}</Pill>
          {link && <TextLink href={link[1]}>{link[0]}</TextLink>}
        </div>
      </div>
    </section>
  );
}
