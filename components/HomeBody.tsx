import Link from 'next/link';
import type { ReactNode } from 'react';
import { FaqSec } from './sections';
import { StickyCta } from './interactive';
import { Band, Btn, CHECK_LI, CHECKS, DashWin, Icon, InterviewWin, MentorWin, PracticeWin, PrepDeskWin, ScoreCard } from './ui';
import { BrandLogo } from './Logo';
import { CompanySwap, FeatureTabs, JourneyBar } from './home';
import { H2, Pill, TextLink } from './brand';
import { tw } from './tw';
import { Contract, Laptop, Notebook, Report } from './scenes';
import { COMPANIES, SIGNUP_URL, type Faq } from '@/content/site';
import { STATS } from '@/content/dummy';
import { ROUTES } from '@/content/routes';

// Home page under the hero (app/page.tsx) in the hero's style: soft violet light, white cards, one slanted serif phrase per heading.
const WHY: [string, 'yes' | 'part' | 'no', string, string][] = [
  ['Practice questions with explanations', 'yes', 'Yes', 'Yes, every answer explained'],
  ['Company-specific mock tests', 'part', 'Rarely', 'Seven companies, including playable game rounds'],
  ['Real test conditions', 'no', 'No timer or proctoring', 'Proctored mock tests: timer, camera checks, locked screen'],
  ['A placement readiness score', 'no', 'None', 'CTC Score from 0 to 10, week by week'],
  ['Contests and rankings', 'part', 'Rare', 'Monthly coding contests in test conditions'],
  ['Price', 'yes', 'Free', 'Free forever plan; Pro from ₹3,499 for 6 months'],
];
const CARD_H = 'font-head text-[22px] font-medium tracking-[-.02em] text-ink';
const CARD = 'rounded-[24px] bg-s1 shadow-[0_18px_40px_rgb(42_31_120/.12)]';
const CHIP = 'inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[14px] font-medium [&_svg]:h-4 [&_svg]:w-4';


/** One of the four steps: words and drawing side by side, the product in a white card below. */
function Step({ i, id, title, art, p, cta, link, children }: { i: number; id: string; title: ReactNode; art: ReactNode; p: ReactNode; cta?: [string, string]; link?: [string, string]; children?: ReactNode }) {
  const dark = i === 3;
  return (
    <section id={id} className={`scroll-mt-36 rounded-[32px] p-14 t:p-10 m:rounded-[24px] m:px-5 m:py-8 ${i ? 'mt-6' : 'mt-14 m:mt-9'} ${dark ? 'wash-dark text-white' : 'wash text-ink'}`}>
      <div className="grid grid-cols-2 items-center gap-14 nav:grid-cols-1 nav:gap-8">
        <div>
          <p className={`${CHIP} ${dark ? 'bg-white/15 text-white' : 'bg-white/70 text-act'}`}>Step {i + 1}</p>
          <h3 data-blur className="mt-5 text-balance font-head text-h1 font-medium tracking-[-.035em] text-inherit">{title}</h3>
          <div className="mt-5 max-w-[480px] text-[18px] leading-[30px] m:text-[16px] m:leading-[26px]">{p}</div>
          {(cta || link) && <div className="mt-7 flex flex-wrap items-center gap-3">{cta && <Pill href={cta[1]} kind={dark ? 'white' : 'act'}>{cta[0]}</Pill>}{link && <TextLink href={link[1]} className="border border-ink px-6 hover:bg-white/60">{link[0]}</TextLink>}</div>}
        </div>
        <div className="mx-auto w-full max-w-[460px]">{art}</div>
      </div>
      {children && <div className={`mt-12 p-9 text-body m:mt-8 m:p-4 ${CARD}`}>{children}</div>}
    </section>
  );
}

export default function HomeBody({ faqs }: { faqs: Faq[] }) {
  return (
    <>
      {/* ---------- trust: an entry ticket in three stubs ---------- */}
      <section className="trust pb-20 pt-12 m:pb-12">
        <div className={tw.wrap}>
          <p className="text-center text-[15px] font-medium text-ink">Trusted by engineering students and college placement cells</p>
          <dl className="dk-ticket mt-8 grid grid-cols-3 m:grid-cols-1">
            {([[STATS.students, 'students practicing for placements'], [STATS.drives, 'proctored mock tests taken'], [STATS.contest, 'contest participants']]).map(([b, s], i) => (
              <div key={s} className={`relative px-10 py-10 t:px-7 m:px-6 m:py-7 ${i ? 'before:absolute before:bottom-5 before:left-0 before:top-5 before:[border-width:0_0_0_2px] before:border-dashed before:border-line-2 before:content-[\'\'] m:before:inset-x-5 m:before:bottom-auto m:before:top-0 m:before:[border-width:2px_0_0]' : ''}`}>
                <div className="flex flex-col-reverse"><dt className="mt-3 text-[15px] leading-5 text-muted">{s}</dt><dd className="m-0 font-head text-[clamp(38px,4.4vw,58px)] font-medium leading-none tracking-[-.05em] text-ink">{b}</dd></div>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ---------- companies ---------- */}
      <section className="pb-sec" id="top-companies">
        <div className={tw.wrap}>
          <div className="grid grid-cols-[5fr_6fr] items-center gap-14 wash-dark rounded-[32px] p-14 text-white t:p-10 nav:grid-cols-1 nav:gap-9 m:rounded-[24px] m:p-6">
            <div>
              <h2 data-blur className={`text-balance ${H2} !text-white`}>Mock tests for every company</h2>
              <p className="mt-5 text-white/85">Each recruiter has its own rounds, timings and question styles. Pick a company<span className="m:hidden">, practice its exact pattern</span> and finish <span className="m:hidden">every path </span>with a timed <span className="m:hidden">placement </span>mock test.</p>
              <p className="mt-5 text-[15px] text-white/85">Don’t see your company? <Link href={ROUTES.contact} className="!text-white !underline underline-offset-4">Request it</Link></p>
            </div>
            <div className="[&>div]:!grid-cols-2 [&>div]:gap-4 [&>div]:!border-0 [&>div]:!bg-transparent [&_a]:!h-[128px] [&_a]:rounded-[16px] [&_a]:!border-0 [&_a]:bg-s1 [&_a]:shadow-[0_10px_20px_rgb(10_5_50/.28)] m:[&>div]:gap-3 m:[&_a]:!h-[92px]"><CompanySwap items={COMPANIES} /></div>
          </div>
        </div>
      </section>

      {/* ---------- why ---------- */}
      <section className="wash py-sec">
        <div className={tw.wrap}>
          <div className="mx-auto max-w-[700px] text-center">
            <h2 data-blur className={H2}>Why students choose us</h2>
            <p className="mt-5 text-balance text-body">Free sites give you questions. A placement preparation platform helps you clear the test itself.</p>
          </div>
          <div className="mx-auto mt-12 grid max-w-[1080px] grid-cols-[5fr_7fr] items-stretch gap-6 m:mt-9 m:grid-cols-1" data-reveal="">
            <div className="rounded-[24px] bg-white/55 p-9 m:order-2 m:p-5">
              <p className="flex min-h-10 items-center font-head text-[22px] font-medium text-muted">Free practice sites</p>
              <ul className="mt-6 list-none">{WHY.map(([what, v, free]) => (
                <li key={what} className="flex min-h-[72px] items-center gap-4 border-t border-line-2 py-3">
                  <span className={`flex h-8 w-8 flex-none items-center justify-center rounded-full border-[1.5px] [&_svg]:h-4 [&_svg]:w-4 ${v === 'no' ? 'border-act text-act' : 'border-line-2 text-muted'}`}><Icon name={v === 'yes' ? 'check' : v === 'part' ? 'minus' : 'x'} /></span>
                  <span><span className="block text-[16px] text-body">{what}</span><span className="text-[14px] text-muted">{free}</span></span>
                </li>))}</ul>
            </div>
            <div className={`overflow-hidden ${CARD}`}>
              {/* violet head over a white body, like the hero's ID cards */}
              <div className="flex flex-wrap items-center justify-between gap-3 bg-act px-9 py-6 m:px-5 m:py-4"><BrandLogo variant="light" className="!h-9" /><span className="rounded-full bg-white/15 px-3 py-1 text-[13px] font-medium text-white">Built for placement tests</span></div>
              <div className="px-9 pb-9 pt-3 m:px-5 m:pb-6">
                <ul className="list-none">{WHY.map(([what, , , ctc], i) => (
                  <li key={what} className={`flex min-h-[72px] items-center gap-4 py-3 ${i ? 'border-t border-line' : ''}`}>
                    <span className="flex h-8 w-8 flex-none items-center justify-center rounded-full bg-act text-white [&_svg]:h-4 [&_svg]:w-4"><Icon name="check" /></span>
                    <span><span className="block text-[17px] font-medium text-ink">{what}</span><span className="text-[14px] text-body">{ctc}</span></span>
                  </li>))}</ul>
                <Pill href={SIGNUP_URL} className="mt-5">Start practicing free</Pill>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- four steps ---------- */}
      <div id="how-it-works" className="relative scroll-mt-20 pb-sec">
        <JourneyBar items={[['Learn and practice', 'practice'], ['Prove it under test conditions', 'prove'], ['Get your CTC Score', 'ctc-score'], ['Get placed', 'get-placed']]} />
        <div className={tw.wrap}>
          <div className="mx-auto max-w-[700px] pt-[86px] text-center m:pt-14">
            <h2 data-blur className={`text-balance ${H2}`}>Campus placement prep in four steps</h2>
            <p className="mt-5 text-body">Learn, take proctored mock tests<span className="m:hidden"> under real conditions</span>, get one clear<span className="m:hidden"> placement</span> readiness score, then walk into your campus drive ready.</p>
          </div>
          <Step i={0} id="practice" art={<Notebook />} title="Practice like it’s the real test" link={['See company prep', ROUTES.prep]}
            p="Courses, aptitude and coding drills, and company-specific mock tests that follow each recruiter’s real pattern. Works in any browser.">
            <FeatureTabs tabs={[
              { title: 'Company patterns', body: 'Infosys, Wipro, Capgemini, HCL, LTIMindtree, Oracle and Microsoft, each with a free 10-question sample on its page and full mock tests in the app.', visual: <PrepDeskWin /> },
              { title: 'Aptitude, topic by topic', body: 'Aptitude test practice for placements: quant, logical reasoning and verbal ability, with timed quizzes.', visual: <PracticeWin label="Web app, aptitude" tags={['Reasoning']} q="If APPLE is written as ELPPA, how is MANGO written?" opts={['OGNAM', 'ONGAM', 'OGMAN']} sel={0} /> },
              { title: 'Coding in five languages', body: 'Coding practice for placements in Python, Java, C, C++ and JavaScript.', visual: <PracticeWin shot="coding" label="Web app, Python course" tags={['Python', 'Loops']} q="What does range(2, 10, 3) produce?" opts={['2, 5, 8', '2, 4, 6, 8', '3, 6, 9']} sel={0} /> },
            ]} />
          </Step>
          <Step i={1} id="prove" art={<Laptop />} title="Sit the test before the test" cta={['Get the desktop app', ROUTES.download]}
            p="Timed, AI-proctored mock tests in the free desktop app, so the real test feels familiar. Every mock ends with a section-by-section report on accuracy and time.">
            <FeatureTabs tabs={[
              { title: 'Proctored mock tests', body: 'Full timed placement mocks with AI monitoring in a secure window.', visual: <PracticeWin shot="question" /> },
              { title: 'Results you can act on', body: 'See accuracy and timing by section after every mock.', visual: <DashWin shot="results" title="Your last mock, by section" label="Mock test report" unit="accuracy" rows={[['Quant', 72], ['Reasoning', 81], ['Verbal', 64], ['Pseudocode', 58], ['Coding', 70]]} /> },
            ]} />
          </Step>
          <Step i={2} id="ctc-score" art={<Report />} title="Know when you’re ready" cta={['Get my CTC Score', SIGNUP_URL]} link={['How the score is calculated', ROUTES.ctcScore]}
            p="Your CTC Score is a placement readiness score from 0 to 10. It combines three things:">
            <div className="grid grid-cols-2 items-center gap-12 m:grid-cols-1 m:gap-8 m:p-2">
              <div>
                <ul className={CHECKS}>{[['Skills', 'the courses and company prep you’ve completed'], ['Practice', 'your mock tests and drills, and how consistently you do them'], ['Proctored performance', 'verified results from the desktop app']].map(([b, t]) => (
                  <li className={CHECK_LI} key={b}><Icon name="checkc" /><span><b className="font-medium text-ink">{b}:</b> {t}</span></li>))}</ul>
                <p className="mt-6 text-body">A score of 7.0 or above means you’re ready for most mass-recruiter tests. Watch it rise week by week as you practice.</p>
                <p className="mt-3 text-[15px] text-muted">It’s a readiness score, not your salary “CTC”, and only you can see it unless you share your profile.</p>
              </div>
              <ScoreCard big />
            </div>
          </Step>
          <Step i={3} id="get-placed" art={<Contract />} title="Get placed" cta={['Start preparing free', SIGNUP_URL]}
            p="Walk into your campus drive having already sat the test, under the same timer and the same pressure. Your CTC Score tells you when you’re ready for the aptitude round and the interview that follows." />
        </div>
      </div>

      {/* ---------- interviews ---------- */}
      <section className="pb-sec">
        <div className={tw.wrap}>
          <div className="grid grid-cols-[5fr_6fr] items-center gap-16 nav:grid-cols-1 nav:gap-10">
            <div>
              <p className={`${CHIP} bg-tint text-act`}><Icon name="spark" />AI Interviewer</p>
              <h2 data-blur className={`mt-5 text-balance ${H2}`}>Practice interviews with AI</h2>
              <p className="mt-5 text-body"><span className="m:hidden">The aptitude test is only half the drive. </span>The AI Interviewer runs a mock interview for your role<span className="m:hidden">, asks follow-ups</span> and tells you what to improve. <Link href={ROUTES.aiInterviewer} className="whitespace-nowrap font-bold !text-act !no-underline">See how it works →</Link></p>
            </div>
            <div className="wash rounded-[32px] p-12 m:rounded-[24px] m:p-4" data-reveal=""><InterviewWin /></div>
          </div>
          <div className="mt-6 grid grid-cols-3 gap-6 t:gap-4 m:grid-cols-1" data-reveal="kids">
            {([['Technical interview', 'Role-based technical interview questions for software engineering and other fresher roles, with follow-ups like a real panel.'], ['HR interview', 'Common HR questions like “Tell me about yourself”, practiced until your answers sound natural.'], ['Structured feedback', 'A report on content, clarity and communication, showing which answers to rework first.']]).map(([h, p]) => (
              <div key={h} className="rounded-[24px] border border-line bg-s1 p-8 m:p-6"><h3 className={CARD_H}>{h}</h3><p className="mt-3 text-[16px] leading-[26px] text-body">{p}</p></div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- mentors ---------- */}
      <section className="pb-sec">
        <div className={tw.wrap}>
          <div className="wash rounded-[32px] p-14 t:p-10 m:rounded-[24px] m:px-5 m:py-8">
            <div className="grid grid-cols-2 items-center gap-14 nav:grid-cols-1 nav:gap-8">
              <div>
                <p className={`${CHIP} bg-white/70 text-act`}><Icon name="users" />SME Network</p>
                <h2 data-blur className={`mt-5 text-balance ${H2}`}>Mentoring from people on the job</h2>
                <p className="mt-5 text-ink">Verified industry experts mentor freshers, set real projects and explain how hiring works in their field.</p>
                <TextLink href={ROUTES.mentorship} className="mt-7 border border-ink px-6 hover:bg-white/60">Find a mentor</TextLink>
              </div>
              <div data-reveal=""><MentorWin /></div>
            </div>
            <div className="mt-12 grid grid-cols-[1fr_1fr_1.25fr] gap-6 t:gap-4 nav:grid-cols-1 m:mt-8">
              {([['1:1 mentoring', 'Book a session with a verified expert for interview preparation, career choices or a resume review.'], ['Industry projects', 'Build projects designed by working professionals, so your fresher resume shows real work, not just marks.']]).map(([h, p]) => (
                <div key={h} className="rounded-[24px] bg-s1 p-8 m:p-6"><h3 className={CARD_H}>{h}</h3><p className="mt-3 text-[16px] leading-[26px] text-body">{p}</p></div>
              ))}
              <div className="rounded-[24px] bg-act p-8 text-white m:p-6"><h3 className={`${CARD_H} !text-white`}>Are you an industry professional?</h3><p className="mt-3 text-[16px] leading-[26px]">Turn your expertise into someone else’s career breakthrough.</p><Pill href={ROUTES.mentorship} kind="white" className="mt-5">Become a mentor</Pill></div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- colleges ---------- */}
      <section className="pb-sec">
        <div className={tw.wrap}>
          <div className="wash-dark grid grid-cols-[5fr_6fr] items-center gap-14 rounded-[32px] p-14 text-white t:gap-10 t:p-10 nav:grid-cols-1 m:rounded-[24px] m:px-5 m:py-8">
            <div>
              <p className={`${CHIP} bg-white/15 text-white`}><Icon name="building" />For placement officers and HODs</p>
              <h2 data-blur className={`mt-6 ${H2} !text-white`}>Training for colleges</h2>
              <p className="mt-5 text-[18px] leading-[30px] text-white/85 m:text-[16px] m:leading-[26px]">One <span className="m:hidden">online </span>proctored exam platform for colleges: run<span className="m:hidden"> internal</span> exams, track readiness<span className="m:hidden"> by batch</span> and see who needs help<span className="m:hidden"> weeks before a recruiter arrives</span>.</p>
              <ul className={`${CHECKS} mt-7 text-white [&_svg]:!text-[color:var(--pop)]`}>{['AI-proctored internal exams, run on your schedule', 'Placement readiness reports by batch, department and student', 'Curriculum-linked practice from your own syllabus', 'Contest and mock test results across your whole campus'].map((t) => <li className={CHECK_LI} key={t}><Icon name="checkc" /><span>{t}</span></li>)}</ul>
              <Pill href={ROUTES.demo} kind="white" className="mt-9">Book a 20-minute demo</Pill>
            </div>
            <div data-reveal=""><DashWin /></div>
          </div>
        </div>
      </section>

      <FaqSec h="Questions students ask" items={faqs} />
      <Band h="Start preparing today" p="Create a free account and take your first company mock test in a minute."
        cta={<Btn href={SIGNUP_URL}>Start practicing free</Btn>} cta2={<Link href={ROUTES.contact}>Talk to us</Link>} />
      <StickyCta cta="Start practicing free" href={SIGNUP_URL} />
    </>
  );
}
