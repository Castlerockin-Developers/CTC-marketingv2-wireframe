import Link from 'next/link';
import type { ReactElement, ReactNode, CSSProperties } from 'react';
import {
  ArrowRightIcon, BookOpenIcon, BuildingsIcon, CalendarBlankIcon, CameraIcon, CaretDownIcon, ChartLineUpIcon, ChatCircleDotsIcon,
  CheckCircleIcon, CheckIcon, ClockIcon, CodeIcon, CreditCardIcon, DesktopIcon, DownloadSimpleIcon, EnvelopeIcon, EyeIcon,
  FileTextIcon, HardDrivesIcon, HourglassIcon, ImageIcon, InfoIcon, InstagramLogoIcon, LinkedinLogoIcon, ListIcon, LockSimpleIcon,
  MagnifyingGlassIcon, MapPinIcon, MathOperationsIcon, MinusIcon, PhoneIcon, PlayIcon, QuotesIcon, ArrowsClockwiseIcon,
  ShieldCheckIcon, SparkleIcon, SquaresFourIcon, StackIcon, StarIcon, TargetIcon, TrophyIcon, UserIcon, UsersThreeIcon,
  WarningCircleIcon, XIcon, YoutubeLogoIcon,
} from '@phosphor-icons/react/ssr';
import type { Icon as PhosphorIcon } from '@phosphor-icons/react';
import type { Quote as Q } from '@/content/dummy';
import { ScaleToFit } from './ScaleToFit';
import { SITE_URL } from '@/content/site';
import { btn, card, tw, type BtnKind } from './tw';

const ICONS: Record<string, PhosphorIcon> = {
  arrow: ArrowRightIcon, book: BookOpenIcon, building: BuildingsIcon, cal: CalendarBlankIcon, camera: CameraIcon, chart: ChartLineUpIcon, check: CheckIcon,
  alert: WarningCircleIcon, checkc: CheckCircleIcon, clock: ClockIcon, code: CodeIcon, card: CreditCardIcon, dl: DownloadSimpleIcon, eye: EyeIcon, file: FileTextIcon,
  hourglass: HourglassIcon, image: ImageIcon, info: InfoIcon, instagram: InstagramLogoIcon, layers: StackIcon, grid: SquaresFourIcon, linkedin: LinkedinLogoIcon,
  lock: LockSimpleIcon, mail: EnvelopeIcon, pin: MapPinIcon, chat: ChatCircleDotsIcon, monitor: DesktopIcon, phone: PhoneIcon, play: PlayIcon, quote: QuotesIcon,
  refresh: ArrowsClockwiseIcon, search: MagnifyingGlassIcon, server: HardDrivesIcon, shield: ShieldCheckIcon, sigma: MathOperationsIcon, spark: SparkleIcon, star: StarIcon,
  target: TargetIcon, trophy: TrophyIcon, user: UserIcon, users: UsersThreeIcon, youtube: YoutubeLogoIcon, down: CaretDownIcon, menu: ListIcon, minus: MinusIcon, x: XIcon,
};

export function Icon({ name, className }: { name: string; className?: string }) {
  const C = ICONS[name] ?? InfoIcon;
  return <C className={className} size={24} weight="bold" aria-hidden="true" />; // size 24 = old lucide default; CSS [&_svg]:w-* still overrides
}

/** Primary buttons carry the round arrow chip of the v4 look; small and full-width ones stay plain. */
export function Btn({ href = '#', kind = 'p', sm, blk, className = '', children }: { href?: string; kind?: BtnKind; sm?: boolean; blk?: boolean; className?: string; children: ReactNode }) {
  const chip = kind === 'p' && !sm && !blk;
  return (
    <Link className={`group ${btn(kind, { sm, blk, size: chip ? 'min-h-12 gap-3 pl-6 pr-1.5' : undefined })} ${className}`} data-btn={kind} href={href}>
      {children}
      {chip && <span className="flex h-9 w-9 items-center justify-center rounded-full bg-s1 text-act [&_svg]:h-4 [&_svg]:w-4 [&_svg]:transition-transform [&_svg]:duration-300 group-hover:[&_svg]:translate-x-0.5" aria-hidden="true"><Icon name="arrow" /></span>}
    </Link>
  );
}

export const ARROW = 'font-semibold !no-underline inline-flex items-center gap-1.5 min-h-11 hover:!underline [&_svg]:w-[18px] [&_svg]:h-[18px] [&_svg]:transition-transform [&_svg]:duration-fast [&_svg]:ease-site hover:[&_svg]:translate-x-[3px]';
export function ArrowLink({ href = '#', children, className = '' }: { href?: string; children: ReactNode; className?: string }) {
  return <Link className={`${ARROW} ${className}`} href={href}>{children}<Icon name="arrow" /></Link>;
}

export function Sec({ className = '', id, style, children }: { className?: string; id?: string; style?: CSSProperties; children: ReactNode }) {
  return <section className={`${tw.sec} ${className}`} id={id} style={style}><div className={tw.wrap}>{children}</div></section>;
}

export function Head({ eb, h, p, center, id }: { eb?: string; h: ReactNode; p?: ReactNode; center?: boolean; id?: string }) {
  return (
    <div className={`mb-10 max-w-[760px] m:mb-7 ${center ? 'mx-auto text-center' : ''}`} data-reveal="">
      {eb && <span className={`${tw.eyebrow} mb-3`}>{eb}</span>}
      <h2 className={tw.h2} id={id}>{h}</h2>
      {p && <p className={`${tw.lead} mt-4`}>{p}</p>}
    </div>
  );
}

export const CHECKS = 'list-none grid gap-3';
export const CHECK_LI = 'flex gap-3 items-start [&_svg]:w-5 [&_svg]:h-5 [&_svg]:flex-none [&_svg]:mt-1 [&_svg]:text-act';
export function Checks({ items, className = '', style }: { items: ReactNode[]; className?: string; style?: CSSProperties }) {
  return <ul className={`${CHECKS} ${className}`} style={style}>{items.map((t, k) => <li className={CHECK_LI} key={k}><Icon name="checkc" /><span>{t}</span></li>)}</ul>;
}
/** two-column Checks */
export const CHECKS2 = 'grid-cols-[1fr_1fr] gap-x-8 gap-y-3 m:grid-cols-[minmax(0,1fr)]';

export const Chips = ({ items }: { items: string[] }) => <div className="flex gap-2 flex-wrap mt-6">{items.map((c) => <span className={tw.chip} key={c}>{c}</span>)}</div>;

export const MICRO = 'text-[14px] leading-5 text-tx3 flex gap-2 items-start [&_svg]:w-4 [&_svg]:h-4 [&_svg]:text-act [&_svg]:mt-0.5';
export const Micro = ({ children, icon = 'checkc', style, className = '' }: { children: ReactNode; icon?: string; style?: CSSProperties; className?: string }) => (
  <p className={`${MICRO} ${className}`} style={style}><Icon name={icon} /><span>{children}</span></p>
);

export const NOTE = 'block text-[14px] leading-5 text-tx3 mt-5 [&_svg]:!inline-block [&_svg]:w-4 [&_svg]:h-4 [&_svg]:align-[-3px] [&_svg]:mr-2';
export const Note = ({ children }: { children: ReactNode }) => <p className={NOTE}><Icon name="info" />{children}</p>;

const PH_BASE = 'relative overflow-hidden bg-tint border border-l200 flex flex-col';
export const PH = `${PH_BASE} rounded-xl justify-end min-h-[120px] has-[img]:bg-alt`;
export const PH_IC = 'absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-[70%] w-14 h-14 rounded-[14px] bg-s1 flex items-center justify-center text-muted [&_svg]:w-[26px] [&_svg]:h-[26px]';
/** Striped image frame standing in for a real screenshot/photo. Alt text is the content doc's; no caption (taste rule 1). */
export function Frame({ alt, ratio = '16/10', icon = 'image', className = '', style, src, eager }: { alt: string; ratio?: string; icon?: string; className?: string; style?: CSSProperties; src?: string; eager?: boolean }) {
  if (src) return (
    <figure className={`${PH} ${className}`} style={{ aspectRatio: ratio, ...style }}>
      {/* eslint-disable-next-line @next/next/no-img-element -- static export, images pre-compressed in public/images */}
      <img className="absolute inset-0 w-full h-full object-cover" src={src} alt={alt} loading={eager ? 'eager' : 'lazy'} decoding="async" />
    </figure>
  );
  return (
    <figure className={`${PH} ${className}`} style={{ aspectRatio: ratio, ...style }} role="img" aria-label={alt}>
      <span className={PH_IC}><Icon name={icon} /></span>
    </figure>
  );
}

export function Avatar({ name, size = 48, className = '' }: { name: string; size?: number; className?: string }) {
  const initials = name.replace(/^(Dr\.|Prof\.)\s*/, '').split(' ').map((w) => w[0]).slice(0, 2).join('');
  return (
    <span className={`${PH_BASE} rounded-full min-h-0 aspect-square justify-center w-9 flex-none ${className}`} role="img" aria-label={`Photo of ${name}`} style={{ width: size, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: size / 3, color: 'var(--l800)' }}>
      <span style={{ position: 'relative' }}>{initials}</span>
    </span>
  );
}

export function Crumb({ items }: { items: [string, string?][] }) {
  return (
    <nav className="text-[14px] text-tx3 mb-6 m:mb-4" aria-label="Breadcrumb">
      <JsonLd data={{ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: items.map(([t, href], k) => ({ '@type': 'ListItem', position: k + 1, name: t, ...(href ? { item: `${SITE_URL}${href}` } : {}) })) }} />
      <ol className="list-none flex gap-2 flex-wrap items-center [&>li+li]:before:content-['/'] [&>li+li]:before:mr-2 [&>li+li]:before:text-l300">{items.map(([t, href], k) => (k < items.length - 1 ? <li key={t}><Link className="!text-tx2 !no-underline hover:!underline" href={href || '/'}>{t}</Link></li> : <li key={t} aria-current="page">{t}</li>))}</ol>
    </nav>
  );
}

export const QUOTE = 'flex flex-col gap-5';
export const QM = 'w-8 h-8 text-lav';
export const QUOTE_BQ = 'm-0 text-[18px] leading-7 text-tx font-medium';
export const QUOTE_CAP = 'flex gap-3 items-center mt-auto';
export const QUOTE_WHO = 'block text-tx text-[15px]';
export function Quotes({ items, scroll = true }: { items: Q[]; scroll?: boolean }) {
  return (
    <div className={`${tw.cols} ${tw.c3} ${scroll ? tw.hscroll : ''}`} data-reveal="kids">
      {items.map((q) => (
        <figure className={`${card()} ${QUOTE}`} key={q.name + q.text.slice(0, 8)}>
          <span className={QM}><Icon name="quote" /></span>
          <blockquote className={QUOTE_BQ}>“{q.text}”</blockquote>
          <figcaption className={QUOTE_CAP}><span><b className={QUOTE_WHO}>{q.name}</b><span className="text-[14px] text-tx3">{q.meta}</span></span></figcaption>
        </figure>
      ))}
    </div>
  );
}

/** Proof row: big numbers left-aligned between hairlines. */
export function Proof({ label, stats }: { label: string; stats: [string, string][] }) {
  return (
    <div>
      <span className="mb-8 block text-[13px] font-medium text-muted">{label}</span>
      <div className="grid grid-cols-3 border-y border-line-2 m:grid-cols-2">{stats.map(([b, s]) => (
        <div className="py-8 pr-6 [&+&]:border-l [&+&]:border-line [&+&]:pl-8 m:py-6 m:[&:nth-child(3)]:border-l-0 m:[&:nth-child(3)]:pl-0 m:[&:nth-child(n+3)]:border-t" data-reveal="" key={s}>
          <b className="block font-head text-[48px] font-extrabold leading-none tracking-[-.03em] text-ink tabular-nums t:text-[40px] m:text-[32px]">{b}</b>
          <span className="mt-3 block text-[15px] leading-[22px] text-body">{s}</span>
        </div>
      ))}</div>
    </div>
  );
}

const BAND_LINKS = '[&_a:not([data-btn])]:!text-white [&_a:not([data-btn]):hover]:underline [&_a:not([data-btn])]:underline-offset-4 [&_a:not([data-btn])]:min-h-11 [&_a:not([data-btn])]:inline-flex [&_a:not([data-btn])]:items-center';
// on the painting the filled button turns white with a violet chip
const BAND_BTNS = '[&_[data-btn=p]]:bg-s1 [&_[data-btn=p]]:!text-ink [&_[data-btn=p]:hover]:bg-alt [&_[data-btn=p]_span]:bg-act [&_[data-btn=p]_span]:text-white [&_[data-btn=s]]:bg-[rgba(10,24,70,.32)] [&_[data-btn=s]]:border-white/40 [&_[data-btn=s]]:!text-white [&_[data-btn=s]]:backdrop-blur-md [&_[data-btn=s]:hover]:bg-[rgba(10,24,70,.5)] [&_[data-btn=s]:hover]:border-white/70 [&_[data-btn=s]:active]:bg-[rgba(10,24,70,.6)]';

/** Closing call to action: the painted dusk scene (same look as the homepage's last section). */
export function Band({ h, p, cta, cta2, micro, hide = true }: { h: string; p?: string; cta: ReactNode; cta2?: ReactNode; micro?: string; hide?: boolean }) {
  return (
    <section className="px-4 py-4 m:px-2" data-hide-sticky={hide ? '' : undefined}>
      <div className="relative isolate flex min-h-[520px] items-center justify-center overflow-hidden rounded-[32px] py-24 m:min-h-[440px] m:rounded-[20px]" data-reveal="">
        {/* eslint-disable-next-line @next/next/no-img-element -- static export; art is pre-compressed */}
        <img src="/images/art/metro.webp" alt="" data-parallax loading="lazy" decoding="async" className="absolute inset-x-0 -top-[8%] -z-10 h-[116%] w-full object-cover" style={{ objectPosition: '50% 60%' }} />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(8,12,40,.5),rgba(8,12,40,.3)_50%,rgba(8,12,40,.6))]" />
        <div className="max-w-[760px] px-6 text-center text-white">
          <h2 className="font-head text-h1 font-bold tracking-[-.02em] text-white">{h}</h2>
          {p && <p className="mx-auto mt-5 max-w-[580px] text-[18px] leading-7 text-white/85">{p}</p>}
          <div className={`${tw.ctaRow} mt-9 justify-center gap-x-6 m:flex-col ${BAND_LINKS} ${BAND_BTNS}`}>{cta}{cta2}</div>
          {micro && <p className="mt-4 inline-block rounded-full bg-[rgba(10,24,70,.32)] px-3.5 py-1 text-[14px] font-medium text-white backdrop-blur-md">{micro}</p>}
        </div>
      </div>
    </section>
  );
}

export function Bar({ label, w, g }: { label: ReactNode; w: number; g?: boolean }) {
  return (
    <div className="mt-3">
      <div className="flex justify-between text-[13px] leading-[18px] mb-1.5 text-l900">{label}</div>
      <div className="h-2 rounded-lg bg-l100 overflow-hidden"><i className={`block h-full rounded-lg ${g ? 'bg-[linear-gradient(90deg,#7B66F0,var(--act-h))]' : 'bg-[linear-gradient(90deg,var(--lav),var(--act))]'}`} data-bar="" style={{ width: `${w}%` }} /></div>
    </div>
  );
}

const WIN = 'relative w-full bg-s1 border border-line rounded-[16px] shadow-2 overflow-hidden';
const WIN_BAR = 'h-9 flex items-center px-4 border-b border-line bg-s1 text-[12px] font-medium text-muted';
const UI_ROW = 'flex justify-between items-center gap-2 mb-3 last:mt-3.5 last:mb-0';
const BADGE_N = `${tw.badge} ${tw.bN}`;
const BADGE_V = `${tw.badge} ${tw.bV}`;
/** Real screenshots of the Crack The Campus app (public/images/app). Decorative wrapper keeps the old data-win hook. */
const APP_SHOTS = {
  dashboard: 'Crack The Campus dashboard with streak, CTC Score, test scores and calendar',
  results: 'Results screen listing ranked, campus and practice test scores',
  assessments: 'Assessments screen with live, upcoming and practice tests',
  skills: 'Skill Center with course progress for every course',
  prep: 'Prep Desk listing company-wise preparation tracks',
  contests: 'Arena with elite and classic contests',
  profile: 'Profile with CTC Score, activity heatmap and badges',
  question: 'Timed test question with answer options and a question palette',
  coding: 'Coding exercise with editor and passing test cases',
  'ctc-score': 'Gold-tier CTC Score shield showing 9.2 beside weekly test scores of 84 to 98 percent',
} as const;
export type AppShotName = keyof typeof APP_SHOTS;
export function AppShot({ shot, className = '' }: { shot: AppShotName; className?: string }) {
  const [w, h] = shot === 'ctc-score' ? [1400, 667] : [1600, 1050];
  // eslint-disable-next-line @next/next/no-img-element -- static export; screenshots are pre-compressed webp
  return <img src={`/images/app/${shot}.webp`} alt={APP_SHOTS[shot]} width={w} height={h} loading="lazy" decoding="async" data-win="" data-shot="" className={`block h-auto w-full rounded-xl border border-line/60 bg-s1 ${className}`} />;
}
export const PracticeWin = ({ shot = 'question' }: { shot?: AppShotName } & Record<string, unknown>) => <AppShot shot={shot} />;
export const CodeWin = () => <AppShot shot="coding" />;
export const ScoreCard: (p: { big?: boolean }) => ReactElement = () => <AppShot shot="ctc-score" />;

export function ProctorWin() {
  return (
    <div className={WIN} data-win="" aria-hidden="true">
      <div className={WIN_BAR}><span>Desktop app, proctored</span></div>
      <div className="p-4">
        <div className={UI_ROW}><span className="inline-flex items-center gap-1.5 text-[12px] text-err before:content-[''] before:w-[7px] before:h-[7px] before:rounded-full before:bg-err">Proctoring on</span><span className="font-mono font-medium text-l800 text-[13px] inline-flex gap-1.5 items-center"><Icon name="clock" />42:18</span></div>
        <div className="relative h-[120px] rounded-[10px] bg-[linear-gradient(160deg,#2A2550,var(--ink))] flex items-end p-2.5 overflow-hidden"><span className="absolute left-1/2 top-[22px] w-[54px] h-[54px] -ml-[27px] rounded-full border-2 border-lav shadow-[0_0_0_6px_rgba(162,148,249,.18)]" /><span className="relative inline-flex gap-1.5 items-center text-[12px] text-white bg-[rgba(255,255,255,.12)] py-1 px-2 rounded-full [&_svg]:w-3.5 [&_svg]:h-3.5"><Icon name="camera" />Camera check passed</span></div>
        <div className={UI_ROW}><span className={BADGE_N}>Q 14 / 40</span><span className={BADGE_V}>Screen locked</span></div>
      </div>
    </div>
  );
}

/** College readiness dashboard. Example numbers, labelled as such. */
export function DashWin({ title = 'Batch 2026, readiness by department', rows = [['CSE', 82], ['ISE', 74], ['ECE', 61], ['EEE', 48], ['Mech', 39]], unit = 'ready', label = 'Admin suite', shot }: { shot?: AppShotName; title?: string; rows?: [string, number][]; unit?: string; label?: string }) {
  if (shot) return <AppShot shot={shot} />;
  return (
    <div className={WIN} data-win="" aria-hidden="true">
      <div className={WIN_BAR}><span>{label}</span></div>
      <div className="p-4">
        <div className={UI_ROW}><b className="text-[13px] text-ink">{title}</b><span className={BADGE_N}>Example</span></div>
        {rows.map(([d, v]) => <Bar key={d} label={<><span>{d}</span><span className="tabular-nums text-muted">{v}% {unit}</span></>} w={v} />)}
      </div>
    </div>
  );
}

/** AI Interviewer transcript: question, answer, a follow-up built from the answer. Example content. */
// Prep Desk screen rebuilt in HTML with the app's own layout and company order; each square tile holds the company's real mark
// (public/images/logos/marks). Laid out at the app's width and scaled to fit, so narrow panels keep the real layout.
const PREP_DESK: [slug: string, name: string, status: '' | 'Free' | 'Unlocked'][] = [
  ['amazon', 'Amazon', 'Unlocked'], ['capgemini', 'Capgemini', 'Unlocked'], ['wipro', 'Wipro', 'Unlocked'],
  ['infosys', 'Infosys', 'Free'], ['tcs', 'TCS', ''], ['freshworks', 'Freshworks', ''],
  ['zoho', 'Zoho', ''], ['hcl', 'HCL', ''], ['ltimindtree', 'LTIMindtree', ''],
];
export function PrepDeskWin() {
  const n = PREP_DESK.length;
  const chip = 'rounded px-1.5 py-0.5 text-[10px] font-semibold leading-none';
  return (
    <div className="block w-full overflow-hidden rounded-xl border border-line/60 bg-s1" data-win="" data-shot="" role="img" aria-label="Prep Desk listing company-wise preparation tracks">
      <ScaleToFit width={1000}>
        <div className="flex h-[658px] flex-col bg-[#FCFBFF] px-6 py-5">
          <p className="font-head text-[26px] font-bold tracking-[-.01em] text-ink">Prep Desk</p>
          <div className="mt-2 inline-flex self-start gap-1 rounded-xl border border-line bg-l50 p-1 text-[13px] font-semibold">
            <span className="inline-flex items-center gap-2 rounded-lg bg-act px-3.5 py-2 text-white [&_svg]:h-3.5 [&_svg]:w-3.5"><Icon name="grid" />All companies <span className="ml-1 text-[11px] opacity-80">{n}</span></span>
            <span className="inline-flex items-center gap-2 px-3.5 py-2 text-ink [&_svg]:h-3.5 [&_svg]:w-3.5"><Icon name="file" />My preparation <span className="ml-1 text-[11px] text-muted">3</span></span>
          </div>
          <div className="mt-4 flex items-center justify-between">
            <p className="text-[16px] font-semibold text-ink">Companies <span className="font-normal text-muted">{n}</span></p>
            <div className="flex gap-0.5 rounded-lg border border-line bg-l50 p-0.5 text-[12px] font-semibold"><span className="rounded-md bg-act px-2.5 py-1 text-white">All <span className="ml-1 font-medium opacity-80">{n}</span></span><span className="px-2.5 py-1 text-ink">IT <span className="ml-1 font-medium text-muted">{n}</span></span><span className="px-2.5 py-1 text-ink">Non-IT <span className="ml-1 font-medium text-muted">0</span></span></div>
          </div>
          <ul className="mt-3 grid flex-1 list-none auto-rows-fr grid-cols-3 gap-3">
            {PREP_DESK.map(([slug, name, st]) => (
              <li key={slug} className="flex flex-col justify-between rounded-xl border border-line bg-white px-4 py-4">
                <div className="flex items-center gap-2.5">
                  {/* eslint-disable-next-line @next/next/no-img-element -- static export */}
                  <span className="flex h-9 w-9 flex-none items-center justify-center rounded-lg border border-line bg-white p-1.5"><img src={`/images/logos/marks/${slug}.svg`} alt="" className="h-full w-full object-contain" loading="lazy" /></span>
                  <b className="text-[15px] font-semibold text-ink">{name}</b>
                  <span className={`${chip} bg-alt text-act`}>IT</span>
                  {st && <span className={`${chip} bg-ok-bg text-ok`}>{st}</span>}
                </div>
                <span className="mt-2.5 self-start rounded-lg border border-line-ui/60 px-3 py-1.5 text-[12px] font-semibold text-act">{st ? 'View rounds' : 'Unlock with claim'}</span>
              </li>
            ))}
          </ul>
        </div>
      </ScaleToFit>
    </div>
  );
}

export function InterviewWin() {
  const bub = 'max-w-[85%] rounded-2xl px-3.5 py-2.5 text-[13px] leading-5';
  return (
    <div className={WIN} data-win="" aria-hidden="true">
      <div className={`${WIN_BAR} justify-between`}><span>AI Interviewer · Technical round</span><span className="inline-flex items-center gap-1.5 text-err before:h-[7px] before:w-[7px] before:rounded-full before:bg-err before:content-['']">Live</span></div>
      <div className="flex flex-col gap-3 p-4">
        <div className={`${bub} self-start bg-alt text-ink`}>Walk me through how you’d find duplicate rows in a table.</div>
        <div className={`${bub} self-end bg-act text-white`}>I’d GROUP BY the columns that define a duplicate and keep groups with COUNT(*) &gt; 1.</div>
        <div className={`${bub} self-start bg-alt text-ink`}><span className="mb-1 flex items-center gap-1 text-[11px] font-medium text-act [&_svg]:h-3 [&_svg]:w-3"><Icon name="spark" />Follow-up</span>Good. And how would you delete them but keep one copy?</div>
        <div className="flex items-center gap-2 self-end text-[12px] text-muted"><span className="flex h-4 items-end gap-[3px]">{[8, 14, 6, 16, 10, 12, 5].map((h, i) => <i key={i} className="block w-[3px] rounded-full bg-lav" style={{ height: h }} />)}</span>Listening…</div>
      </div>
    </div>
  );
}

/** AI Interviewer report: scores by criterion (criteria still to confirm, per copy doc). Example numbers. */
export function FeedbackWin() {
  return (
    <div className={WIN} data-win="" aria-hidden="true">
      <div className={`${WIN_BAR} justify-between`}><span>AI Interviewer · Your report</span><span className={BADGE_N}>Example</span></div>
      <div className="p-4">
        <b className="text-[13px] text-ink">Technical round, software engineer</b>
        {([['Content', 74], ['Clarity', 81], ['Communication', 63]] as const).map(([k, v]) => <Bar key={k} label={<><span>{k}</span><span className="tabular-nums text-muted">{v}/100</span></>} w={v} />)}
        <p className="mt-4 rounded-[10px] bg-tint px-3 py-2.5 text-[13px] leading-5 text-ink"><b className="text-act">Rework first:</b> “Why should we hire you?” Lead with one project and its result.</p>
      </div>
    </div>
  );
}

/** SME mentor profile with bookable slots. Example person, labelled as such. */
export function MentorWin() {
  return (
    <div className={WIN} data-win="" aria-hidden="true">
      <div className={`${WIN_BAR} justify-between`}><span>SME Network · Mentor profile</span></div>
      <div className="p-4">
        <div className="flex items-center gap-3">
          {/* eslint-disable-next-line @next/next/no-img-element -- static export; shortcut: stock placeholder portrait (Pexels photo 7580821, Pexels licence), replace with a real, consented mentor photo before launch */}
          <img src="/images/people/mentor-example.jpg" alt="" width={44} height={44} loading="lazy" className="h-11 w-11 flex-none rounded-full object-cover" />
          <span className="min-w-0 flex-1"><b className="flex items-center gap-1 text-[14px] leading-5 text-ink [&_svg]:h-4 [&_svg]:w-4 [&_svg]:text-act">Ananya R.<Icon name="checkc" /></b><span className="block text-[12px] leading-4 text-muted">Senior software engineer · Google</span></span>
        </div>
        <div className="mt-3 flex flex-wrap gap-1.5">{['Backend', 'System design', 'Mock interviews'].map((t) => <span key={t} className="rounded-full bg-alt px-2.5 py-1 text-[12px] leading-4 text-body">{t}</span>)}</div>
        <p className="mt-3 text-[12px] font-medium text-muted">Next available, 30 min</p>
        <div className="mt-2 grid grid-cols-3 gap-2">{['Sat 10:00', 'Sat 16:30', 'Sun 11:00'].map((s, i) => <span key={s} className={`rounded-[10px] border py-2 text-center text-[12px] font-medium ${i === 1 ? 'border-act bg-tint text-act' : 'border-line text-ink'}`}>{s}</span>)}</div>
      </div>
    </div>
  );
}

export function VaultWin() {
  const files: [string, string][] = [['Unit 3, DBMS notes.pdf', 'Indexed'], ['OS lab manual.pdf', 'Indexed'], ['Aptitude drill, week 6.pptx', 'Processing']];
  return (
    <div className={WIN} data-win="" aria-hidden="true">
      <div className={WIN_BAR}><span>Curriculum vault</span></div>
      <div className="p-4">
        {files.map(([f, s]) => <div className="flex items-center gap-2.5 py-2.5 border-b border-line text-[13px] text-ink [&_svg]:w-4 [&_svg]:h-4 [&_svg]:text-act [&_svg]:flex-none" key={f}><Icon name="file" /><span className="flex-1 min-w-0 overflow-hidden text-ellipsis whitespace-nowrap">{f}</span><span className={s === 'Indexed' ? BADGE_V : BADGE_N}>{s}</span></div>)}
        <div className="mt-3.5 flex gap-2 items-center text-[13px] text-muted border border-line-2 rounded-[10px] py-2.5 px-3 [&_svg]:w-4 [&_svg]:h-4"><Icon name="chat" />Ask the AI tutor about Unit 3</div>
      </div>
    </div>
  );
}

/** Labelled wrapper for a product-UI visual (replaces striped placeholders). */
export const Shot = ({ alt, children, className = '' }: { alt: string; children: ReactNode; className?: string }) => (
  <div className={`relative rounded-[20px] bg-[linear-gradient(160deg,var(--tint),var(--alt))] border border-line p-[clamp(20px,4vw,40px)] flex items-center [&>*]:w-full ${className}`} role="img" aria-label={alt} data-reveal="">{children}</div>
);

export function Composite() {
  return (
    <div className="relative h-auto pb-[150px] m:pb-0" role="img" aria-label="Crack The Campus practice question with a sample CTC Score card">
      <div className="w-[84%] m:w-full"><PracticeWin /></div>
      <div className="absolute right-0 bottom-0 w-[46%] top-auto m:!relative m:!top-auto m:!w-[82%] m:!mt-[-28px] m:!mr-0 m:!mb-0 m:!ml-auto" aria-hidden="true"><ScoreCard /></div>
    </div>
  );
}

/** Card: optional mono kicker (e.g. "01") instead of a decorative icon; the link sits on the bottom edge so a row of cards lines up. */
export function Card({ kicker, title, children, href, link, className = '' }: { kicker?: string; icon?: string; title: string; children?: ReactNode; href?: string; link?: string; className?: string; iconClass?: string }) {
  return (
    <article className={`${card({ i: !!href })} flex flex-col ${className}`}>
      {kicker && <span className="mb-6 flex items-center gap-3 font-mono text-[13px] font-medium tracking-[.06em] text-act after:h-px after:w-8 after:bg-tint2 after:content-['']">{kicker}</span>}
      <h3 className={tw.h3s}>{title}</h3>
      {children && <p>{children}</p>}
      {href && link && <Link className={`${ARROW} ${tw.stretch} mt-auto pt-6`} href={href}>{link}<Icon name="arrow" /></Link>}
    </article>
  );
}

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
