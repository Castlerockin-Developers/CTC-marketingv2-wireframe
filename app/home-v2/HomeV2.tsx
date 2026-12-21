import Link from 'next/link';
import type { HTMLAttributes, ReactNode } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { AudienceSwitch, CalmSvg, CalmVideo, DragInHero, Editable, StickyCta } from '@/components/interactive';
import { FaqSec, Main } from '@/components/sections';
import { Steps } from '@/components/blocks';
import { AppShot, Band, Bar, Btn, Card, CHECK_LI, CHECKS, DashWin, Head, Icon, InterviewWin, MentorWin, PracticeWin, PrepDeskWin, ProctorWin, ScoreCard, Sec, Shot, VaultWin } from '@/components/ui';
import { BrandLogo } from '@/components/Logo';
import { CompanySwap, FeatureTabs, JourneyBar, VideoStories } from '@/components/home';
import { split, tw } from '@/components/tw';
import { Art, GLOW, H2, Pill, TextLink } from '@/components/brand';
import { SIGNUP_URL, COMPANIES, NOT_AFFILIATED } from '@/content/site';
import { getFaqs } from '@/lib/cms';
import { HIRING_DRAFT, STATS, VIDEO_STORIES } from '@/content/dummy';
import { ROUTES } from '@/content/routes';

// Hero, Institutions and Companies are also used by the live home page (app/page.tsx, variant "home"). The rest is a
// DEV-ONLY draft of the home page with audience tabs in the hero (Students / Institutions / Companies), switched by URL hash.
// Rendered by app/home-v2..v5/page.dev.tsx, one hero variant each (wave, stage, window, flow) (see HomeV2 at the bottom); production builds skip
// page.dev.tsx (next.config.mjs pageExtensions), so the draft pages are absent there.
// Students = the current home page body; Institutions = sections from /colleges; Companies = placeholder copy (HIRING_DRAFT in content/dummy.ts).
export const DRAFT_META = { robots: { index: false } };

// [hash key, label, icon: the v4 window tabs show it like a favicon]
const AUD = [['students', 'Students', 'book'], ['institutions', 'Institutions', 'building'], ['companies', 'Companies', 'users']] as const;

type Aud = (typeof AUD)[number][0];
type Variant = 'home' | 'wave' | 'stage' | 'window' | 'flow';

/** Hero title and description per page and audience: home = the live home page, wave = v2, stage = v3, window = v4, flow = v5. */
const HERO_COPY: Record<Variant, Record<Aud, [h1: string, lead: ReactNode]>> = {
  home: {
    students: ['Prepare for placements.\nGet hired with confidence.', <>Company-wise mock tests under real exam conditions, plus a <span className="m:hidden">Crack The Campus Score (CTC Score), your </span>placement-readiness score out of 10<span className="m:hidden">, that tells you when you’re ready</span>.</>],
    institutions: ['See every student’s readiness\nbefore the recruiter does.', 'Run proctored placement exams and track readiness by student, batch and department in one dashboard.'],
    companies: ['Hire freshers\nwho are ready on day one.', <>Meet students who’ve cleared proctored, company-pattern mocks.<span className="m:hidden"> Shortlist by CTC Score and skills, then run your own assessment.</span></>],
  },
  wave: {
    students: ['Campus placements are stuck in 2015.', 'IndiaBix PDFs, attendance-only CRT and resume piles. Meet the proctored CTC Score.'],
    institutions: ['Placement training is stuck on attendance.', 'A sign-in sheet can’t tell you who will clear the drive. Proctored mocks and a CTC Score show readiness by student, batch and department.'],
    companies: ['Campus hiring is stuck in the resume pile.', 'Every fresher’s resume reads the same. Shortlist by proctored CTC Score and skills, then run your own assessment.'],
  },
  stage: {
    students: ['Bookmarks don’t get you placed.', 'IndiaBix, PrepInsta, GFG tabs open? Close them. Take a real proctored mock.'],
    institutions: ['Attendance doesn’t get them placed.', 'CRT register full? Now find out who is ready. Run a real proctored mock and track the CTC Score of every batch.'],
    companies: ['Resumes don’t prove they’re ready.', 'Hundreds of PDFs in the inbox? Close them. Shortlist on a proctored CTC Score, then run your own test.'],
  },
  window: {
    students: ['Campus placements for the AI era', 'Freshers now build with AI, but HackerRank puzzles and IndiaBix question banks still test them like it’s 2015.'],
    institutions: ['Placement training for the AI era', 'Your students already build with AI, but CRT still drills old question banks and counts attendance. Track a proctored CTC Score instead.'],
    companies: ['Campus hiring for the AI era', 'AI writes the code now, but HackerRank and LeetCode still grade freshers on reversing a linked list.'],
  },
  flow: {
    students: ['The AI-native placement platform', 'Students, colleges and recruiters all work with AI now, but placement prep is still stuck on question banks and coding puzzles.'],
    institutions: ['The AI-native platform for placement cells', 'Students practise, colleges track and recruiters hire on one proctored CTC Score, while everyone else is still on question banks and coding puzzles.'],
    companies: ['Talent is everywhere. Proof isn’t.', 'LeetCode streaks and HackerRank badges are easy to fake. A proctored CTC Score isn’t, so students prove it, colleges track it and recruiters hire on it.'],
  },
};
const BOX = 'relative isolate flex overflow-hidden rounded-[32px] m:rounded-[20px]';
const TALL = 'min-h-[min(88vh,860px)] m:min-h-[680px]';

/** Audience switcher, styled per hero so it never reads as another button next to the violet CTA. Plain <a> links (hash change; AudienceSwitch
 *  also catches the click, see there); aria-current marks the selected one; every target is 44px+ on phones.
 *  home / wave: underline text tabs. stage (v3) / flow (v5): neutral segmented control, white thumb on a grey track, like an app's view toggle.
 *  window (v4): the browser window's own tabs, so picking an audience opens that tab's screen. */
function Tabs({ aud, variant }: { aud: string; variant: Variant }) {
  if (variant === 'stage' || variant === 'flow') return (
    <nav aria-label="Who are you?" className="inline-flex rounded-xl bg-[#EEECF7] p-1">
      {AUD.map(([k, t]) => (
        <a key={k} href={`#${k}`} aria-current={k === aud ? 'true' : undefined} draggable={false}
          className={`flex min-h-10 items-center rounded-[9px] px-4 text-[14px] font-medium !no-underline transition-colors duration-150 m:min-h-11 m:px-3 ${
            k === aud ? 'bg-white !text-ink shadow-[0_1px_2px_rgba(28,22,65,.14)]' : '!text-body/70 hover:!text-ink'}`}>{t}</a>
      ))}
    </nav>
  );
  if (variant === 'window') return (
    <nav aria-label="Who are you?" className="flex items-end gap-0.5">
      {AUD.map(([k, t, ic]) => (
        <a key={k} href={`#${k}`} aria-current={k === aud ? 'true' : undefined} draggable={false}
          className={`relative -mb-px flex min-h-11 items-center gap-2 rounded-t-[10px] border border-b-0 px-4 text-[13px] font-medium !no-underline transition-colors duration-150 [&_svg]:h-3.5 [&_svg]:w-3.5 t:px-2.5 t:[&_svg]:hidden ${
            k === aud ? 'border-line bg-white !text-ink' : 'border-transparent !text-body/70 hover:bg-white/60 hover:!text-ink'}`}>
          <Icon name={ic} />{t}
        </a>
      ))}
    </nav>
  );
  // stacked (DragInHero's column toggle): left-aligned, each tab keeps its own underline (faint, active in lavender), no side rail
  return (
    <nav aria-label="Who are you?" className="inline-flex items-center gap-7 border-b border-white/20 [text-shadow:0_1px_12px_rgba(0,20,80,.45)] m:gap-5 group-data-[vert]/sw:!items-start group-data-[vert]/sw:border-b-0">
      {AUD.map(([k, t]) => (
        <a key={k} href={`#${k}`} aria-current={k === aud ? 'true' : undefined} draggable={false}
          className={`relative flex h-9 items-center text-[14px] font-medium !no-underline transition-colors after:absolute after:inset-x-0 after:-bottom-px after:h-0.5 after:rounded-full after:content-[''] m:h-11 ${
            k === aud ? '!text-white after:bg-lav' : '!text-white/75 hover:!text-white group-data-[vert]/sw:after:bg-white/25'}`}>{t}</a>
      ))}
    </nav>
  );
}

/** One wave curve that morphs between three shapes and back (SMIL, eased with keySplines, so it never jerks).
 *  frames: [left edge, first trough, middle, second crest, right edge] offsets from y; every frame keeps the same commands so it can tween. */
function wavePath(y: number, [e0, a, m, b, e1]: number[]) {
  return `M0,${y + e0} C240,${y - a} 480,${y - a} 720,${y + m} S1200,${y + b} 1440,${y + e1} L1440,320 L0,320 Z`;
}
function WaveLayer({ id, y, frames, dur, top, bottom }: { id: string; y: number; frames: number[][]; dur: number; top: string; bottom: string }) {
  const values = [...frames, frames[0]].map((f) => wavePath(y, f)).join(';');
  return (
    <>
      <defs><linearGradient id={id} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={top} /><stop offset="1" stopColor={bottom} /></linearGradient></defs>
      <path fill={`url(#${id})`} d={wavePath(y, frames[0])}>
        <animate attributeName="d" dur={`${dur}s`} repeatCount="indefinite" values={values} keyTimes="0;.33;.66;1" calcMode="spline" keySplines=".45 0 .55 1;.45 0 .55 1;.45 0 .55 1" />
      </path>
    </>
  );
}

const GLOW_BLOB = 'absolute rounded-full will-change-transform motion-safe:animate-drift';

/** v2: violet gradient that slowly pans, two drifting glows, three wave curves morphing at different speeds. */
function WaveBg() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(165deg,#1B1260_0%,#3A2AB0_30%,#5B44E3_55%,#8F7FF5_78%,#9FD3FF_100%)] bg-[length:170%_170%] motion-safe:animate-pan">
      <div className={`${GLOW_BLOB} -left-40 -top-48 h-[560px] w-[560px] bg-[radial-gradient(circle,rgba(162,148,249,.55),transparent_65%)] [animation-duration:22s]`} />
      <div className={`${GLOW_BLOB} -right-48 top-1/4 h-[520px] w-[520px] bg-[radial-gradient(circle,rgba(159,211,255,.4),transparent_65%)] [animation-delay:-9s] [animation-duration:28s]`} />
      <CalmSvg viewBox="0 0 1440 320" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-[48%] w-full">
        <WaveLayer id="wv1" y={140} dur={16} top="rgba(255,255,255,.12)" bottom="rgba(162,148,249,.04)" frames={[[0, 40, 10, 30, -10], [-20, 10, -30, 50, 20], [15, 55, 20, 5, -25]]} />
        <WaveLayer id="wv2" y={200} dur={12} top="rgba(188,178,250,.16)" bottom="rgba(255,255,255,.08)" frames={[[10, 20, 25, 40, 0], [-15, 45, -10, 15, 25], [20, 5, 30, 35, -15]]} />
        <WaveLayer id="wv3" y={255} dur={9} top="rgba(255,255,255,.22)" bottom="rgba(159,211,255,.18)" frames={[[0, 18, 8, 22, 6], [12, 6, -14, 30, -8], [-10, 26, 12, 8, 14]]} />
      </CalmSvg>
    </div>
  );
}

/** Browser chrome around a real app screen: three window dots, then either an address bar (v3) or the audience tabs (v4). */
function AppWindow({ bar, children, className = '' }: { bar: ReactNode; children: ReactNode; className?: string }) {
  return (
    <div className={`overflow-hidden rounded-t-2xl border border-b-0 border-line bg-[#EEECF7] shadow-[0_1px_0_rgba(28,22,65,.04),0_40px_80px_-30px_rgba(73,56,178,.38)] ${className}`}>
      <div className="flex min-h-12 items-end gap-4 px-4 pt-2">
        <span aria-hidden="true" className="flex flex-none gap-1.5 self-center pb-1">{[0, 1, 2].map((i) => <i key={i} className="block h-2.5 w-2.5 rounded-full bg-[#D3CEF0]" />)}</span>
        {bar}
      </div>
      <div className="border-t border-line bg-white">{children}</div>
    </div>
  );
}

const CTA_ROW = 'mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 m:flex-col m:items-stretch';

/** Same props as Editable, but fixed text: the live home page must not be click-to-edit. */
function Fixed({ as: As = 'p', className = '', ...rest }: { as?: 'h1' | 'p' } & HTMLAttributes<HTMLElement>) {
  return <As className={`${className} whitespace-pre-line m:whitespace-normal`} {...rest} />;
}

/** Hero shared by every audience: tabs, h1, lead, one filled button and one text link. home / wave / flow (looping video) paint a background behind centred copy, like the home page;
 *  stage (v3) and window (v4) lead with the audience's real app screen instead of decoration. */
export function Hero({ aud, art, pos, cta, link, screen, url, variant }: { aud: Aud; art: string; pos: string; cta: [string, string]; link: [string, string]; screen?: ReactNode; url?: string; variant: Variant }) {
  const [h1, lead] = HERO_COPY[variant][aud];
  const editId = `${variant}-${aud}`; // per page: click-to-edit text saved on one draft must not replace the copy on another
  const light = variant === 'flow'; // the flow video is pale, so its copy is dark
  if (variant === 'stage') return (
    <section className="px-4 pt-2 m:px-2" data-hide-sticky>
      <div className={`${BOX} flex-col items-center bg-[#FBFAFF] ring-1 ring-inset ring-tint`}>
        <div className="flex w-full max-w-[1100px] flex-col items-center px-6 pt-16 text-center m:px-5 m:pt-8">
          <DragInHero id={variant}><Tabs aud={aud} variant={variant} /></DragInHero>
          <Editable as="h1" id={editId + '-h1'} data-blur className="mt-8 text-balance font-head text-[clamp(38px,5.4vw,72px)] font-bold leading-[1.02] tracking-[-.035em] text-ink">{h1}</Editable>
          <Editable id={editId + '-lead'} className="mt-6 max-w-[760px] text-balance text-lead text-body">{lead}</Editable>
          <div className={`${CTA_ROW} justify-center m:w-full`}><Pill href={cta[1]}>{cta[0]}</Pill><TextLink href={link[1]}>{link[0]}</TextLink></div>
        </div>
        {/* the screen rises from the bottom edge: the box crops it, so the hero ends on product, not on padding */}
        <div className="mt-14 h-[min(46vh,440px)] w-full max-w-[1040px] px-10 t:px-6 m:mt-10 m:h-[260px] m:px-3">
          <AppWindow bar={<span className="mb-2 ml-auto mr-auto rounded-md bg-white px-3 py-1 text-[12px] text-muted ring-1 ring-line m:hidden">{url}</span>}>{screen}</AppWindow>
        </div>
      </div>
    </section>
  );
  if (variant === 'window') return (
    <section className="px-4 pt-2 m:px-2" data-hide-sticky>
      <div className={`${BOX} min-h-[min(84vh,780px)] bg-[#F4F2FC] ring-1 ring-inset ring-tint m:flex-col`}>
        <div className="relative z-[1] flex w-[58%] flex-none flex-col justify-center py-16 pl-12 pr-8 t:pl-8 m:w-full m:px-5 m:py-8">
          <Editable as="h1" id={editId + '-h1'} data-blur className="text-balance font-head text-[clamp(30px,3.1vw,48px)] font-bold leading-[1.03] tracking-[-.03em] text-ink">{h1}</Editable>
          <Editable id={editId + '-lead'} className="mt-6 text-balance text-[18px] leading-[28px] text-body t:text-[16px] t:leading-[26px]">{lead}</Editable>
          <div className={CTA_ROW}><Pill href={cta[1]}>{cta[0]}</Pill><TextLink href={link[1]}>{link[0]}</TextLink></div>
        </div>
        {/* the window runs off the right and bottom edges: it reads as the product itself, not a picture of it */}
        <div className="relative flex-1 self-end pt-16 m:h-[340px] m:w-full m:flex-none m:pl-3 m:pt-0">
          <AppWindow className="w-[118%] rounded-tr-none m:w-[140%]" bar={<DragInHero id="window"><Tabs aud={aud} variant={variant} /></DragInHero>}>
            <div className="h-[min(62vh,580px)] overflow-hidden m:h-[290px]">{screen}</div>
          </AppWindow>
        </div>
      </div>
    </section>
  );
  const Text = variant === 'home' ? Fixed : Editable;
  const body = (
    <div className={`mx-auto max-w-[1120px] px-6 pt-[clamp(104px,16vh,164px)] text-center m:pt-16 ${light ? 'flex w-full flex-col items-center' : ''}`}>
      {variant === 'home' ? <Tabs aud={aud} variant={variant} /> : <DragInHero id={variant}><Tabs aud={aud} variant={variant} /></DragInHero>}
      <Text as="h1" id={editId + '-h1'} data-blur className={`mt-8 text-balance font-head text-[clamp(27px,5vw,56px)] leading-[1.1] font-bold tracking-[-.02em] ${light ? 'text-ink' : 'text-white [text-shadow:0_2px_30px_rgba(0,20,80,.25)]'}`}>
        {h1}
      </Text>
      <Text id={editId + '-lead'} className={`mx-auto mt-6 max-w-4xl text-balance text-lead ${light ? 'text-body' : 'text-white/90 [text-shadow:0_1px_16px_rgba(0,20,80,.35)]'}`}>{lead}</Text>
      <div className="mt-9 flex items-center justify-center gap-6 m:flex-col m:gap-3">
        <Pill href={cta[1]} kind={light ? undefined : 'white'}>{cta[0]}</Pill>
        <TextLink href={link[1]} dark={!light}>{link[0]}</TextLink>
      </div>
    </div>
  );
  return (
    <section className="px-4 pt-2 m:px-2" data-hide-sticky>
      {variant === 'home' ? (
        <Art src={art} pos={pos} eager className={`flex items-start justify-center ${TALL}`}
          shade="bg-[linear-gradient(180deg,rgba(10,24,70,.5)_0%,rgba(10,24,70,.34)_55%,rgba(10,24,70,0)_85%)]">{body}</Art>
      ) : (
        <div className={`${BOX} ${TALL} flex-col items-center`}>
          {/* slightly oversized: at exact size the video frame edge shows as a dark line on the right and bottom while scrolling */}
          {light ? <CalmVideo src="/videos/hero-flow.mp4" poster="/images/art/flow.webp" className="pointer-events-none absolute inset-0 -z-10 h-full w-full scale-[1.02] object-cover" /> : <WaveBg />}
          {body}
        </div>
      )}
    </section>
  );
}

// banner height follows screen height so small laptops keep room for the content below; focal point sits high so heads stay in frame when it is short
function ChapterHead({ n, title, art, pos = '50% 25%' }: { n: string; title: string; art: string; pos?: string }) {
  return (
    <Art src={art} pos={pos} className="flex min-h-[clamp(220px,30vh,300px)] flex-col justify-end p-10 t:p-8 m:min-h-[240px] m:p-6">
      <p className="text-[15px] font-medium text-white [text-shadow:0_1px_10px_rgba(0,10,40,.6)]">Step {n}</p>
      <h3 data-blur className="mt-2 max-w-[760px] text-balance font-head text-h1 font-bold tracking-[-.02em] text-white [text-shadow:0_2px_24px_rgba(0,10,40,.25)]">{title}</h3>
    </Art>
  );
}

/** Section intro for the bento sections (#25, #26): pill, heading, then copy in one column, so nothing floats beside an empty gap. */
function SectionHead({ pill, h, children }: { pill: ReactNode; h: string; children: ReactNode }) {
  return (
    <div className="max-w-[720px]">
      {pill}
      <h2 data-blur className={`mt-5 text-balance ${H2}`}>{h}</h2>
      <div className="mt-5">{children}</div>
    </div>
  );
}

function Feature({ p, cta, link, children }: { p: ReactNode; cta?: [string, string]; link?: [string, string]; children: ReactNode }) {
  return (
    <div className="mt-10">
      <div className="max-w-[760px] text-[18px] leading-[30px] text-body">{p}</div>
      {(cta || link) && <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">{cta && <Pill href={cta[1]}>{cta[0]}</Pill>}{link && <TextLink href={link[1]}>{link[0]}</TextLink>}</div>}
      <div className="mt-12 m:mt-10">{children}</div>
    </div>
  );
}


// "Why students choose Crack The Campus" (Homepage copy v2, section 7), set against what free practice sites usually give.
// [what you get, free sites' verdict, free sites in a few words, what Crack The Campus gives]
const WHY: [string, 'yes' | 'part' | 'no', string, string][] = [
  ['Practice questions with explanations', 'yes', 'Yes', 'Yes, every answer explained'],
  ['Company-specific mock tests', 'part', 'Rarely', 'Seven companies, including playable game rounds'],
  ['Real test conditions', 'no', 'No timer or proctoring', 'Proctored mock tests: timer, camera checks, locked screen'],
  ['A placement readiness score', 'no', 'None', 'CTC Score from 0 to 10, week by week'],
  ['Contests and rankings', 'part', 'Rare', 'Monthly coding contests in test conditions'],
  ['Price', 'yes', 'Free', 'Free forever plan; Pro from ₹3,499 for 6 months'],
];
// Coming-soon eyebrow chip and bento card heading for the AI Interviewer and SME sections.
const SOON = 'inline-flex items-center gap-2 rounded-full bg-tint px-3.5 py-1.5 text-[14px] font-medium text-act [&_svg]:h-4 [&_svg]:w-4';
const BENTO_H = 'font-head text-[22px] font-bold tracking-[-.01em] text-ink';
const VERDICT = { yes: ['check', 'bg-black/[.06] text-muted'], part: ['minus', 'bg-black/[.06] text-muted'], no: ['x', 'bg-err-bg text-err'] } as const;

/** Students: the current home page body, unchanged below the hero. */
function Students({ faqs, variant }: { faqs: Awaited<ReturnType<typeof getFaqs>>['home']; variant: Variant }) {
  return (
    <>
        <Hero aud="students" variant={variant} url="app.crackthecampus.com/dashboard" screen={<AppShot shot="dashboard" className="!rounded-none !border-0" />} art="/images/art/hero.webp" pos="50% 70%"
          cta={['Start practicing free', SIGNUP_URL]} link={['See how it works', '#how-it-works']} />

        {/* 2 ---------- trust bar (placeholder numbers: content/dummy.ts) ---------- */}
        <section className="py-14 m:py-12">
          <div className={tw.wrap}>
            <p className="text-center text-[14px] font-medium text-muted">Trusted by engineering students and college placement cells</p>
            <dl className="mt-8 grid grid-cols-3 gap-y-8 divide-x divide-line m:grid-cols-1 m:divide-x-0">
              {([[STATS.students, 'students practicing for placements'], [STATS.drives, 'proctored mock tests taken'], [STATS.contest, 'contest participants']]).map(([b, s]) => (
                <div key={s} className="flex flex-col-reverse text-center"><dt className="mt-1 text-[15px] text-muted">{s}</dt><dd className="m-0 font-head text-[40px] font-bold leading-none tracking-[-.02em] text-ink m:text-[32px]">{b}</dd></div>
              ))}
            </dl>
          </div>
        </section>

        {/* 3 ---------- companies: rolling logo grid ---------- */}
        <section className="pb-[86px] pt-2 m:pb-14" id="top-companies">
          <div className={tw.wrap}>
            <h2 data-blur className={`mx-auto max-w-[720px] text-center ${H2}`}>Mock tests for every company</h2>
            <p className="mx-auto mt-4 max-w-[600px] text-center text-body">Each recruiter has its own rounds, timings and question styles. Pick a company, practice its exact pattern and finish every path with a timed placement mock test.</p>
            <div className="mx-auto mt-10 max-w-[920px]"><CompanySwap items={COMPANIES} /></div>
            <p className="mt-8 text-center text-[15px] text-muted">Don’t see your company? <Link href={ROUTES.contact}>Request it</Link></p>
          </div>
        </section>

        {/* 7 ---------- why students choose us: two cards, ours lifted ---------- */}
        <section className="bg-alt py-sec">
          <div className={tw.wrap}>
            <div className="mx-auto max-w-[700px] text-center">
              <h2 data-blur className={H2}>Why students choose us</h2>
              <p className="mt-5 text-body">Free sites give you questions. A placement preparation platform helps you clear the test itself.</p>
            </div>
            <div className="mx-auto mt-12 grid max-w-[1080px] grid-cols-[5fr_7fr] items-center gap-6 m:grid-cols-1" data-reveal="">
              <div className="rounded-[24px] border border-line bg-white/60 p-8 m:order-2 m:p-6">
                <p className="font-head text-[20px] font-bold text-muted">Free practice sites</p>
                <p className="mt-1 text-[14px] text-muted">Good for questions. That’s about it.</p>
                <ul className="mt-6 list-none">
                  {WHY.map(([what, v, free]) => (
                    <li key={what} className="flex min-h-[72px] items-center gap-4 border-t border-line py-3">
                      <span className={`flex h-8 w-8 flex-none items-center justify-center rounded-full ${VERDICT[v][1]} [&_svg]:h-4 [&_svg]:w-4`}><Icon name={VERDICT[v][0]} /></span>
                      <span><span className="block text-[15px] text-body">{what}</span><span className="text-[13px] text-muted">{free}</span></span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-[28px] bg-[linear-gradient(135deg,#5B44E3,#A294F9_45%,#9FD3FF)] p-[2px] shadow-[0_30px_80px_rgba(91,68,227,.22)]">
                <div className="rounded-[26px] bg-s1 p-9 m:p-6">
                  <div className="flex items-center justify-between gap-4">
                    <BrandLogo className="!h-8" />
                    <span className="rounded-full bg-tint px-3 py-1 text-[13px] font-medium text-act">Built for placement tests</span>
                  </div>
                  <ul className="mt-6 list-none">
                    {WHY.map(([what, , , ctc]) => (
                      <li key={what} className="flex min-h-[72px] items-center gap-4 border-t border-line py-3">
                        <span className="flex h-8 w-8 flex-none items-center justify-center rounded-full bg-act text-white [&_svg]:h-4 [&_svg]:w-4"><Icon name="check" /></span>
                        <span><span className="block text-[16px] font-medium text-ink">{what}</span><span className="text-[14px] text-body">{ctc}</span></span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2"><Pill href={SIGNUP_URL}>Start practicing free</Pill><span className="text-[14px] text-muted">Free forever plan · No credit card</span></div>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* 6 ---------- how it works: four painted chapters, a sticky journey bar ---------- */}
        <div id="how-it-works" className="relative scroll-mt-20 pb-sec">
          <JourneyBar items={[['Learn and practice', 'practice'], ['Prove it under test conditions', 'prove'], ['Get your CTC Score', 'ctc-score'], ['Get placed', 'get-placed']]} />
          <div className={tw.wrap}>
            <div className="mx-auto max-w-[700px] pt-[86px] text-center">
              <h2 data-blur className={H2}>Campus placement prep in four steps</h2>
              <p className="mt-5 text-body">Learn, take proctored mock tests under real conditions, get one clear placement readiness score, then walk into your campus drive ready.</p>
            </div>
            <section id="practice" className="scroll-mt-36 pt-14">
              <ChapterHead n="01" art="/images/art/practice.webp" pos="50% 12%" title="Practice like it’s the real test" />
              <Feature p="Courses, aptitude and coding drills, and company-specific mock tests that follow each recruiter’s real pattern. Works in any browser." link={['See company prep', ROUTES.prep]}>
                <FeatureTabs tabs={[
                  { title: 'Company patterns', body: 'Infosys, Wipro, Capgemini, HCL, LTIMindtree, Oracle and Microsoft, each with a free 10-question sample on its page and full mock tests in the app.', visual: <PrepDeskWin /> },
                  { title: 'Aptitude, topic by topic', body: 'Aptitude test practice for placements: quant, logical reasoning and verbal ability, with timed quizzes.', visual: <PracticeWin label="Web app, aptitude" tags={['Reasoning']} q="If APPLE is written as ELPPA, how is MANGO written?" opts={['OGNAM', 'ONGAM', 'OGMAN']} sel={0} /> },
                  { title: 'Coding in five languages', body: 'Coding practice for placements in Python, Java, C, C++ and JavaScript.', visual: <PracticeWin shot="coding" label="Web app, Python course" tags={['Python', 'Loops']} q="What does range(2, 10, 3) produce?" opts={['2, 5, 8', '2, 4, 6, 8', '3, 6, 9']} sel={0} /> },
                ]} />
              </Feature>
            </section>

            <section id="prove" className="scroll-mt-36 pt-sec">
              <ChapterHead n="02" art="/images/art/proctored.webp" pos="50% 68%" title="Sit the test before the test" />
              <Feature p="Timed, AI-proctored mock tests in the free desktop app, so the real test feels familiar. Every mock ends with a section-by-section report on accuracy and time." cta={['Get the desktop app', ROUTES.download]}>
                <FeatureTabs tabs={[
                  { title: 'Proctored mock tests', body: 'Full timed placement mocks with AI monitoring in a secure window.', visual: <PracticeWin shot="question" /> },
                  { title: 'Results you can act on', body: 'See accuracy and timing by section after every mock.', visual: <DashWin shot="results" title="Your last mock, by section" label="Mock test report" unit="accuracy" rows={[['Quant', 72], ['Reasoning', 81], ['Verbal', 64], ['Pseudocode', 58], ['Coding', 70]]} /> },
                ]} />
              </Feature>
            </section>

            <section id="ctc-score" className="scroll-mt-36 pt-sec">
              <ChapterHead n="03" art="/images/art/ready.webp" pos="50% 8%" title="Know when you’re ready" />
              <div className="mt-10 grid grid-cols-[6fr_5fr] items-center gap-14 m:grid-cols-1 m:gap-10">
                <div>
                  <p className="text-[18px] leading-[30px] text-body">Your CTC Score is a placement readiness score from 0 to 10. It combines three things:</p>
                  <ul className={`${CHECKS} mt-6`}>
                    {[['Skills', 'the courses and company prep you’ve completed'], ['Practice', 'your mock tests and drills, and how consistently you do them'], ['Proctored performance', 'verified results from the desktop app']].map(([b, t]) => (
                      <li className={CHECK_LI} key={b}><Icon name="checkc" /><span><b className="font-medium text-ink">{b}:</b> {t}</span></li>
                    ))}
                  </ul>
                  <p className="mt-6 max-w-[560px] text-body">A score of 7.0 or above means you’re ready for most mass-recruiter tests. Watch it rise week by week as you practice.</p>
                  <p className="mt-3 text-[15px] text-muted">It’s a readiness score, not your salary “CTC”, and only you can see it unless you share your profile.</p>
                  <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3"><Pill href={SIGNUP_URL}>Get my CTC Score</Pill><TextLink href={ROUTES.ctcScore}>How the score is calculated</TextLink></div>
                </div>
                <div className={`p-4 m:p-3 ${GLOW}`} data-reveal=""><div className="drop-shadow-[0_16px_32px_rgba(29,29,31,.12)]"><ScoreCard big /></div></div>
              </div>
            </section>

            <section id="get-placed" className="scroll-mt-36 pt-sec">
              <ChapterHead n="04" art="/images/art/placed.webp" pos="50% 24%" title="Get placed" />
              <div className="mt-10 max-w-[760px] text-[18px] leading-[30px] text-body">Walk into your campus drive having already sat the test, under the same timer and the same pressure. Your CTC Score tells you when you’re ready for the aptitude round and the interview that follows.</div>
              <div className="mt-6"><Pill href={SIGNUP_URL}>Start preparing free</Pill></div>
            </section>
          </div>
        </div>

        {/* 6a ---------- student video testimonials (DUMMY data in content/dummy.ts until real videos exist) ---------- */}
        <section className="pb-sec">
          <div className={tw.wrap}>
            <h2 data-blur className={`mx-auto max-w-[720px] text-center ${H2}`}>Hear it from students who got placed</h2>
            <VideoStories items={VIDEO_STORIES} companies={COMPANIES} />
          </div>
        </section>

        {/* 6b ---------- AI interviews (copy doc §6): bento of product snippets ---------- */}
        <section className="py-sec">
          <div className={tw.wrap}>
            <SectionHead pill={<p className={SOON}><Icon name="spark" />AI Interviewer</p>} h="Practice interviews with AI">
                <p className="text-body">The aptitude test is only half the drive. The AI Interviewer runs a mock interview for your role, asks follow-ups and tells you what to improve.</p>
                {/* copy doc: "[confirm free access]" before launch */}
                <Pill href={SIGNUP_URL} className="mt-6">Try a free AI mock interview</Pill>
            </SectionHead>
            <div className="mt-8 grid grid-cols-[7fr_5fr] gap-6 m:grid-cols-1" data-reveal="">
              <div className={`row-span-2 flex flex-col overflow-hidden p-8 m:row-span-1 m:p-6 ${GLOW}`}>
                <h3 className={BENTO_H}>Technical interview</h3>
                <p className="mt-2 max-w-[480px] text-body">Role-based technical interview questions for software engineering and other fresher roles, with follow-ups like a real panel.</p>
                <div className="mt-auto pt-6 drop-shadow-[0_24px_48px_rgba(29,29,31,.14)]"><InterviewWin /></div>
              </div>
              <div className="flex flex-col rounded-[24px] bg-alt p-7 m:p-6">
                <h3 className={BENTO_H}>HR interview</h3>
                <p className="mt-2 text-body">Common HR interview questions such as “Tell me about yourself” and “Why should we hire you?”, practiced until your answers sound natural.</p>
                <div className="mt-auto pt-4" aria-hidden="true"><div className="flex items-center gap-3 rounded-2xl border border-line bg-s1 px-4 py-3 text-[13px] text-ink">
                  <span className="h-2 w-2 flex-none rounded-full bg-err" /><span className="min-w-0 flex-1 truncate">Answering: “Tell me about yourself”</span>
                  <span className="flex h-4 items-end gap-[3px]">{[6, 12, 8, 14, 5].map((h, i) => <i key={i} className="block w-[3px] rounded-full bg-lav" style={{ height: h }} />)}</span><span className="font-mono tabular-nums text-muted">00:48</span>
                </div></div>
              </div>
              <div className="rounded-[24px] bg-alt p-7 m:p-6">
                <div className="flex items-start justify-between gap-3"><h3 className={BENTO_H}>Structured feedback</h3><span className={`${tw.badge} ${tw.bN}`}>Example</span></div>
                {/* copy doc: evaluation criteria still "[confirm]" */}
                <p className="mt-2 text-body">A report on content, clarity and communication, showing which answers to rework first.</p>
                <div className="mt-1" aria-hidden="true">{([['Content', 74], ['Clarity', 81], ['Communication', 63]] as const).map(([k, v]) => <Bar key={k} label={<><span>{k}</span><span className="tabular-nums text-muted">{v}/100</span></>} w={v} />)}</div>
              </div>
            </div>
            <div className="mt-6 flex flex-wrap items-center justify-between gap-x-8 gap-y-2">
              <p className="text-[14px] text-muted">AI feedback helps you prepare. It doesn’t replace a human interviewer or guarantee a selection.</p>
              <TextLink href={ROUTES.aiInterviewer}>See how AI mock interviews work</TextLink>
            </div>
          </div>
        </section>

        {/* 6c ---------- Learn from industry experts (copy doc §10): compact bento plus an expert strip ---------- */}
        <section className="bg-alt py-sec">
          <div className={tw.wrap}>
            <SectionHead pill={<p className={`${SOON} !bg-s1`}><Icon name="users" />SME Network</p>} h="Mentoring from people on the job">
                <p className="text-body">Verified industry experts mentor freshers, set real projects and explain how hiring works in their field.</p>
                <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3"><span className="flex items-center gap-1.5 text-[14px] text-muted [&_svg]:h-4 [&_svg]:w-4 [&_svg]:text-act"><Icon name="shield" />Every expert is reviewed and verified before their profile goes live.</span></div>
            </SectionHead>
            <div className="mt-10 grid grid-cols-2 gap-6 m:grid-cols-1" data-reveal="">
              <div className={`row-span-2 flex flex-col overflow-hidden p-8 m:row-span-1 m:p-6 ${GLOW}`}>
                <h3 className={BENTO_H}>1:1 mentoring</h3>
                <p className="mt-2 max-w-[460px] text-body">Book a session with a verified expert for interview preparation, career choices or a resume review.</p>
                <div className="mt-auto pt-8 drop-shadow-[0_24px_48px_rgba(29,29,31,.14)]"><MentorWin /></div>
              </div>
              <div className="rounded-[24px] bg-s1 p-7 m:p-6">
                <h3 className={BENTO_H}>Industry projects</h3>
                <p className="mt-2 text-body">Build projects designed by working professionals, so your fresher resume shows real work, not just marks.</p>
                <ul className="mt-4 flex list-none flex-wrap gap-2" aria-hidden="true">
                  {([['Database schema', true], ['REST API', true], ['Expert code review', false]] as const).map(([t, done]) => (
                    <li key={t} className={`flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[13px] [&_svg]:h-4 [&_svg]:w-4 ${done ? 'border-line text-ink [&_svg]:text-act' : 'border-dashed border-line-2 text-muted'}`}><Icon name="checkc" />{t}</li>
                  ))}
                </ul>
              </div>
              <div className="rounded-[24px] bg-s1 p-7 m:p-6">
                <h3 className={BENTO_H}>Career guidance</h3>
                <p className="mt-2 text-body">Hear what different roles involve day to day, and which skills recruiters value most, from people who do them.</p>
                {/* one line at desktop; scrolls sideways inside the card on narrow screens instead of wrapping */}
                <div className="-mx-1 mt-4 flex gap-2 overflow-x-auto px-1 [scrollbar-width:none] t:[mask-image:linear-gradient(90deg,#000_80%,transparent)]" aria-hidden="true">{['Software engineer', 'Data analyst', 'QA engineer', 'Cloud engineer'].map((r) => <span key={r} className="flex-none whitespace-nowrap rounded-full bg-alt px-3 py-1 text-[13px] leading-5 text-ink">{r}</span>)}</div>
              </div>
            </div>
            <div className="mt-6 flex items-center justify-between gap-x-8 gap-y-5 rounded-[24px] bg-ink px-8 py-6 text-white m:flex-col m:items-start m:px-6" data-reveal="">
              <p className="text-white/75"><b className="font-head text-[19px] font-bold text-white">Are you an industry professional?</b> Turn your expertise into someone else’s career breakthrough.</p>
              <TextLink href={ROUTES.mentorship} dark className="flex-none">Become a mentor</TextLink>
            </div>
          </div>
        </section>

        {/* 10 ---------- for colleges: a dark section so the second audience reads at a glance ---------- */}
        <section className="py-sec">
          <div className={tw.wrap}>
            <div className="relative grid grid-cols-[5fr_6fr] items-center gap-16 overflow-hidden rounded-[32px] bg-ink px-16 py-20 text-white t:px-10 m:grid-cols-1 m:gap-10 m:rounded-[24px] m:px-6 m:py-12">
              <div aria-hidden="true" className="pointer-events-none absolute -right-40 -top-40 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(91,68,227,.45),transparent_65%)]" />
              <div className="relative">
                <p className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-[14px] font-medium text-white"><Icon name="building" />For placement officers and HODs</p>
                <h2 data-blur className="mt-6 font-head text-h2 font-bold tracking-[-.015em] text-white">Training for colleges</h2>
                <p className="mt-5 text-[18px] leading-[30px] text-white/75">One online proctored exam platform for colleges: run internal exams, track readiness by batch and see who needs help weeks before a recruiter arrives.</p>
                <ul className={`${CHECKS} mt-7 text-white/90 [&_svg]:!text-lav`}>
                  {['AI-proctored internal exams, run on your schedule', 'Placement readiness reports by batch, department and student', 'Curriculum-linked practice from your own syllabus', 'Contest and mock test results across your whole campus'].map((t) => <li className={CHECK_LI} key={t}><Icon name="checkc" /><span>{t}</span></li>)}
                </ul>
                <div className="mt-10 flex flex-wrap items-center gap-6"><Pill href={ROUTES.demo}>Book a 20-minute demo</Pill><TextLink href="#institutions" dark>See what colleges get</TextLink></div>
              </div>
              <div className="relative rounded-[24px] bg-white/[.06] p-8 ring-1 ring-white/10 m:p-4" data-reveal=""><div className="drop-shadow-[0_30px_60px_rgba(0,0,0,.45)]"><DashWin /></div></div>
            </div>
          </div>
        </section>

        <FaqSec h="Questions students ask" items={faqs} />

        {/* 12 ---------- closing: painted dusk, one clear action ---------- */}
        <section className="px-4 py-4 m:px-2" data-hide-sticky>
          <Art src="/images/art/metro.webp" pos="50% 0%" className="flex min-h-[560px] items-end justify-center pb-14 pt-24 m:min-h-[480px] m:pb-10" shade="bg-[linear-gradient(180deg,rgba(8,12,40,.45),rgba(8,12,40,.25)_50%,rgba(8,12,40,.55))]">
            <div className="max-w-[760px] px-6 text-center text-white">
              <h2 data-blur className="font-head text-h1 font-bold tracking-[-.02em] text-white">Start preparing today</h2>
              <p className="mx-auto mt-5 max-w-[560px] text-[18px] leading-7 text-white/85">Create a free account and take your first company mock test in a minute.</p>
              <div className="mt-9 flex items-center justify-center gap-6 m:flex-col m:gap-3">
                <Pill href={SIGNUP_URL} kind="white">Start practicing free</Pill>
                <TextLink href={ROUTES.contact} dark>Talk to us</TextLink>
              </div>
            </div>
          </Art>
        </section>
      <StickyCta cta="Start practicing free" href={SIGNUP_URL} />
    </>
  );
}

/** Institutions: sections reused from /colleges (copy kept in step by hand while this is a draft). */
export function Institutions({ variant }: { variant: Variant }) {
  return (
    <>
      <Hero aud="institutions" variant={variant} url="admin.crackthecampus.com/readiness" screen={<div className="bg-alt p-8 m:p-4"><DashWin /></div>} art="/images/art/students.webp" pos="50% 50%"
        cta={['Book a 20-minute demo', ROUTES.demo]} link={['See the admin suite', '#suite']} />

      <Sec>
        <Head h="Built for the people who own placement results" />
        <div className={`${tw.cols} ${tw.c3}`} data-reveal="kids">
          {[['Placement officers (TPOs)', 'Track readiness across batches and run drive-style assessments.'], ['HODs and faculty', 'See department progress and set practice that matches your syllabus.'], ['Principals and management', 'Get clear reports for reviews and accreditation conversations.']].map(([h, p], k) => (
            <Card key={h} kicker={String(k + 1).padStart(2, '0')} title={h}>{p}</Card>
          ))}
        </div>
      </Sec>

      <Sec className={`${tw.light} scroll-mt-20`} id="suite">
        <Head h="One admin suite for your placement programme" />
        <div className="grid gap-[72px]">
          {[
            ['Proctored assessments', 'Host your internal tests in the proctored desktop app, with AI monitoring and screen lock, and a pre-built question library for aptitude, coding and technical rounds.', 'Assessment builder and live proctoring view', <ProctorWin key="p" />],
            ['Placement training (CRT)', 'Aptitude, coding and company-pattern tracks for every batch, with no extra trainers to schedule.', 'Batch-wise training plan with company tracks', <PracticeWin key="t" label="Batch training, Capgemini track" tags={['Game-based', 'Pseudocode', 'English']} q="Batch 2026 CSE: week 6 of 10. Next drill, pseudocode tracing (30 min)." opts={['Assign to all sections', 'Assign to CSE-A only', 'Schedule for Monday']} sel={0} />],
            ['Readiness analytics', 'Readiness by student, batch and department, with downloadable reports.', 'Readiness dashboard by department', <DashWin key="d" />],
            ['Curriculum vault and AI tutor', 'Upload syllabus, notes, PDFs, videos and slide decks. Students get 24/7 AI help based on your content.', 'Curriculum vault upload screen', <VaultWin key="v" />],
          ].map(([h, p, alt, win], k) => (
            <div className={`${split()} ${k % 2 ? tw.rev : ''} ${tw.imgLast}`} data-reveal="split" key={h as string}>
              <Shot alt={alt as string}>{win}</Shot>
              <div><span className="mb-5 flex items-center gap-3 font-mono text-[13px] font-medium tracking-[.06em] text-act after:h-px after:w-8 after:bg-tint2 after:content-['']">{String(k + 1).padStart(2, '0')}</span><h3 className={tw.h3}>{h}</h3><p className={`${tw.lead} mt-3`}>{p}</p></div>
            </div>
          ))}
        </div>
      </Sec>

      <Steps h="From pilot to full rollout" items={[
        ['Pilot', 'One batch or department, set up with your placement cell.', 'Weeks 1–2'],
        ['Faculty workshop', 'Train faculty and HODs on assessments and reports.', 'Week 3'],
        ['Full launch', 'All batches, scheduled assessments, monthly readiness reviews.', 'Week 4+'],
        ['Ongoing', 'Dedicated account manager and priority support.'],
      ]} />

      <FaqSec h="Questions from placement cells" intro={false} items={[
        ['Can we run our own internal exams?', 'Yes. Upload your tests and run them in the proctored desktop app.'],
        ['Which devices do our labs need?', 'Windows, macOS or Linux machines with webcams and a stable connection: 4 GB RAM and a recent Chrome or Edge.'],
        ['How long does rollout take?', 'A pilot can start within 7 days; full rollout typically takes 4 weeks.'],
        ['Is student data shared with anyone?', 'No. Student data is never sold or shared with recruiters without the student’s consent.'],
      ]} />
      <Band h="See your students’ readiness before the next drive." p="A 20-minute demo with your own use case. No commitment." cta={<Btn href={ROUTES.demo}>Book a demo</Btn>} cta2={<Link href={ROUTES.colleges}>See the full colleges page</Link>} />
      <StickyCta cta="Book a demo" href={ROUTES.demo} />
    </>
  );
}

/** Companies (recruiters): placeholder copy from HIRING_DRAFT; no recruiter product page exists yet. */
export function Companies({ variant }: { variant: Variant }) {
  return (
    <>
      <Hero aud="companies" variant={variant} url="app.crackthecampus.com/assessment" screen={<AppShot shot="question" className="!rounded-none !border-0" />} art="/images/art/metro.webp" pos="50% 60%"
        cta={['Talk to our hiring team', ROUTES.contact]} link={['See how hiring works', '#how-hiring-works']} />

      <Sec>
        <Head h="Why recruiters hire through Crack The Campus" />
        <div className={`${tw.cols} ${tw.c3}`} data-reveal="kids">
          {HIRING_DRAFT.cards.map(([h, p], k) => <Card key={h} kicker={String(k + 1).padStart(2, '0')} title={h}>{p}</Card>)}
        </div>
      </Sec>

      {/* same dark block as the students tab's "for colleges" section, so the pages feel like one site */}
      <section className="pb-sec">
        <div className={tw.wrap}>
          <div className="relative grid grid-cols-[5fr_6fr] items-center gap-16 overflow-hidden rounded-[32px] bg-ink px-16 py-20 text-white t:px-10 m:grid-cols-1 m:gap-10 m:rounded-[24px] m:px-6 m:py-12">
            <div aria-hidden="true" className="pointer-events-none absolute -right-40 -top-40 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(91,68,227,.45),transparent_65%)]" />
            <div className="relative">
              <p className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-[14px] font-medium text-white"><Icon name="shield" />Proctored, not self-reported</p>
              <h2 data-blur className="mt-6 font-head text-h2 font-bold tracking-[-.015em] text-white">Assess candidates under real test conditions</h2>
              <ul className={`${CHECKS} mt-7 text-white/90 [&_svg]:!text-lav`}>
                {HIRING_DRAFT.checks.map((t) => <li className={CHECK_LI} key={t}><Icon name="checkc" /><span>{t}</span></li>)}
              </ul>
            </div>
            <div className="relative rounded-[24px] bg-white/[.06] p-8 ring-1 ring-white/10 m:p-4" data-reveal=""><div className="drop-shadow-[0_30px_60px_rgba(0,0,0,.45)]"><ProctorWin /></div></div>
          </div>
        </div>
      </section>

      <Steps id="how-hiring-works" alt h="From job description to offer" items={HIRING_DRAFT.steps} cta={['Talk to our hiring team', ROUTES.contact]} />
      <FaqSec h="Questions recruiters ask" intro={false} items={HIRING_DRAFT.faqs} />
      <Band h="Meet your next batch of hires." p="Tell us the role. We’ll come back with a shortlist plan." cta={<Btn href={ROUTES.contact}>Talk to our hiring team</Btn>} />
      <StickyCta title="Hiring freshers?" sub="Talk to our team" cta="Contact us" href={ROUTES.contact} />
    </>
  );
}

/** One draft, several hero looks: wave (v2), stage (v3), window (v4), flow (v5). */
export default async function HomeV2({ variant }: { variant: Variant }) {
  const faqs = await getFaqs();
  return (
    <>
      <Header />
      <Main>
        <AudienceSwitch panels={{ students: <Students faqs={faqs.home} variant={variant} />, institutions: <Institutions variant={variant} />, companies: <Companies variant={variant} /> }} />
      </Main>
      <Footer disclaim={NOT_AFFILIATED} />
    </>
  );
}
