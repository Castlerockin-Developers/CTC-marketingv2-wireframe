import Link from 'next/link';
import { StickyCta } from '@/components/interactive';
import { FaqSec } from '@/components/sections';
import { Steps } from '@/components/blocks';
import { Band, Btn, Card, CHECK_LI, CHECKS, DashWin, Head, Icon, PracticeWin, ProctorWin, Sec, Shot, VaultWin } from '@/components/ui';
import { split, tw } from '@/components/tw';
import { Pill, TextLink } from '@/components/brand';
import { HIRING_DRAFT } from '@/content/dummy';
import { ROUTES } from '@/content/routes';

// Home page hero and the Institutions / Companies panels; app/page.tsx switches them by URL hash (#students, #institutions, #companies).
// Companies = placeholder copy (HIRING_DRAFT in content/dummy.ts) until a recruiter product page exists.

const AUD = [['students', 'Students'], ['institutions', 'Institutions'], ['companies', 'Companies']] as const;
type Aud = (typeof AUD)[number][0];

const HERO_COPY: Record<Aud, [h1: string, lead: string]> = {
  students: ['Campus placements for the AI era', 'Freshers now build with AI, but HackerRank puzzles and IndiaBix question banks still test them like it’s 2015.'],
  institutions: ['Placement training for the AI era', 'Your students already build with AI, but CRT still drills old question banks and counts attendance. Track a proctored CTC Score instead.'],
  companies: ['Campus hiring for the AI era', 'AI writes the code now, but HackerRank and LeetCode still grade freshers on reversing a linked list.'],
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

/** Gemini-style AI gradient: a glowing horizon of blue, violet and rose rising from the bottom, drifting slowly. Pure CSS; still for reduced motion. */
function AiGradient() {
  const blob = 'absolute rounded-full blur-[90px] will-change-transform motion-safe:animate-drift m:blur-[60px]';
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden rounded-[32px] bg-[linear-gradient(180deg,#FFFFFF_0%,#F7F5FF_55%,#EEF2FF_100%)] m:rounded-[20px]">
      <div className={`${blob} -bottom-[30%] left-[-10%] h-[70%] w-[55%] bg-[#4C8DFF] opacity-55 [animation-duration:18s]`} />
      <div className={`${blob} -bottom-[35%] left-[25%] h-[75%] w-[50%] bg-[#7B5CFF] opacity-60 [animation-delay:-6s] [animation-duration:22s]`} />
      <div className={`${blob} -bottom-[30%] right-[-10%] h-[70%] w-[50%] bg-[#FF7EB6] opacity-45 [animation-delay:-11s] [animation-duration:20s]`} />
      <div className={`${blob} bottom-[10%] left-[40%] h-[30%] w-[25%] bg-[#9FD3FF] opacity-50 [animation-delay:-3s] [animation-duration:16s]`} />
      {/* fine grain keeps the gradient from banding */}
      <svg className="absolute inset-0 h-full w-full opacity-[.12] mix-blend-overlay">
        <filter id="hero-grain"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" stitchTiles="stitch" /></filter>
        <rect width="100%" height="100%" filter="url(#hero-grain)" />
      </svg>
    </div>
  );
}

/** Hero shared by every audience: tabs, heading, description and actions, centred over the AI gradient. */
export function Hero({ aud, cta, link }: { aud: Aud; cta: [string, string]; link: [string, string] }) {
  const [h1, lead] = HERO_COPY[aud];
  return (
    <section className="px-4 pt-2 m:px-2" data-hide-sticky>
      <div className="relative isolate flex min-h-[min(82vh,780px)] flex-col items-center justify-center px-6 py-24 text-center m:min-h-[600px] m:px-3 m:py-16">
        <AiGradient />
        <Tabs aud={aud} />
        <h1 data-blur className="mt-10 max-w-[980px] text-balance font-head text-[clamp(40px,6.4vw,92px)] font-bold leading-[.98] tracking-[-.045em] text-ink m:mt-8">{h1}</h1>
        <p className="mt-7 max-w-[620px] text-balance text-[20px] leading-[1.5] text-body m:mt-5 m:text-[16px]">{lead}</p>
        <div className="mt-10 flex items-center justify-center gap-7 m:mt-8 m:w-full m:flex-col m:gap-3">
          <Pill href={cta[1]}>{cta[0]}</Pill>
          <TextLink href={link[1]}>{link[0]}</TextLink>
        </div>
      </div>
    </section>
  );
}

/** Institutions: sections reused from /colleges (copy kept in step by hand). */
export function Institutions() {
  return (
    <>
      <Hero aud="institutions"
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
export function Companies() {
  return (
    <>
      <Hero aud="companies"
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
