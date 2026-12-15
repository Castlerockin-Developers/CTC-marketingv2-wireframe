import Link from 'next/link';
import type { ReactNode } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import SampleQuiz from '@/components/SampleQuiz';
import { StickyCta } from '@/components/interactive';
import { FaqSec, Main } from '@/components/sections';
import { Bar, CHECK_LI, CHECKS, DashWin, Icon, InterviewWin, MentorWin, PracticeWin, PrepDeskWin, ScoreCard } from '@/components/ui';
import { BrandLogo } from '@/components/Logo';
import { CompanySwap, FeatureTabs, JourneyBar } from '@/components/home';
import { tw } from '@/components/tw';
import { Art, GLOW, H2, Pill, TextLink } from '@/components/brand';
import { SIGNUP_URL, COMPANIES, NOT_AFFILIATED } from '@/content/site';
import { getFaqs } from '@/lib/cms';
import { INFOSYS, STATS } from '@/content/dummy';
import { ROUTES } from '@/content/routes';

// Copy follows "CTC Homepage Copy — SEO Version (Same Layout)", H1 replaced by owner (prep + jobs, no company names); one filled button per screen, the rest are text links.
export const metadata = {
  title: { absolute: 'Campus Placement Preparation Platform | Crack The Campus' },
  description: 'Campus placement preparation online: company-specific mock tests, aptitude and coding practice, proctored mocks, AI interviews and a CTC readiness score.',
  openGraph: { title: 'Campus placement preparation, built like the real test', siteName: 'Crack The Campus', type: 'website', locale: 'en_IN' },
  alternates: { canonical: ROUTES.home },
};

// banner height follows screen height so small laptops keep room for the content below; focal point sits high so heads stay in frame when it is short
function ChapterHead({ n, title, art }: { n: string; title: string; art: string }) {
  return (
    <Art src={art} pos="50% 25%" className="flex min-h-[clamp(320px,45vh,460px)] flex-col justify-end p-12 t:p-10 m:min-h-[360px] m:p-6">
      <p className="text-[15px] font-medium text-white [text-shadow:0_1px_10px_rgba(0,10,40,.6)]">Step {n}</p>
      <h3 data-blur className="mt-2 max-w-[760px] text-balance font-head text-h1 font-bold tracking-[-.02em] text-white [text-shadow:0_2px_24px_rgba(0,10,40,.25)]">{title}</h3>
    </Art>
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

export default async function Home() {
  const faqs = await getFaqs();
  return (
    <>
      <Header />
      <Main>
        {/* 1 ---------- hero: painted campus, one filled button ---------- */}
        <section className="px-4 pt-2 m:px-2" data-hide-sticky>
          <Art src="/images/art/hero.webp" pos="50% 70%" eager className="flex min-h-[min(88vh,860px)] items-start justify-center m:min-h-[680px]"
            shade="bg-[linear-gradient(180deg,rgba(10,24,70,.5)_0%,rgba(10,24,70,.34)_55%,rgba(10,24,70,0)_85%)]">
            <div className="max-w-[1120px] px-6 pt-[104px] text-center text-white m:pt-14">
              {/* sized to break into two lines from tablet up; phones wrap more */}
              <h1 data-blur className="mt-5 text-balance font-head text-[clamp(34px,5vw,56px)] leading-[1.1] font-bold tracking-[-.02em] text-white [text-shadow:0_2px_30px_rgba(0,20,80,.25)]"><span className="block">Prepare for placements.</span> <span className="block">Get hired with confidence.</span></h1>
              <p className="mx-auto mt-6 max-w-[780px] text-balance text-lead text-white/90 [text-shadow:0_1px_16px_rgba(0,20,80,.35)]">Company-wise practice, proctored mock tests and AI interviews, plus a CTC Score that tells you when you’re ready and placement support that helps you get placed.</p>
              <div className="mt-9 flex items-center justify-center gap-6 m:flex-col m:gap-3">
                <Pill href={SIGNUP_URL} kind="white">Start practising free</Pill>
                <TextLink href="#how-it-works" dark className="rounded-full bg-[rgba(10,24,70,.32)] px-4 backdrop-blur-md">See how it works</TextLink>
              </div>
              <p className="mt-5 text-[14px] text-white/85 [text-shadow:0_1px_12px_rgba(0,20,80,.45)]">Free forever plan · No credit card · Works in your browser</p>
            </div>
          </Art>
        </section>

        {/* 2 ---------- trust bar (placeholder numbers: content/dummy.ts) ---------- */}
        <section className="py-14 m:py-12">
          <div className={tw.wrap}>
            <p className="text-center text-[14px] font-medium text-muted">Trusted by engineering students and college placement cells</p>
            <dl className="mt-8 grid grid-cols-3 gap-y-8 divide-x divide-line m:grid-cols-1 m:divide-x-0">
              {([[STATS.students, 'students practising for placements'], [STATS.drives, 'proctored mock tests taken'], [STATS.contest, 'contest participants']]).map(([b, s]) => (
                <div key={s} className="flex flex-col-reverse text-center"><dt className="mt-1 text-[15px] text-muted">{s}</dt><dd className="m-0 font-head text-[40px] font-bold leading-none tracking-[-.02em] text-ink m:text-[32px]">{b}</dd></div>
              ))}
            </dl>
          </div>
        </section>

        {/* 3 ---------- companies: rolling logo grid ---------- */}
        <section className="pb-[86px] pt-2 m:pb-14" id="companies">
          <div className={tw.wrap}>
            <h2 data-blur className={`mx-auto max-w-[720px] text-center ${H2}`}>Mock tests for every company</h2>
            <p className="mx-auto mt-4 max-w-[600px] text-center text-body">Each recruiter has its own rounds, timings and question styles. Pick a company, practise its exact pattern and finish every path with a timed placement mock test.</p>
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
                  <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2"><Pill href={SIGNUP_URL}>Start practising free</Pill><span className="text-[14px] text-muted">Free forever plan · No credit card</span></div>
                </div>
              </div>
            </div>
          </div>
        </section>


        {/* 5 ---------- try before sign-up ---------- */}
        <section className="bg-alt py-sec">
          <div className={`${tw.wrap} grid grid-cols-[5fr_6fr] items-center gap-16 m:grid-cols-1 m:gap-10`}>
            <div>
              <h2 data-blur className={H2}>Try a free Infosys mock</h2>
              <p className="mt-5 max-w-[480px] text-body">Every company page has a free placement mock test, so you can look around before you sign up. This one follows the Infosys exam pattern: 10 questions in {INFOSYS.minutes} minutes, covering quant, reasoning and verbal ability. You’ll see every answer explained, and how your timing compares with the time allowed.</p>
              <p className="mt-4 max-w-[480px] text-[15px] text-muted">After the test: create a free account to save your result, then move on to full Infosys mock tests and practice sets. Your sample score becomes the first point on your progress chart.</p>
            </div>
            <div data-reveal=""><SampleQuiz company="Infosys" minutes={INFOSYS.minutes} /></div>
          </div>
        </section>

        {/* 6 ---------- how it works: four painted chapters, a sticky journey bar ---------- */}
        <div id="how-it-works" className="relative scroll-mt-20 pb-sec">
          <JourneyBar items={[['Learn and practise', 'practise'], ['Prove it under test conditions', 'prove'], ['Get your CTC Score', 'ctc-score'], ['Get placed', 'get-placed']]} />
          <div className={tw.wrap}>
            <div className="mx-auto max-w-[700px] pt-[86px] text-center">
              <h2 data-blur className={H2}>Campus placement prep in four steps</h2>
              <p className="mt-5 text-body">Learn, take proctored mock tests under real conditions, get one clear placement readiness score, then walk into your campus drive ready.</p>
            </div>
            <section id="practise" className="scroll-mt-36 pt-14">
              <ChapterHead n="01" art="/images/art/practise.webp" title="Practise like it’s the real test" />
              <Feature p="Take courses, drill aptitude and coding topics, and work through company prep at your own pace, on any device with a browser. Company-specific mock tests follow what recruiters actually use, including Capgemini’s game-based aptitude rounds, which you can play rather than just read about." link={['See company prep', ROUTES.prep]}>
                <FeatureTabs tabs={[
                  { title: 'Company patterns', body: 'Infosys, Wipro, Capgemini, HCL, LTIMindtree, Oracle and Microsoft, each with a free sample and full mock tests.', visual: <PrepDeskWin /> },
                  { title: 'Aptitude, topic by topic', body: 'Aptitude test practice for placements: quant, logical reasoning and verbal ability, with timed quizzes.', visual: <PracticeWin label="Web app, aptitude" tags={['Reasoning']} q="If APPLE is written as ELPPA, how is MANGO written?" opts={['OGNAM', 'ONGAM', 'OGMAN']} sel={0} /> },
                  { title: 'Coding in five languages', body: 'Coding practice for placements in Python, Java, C, C++ and JavaScript.', visual: <PracticeWin shot="coding" label="Web app, Python course" tags={['Python', 'Loops']} q="What does range(2, 10, 3) produce?" opts={['2, 5, 8', '2, 4, 6, 8', '3, 6, 9']} sel={0} /> },
                ]} />
              </Feature>
            </section>

            <section id="prove" className="scroll-mt-36 pt-sec">
              <ChapterHead n="02" art="/images/art/proctored.webp" title="Sit the test before the test" />
              <Feature p="Take timed, AI-proctored mock tests in the free desktop app for Windows, macOS or Linux. The timer, camera checks and locked screen make the real placement test feel familiar, not frightening. After every mock you get a report with your accuracy and time for each section, including quant, reasoning, verbal, pseudocode and coding, so you know exactly what to practise next." cta={['Get the desktop app', ROUTES.download]}>
                <FeatureTabs tabs={[
                  { title: 'Proctored mock tests', body: 'Full timed placement mocks with AI monitoring in a secure window.', visual: <PracticeWin shot="question" /> },
                  { title: 'Results you can act on', body: 'See accuracy and timing by section after every mock.', visual: <DashWin shot="results" title="Your last mock, by section" label="Mock test report" unit="accuracy" rows={[['Quant', 72], ['Reasoning', 81], ['Verbal', 64], ['Pseudocode', 58], ['Coding', 70]]} /> },
                ]} />
              </Feature>
            </section>

            <section id="ctc-score" className="scroll-mt-36 pt-sec">
              <ChapterHead n="03" art="/images/art/ready.webp" title="Know when you’re ready" />
              <div className="mt-10 grid grid-cols-[6fr_5fr] items-center gap-14 m:grid-cols-1 m:gap-10">
                <div>
                  <p className="text-[18px] leading-[30px] text-body">Your CTC Score is a placement readiness score from 0 to 10. It combines three things:</p>
                  <ul className={`${CHECKS} mt-6`}>
                    {[['Skills', 'the courses and company prep you’ve completed'], ['Practice', 'your mock tests and drills, and how consistently you do them'], ['Proctored performance', 'verified results from the desktop app']].map(([b, t]) => (
                      <li className={CHECK_LI} key={b}><Icon name="checkc" /><span><b className="font-medium text-ink">{b}:</b> {t}</span></li>
                    ))}
                  </ul>
                  <p className="mt-6 max-w-[560px] text-body">A score of 7.0 or above means you’re ready for most mass-recruiter tests. Watch it rise week by week as you practise.</p>
                  <p className="mt-3 text-[15px] text-muted">It’s a readiness score, not your salary “CTC”, and only you can see it unless you share your profile.</p>
                  <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3"><Pill href={SIGNUP_URL}>Get my CTC Score</Pill><TextLink href={ROUTES.ctcScore}>How the score is calculated</TextLink></div>
                </div>
                <div className={`p-4 m:p-3 ${GLOW}`} data-reveal=""><div className="drop-shadow-[0_16px_32px_rgba(29,29,31,.12)]"><ScoreCard big /></div></div>
              </div>
            </section>

            <section id="get-placed" className="scroll-mt-36 pt-sec">
              <ChapterHead n="04" art="/images/art/stories.webp" title="Get placed" />
              <div className="mt-10 max-w-[760px] text-[18px] leading-[30px] text-body">Walk into your campus drive having already sat the test, under the same timer and the same pressure. Your CTC Score tells you when you’re ready for the aptitude round and the interview that follows.</div>
              <div className="mt-6"><Pill href={SIGNUP_URL}>Start preparing free</Pill></div>
            </section>
          </div>
        </div>

        {/* 6b ---------- AI interviews (copy doc §6): bento of product snippets ---------- */}
        <section className="py-sec">
          <div className={tw.wrap}>
            {/* pill on its own row, then heading and copy top-aligned so both columns start on one line */}
            <p className={SOON}><Icon name="spark" />AI Interviewer</p>
            <div className="mt-5 grid grid-cols-[6fr_5fr] items-start gap-12 m:grid-cols-1 m:gap-5">
              <h2 data-blur className={`text-balance ${H2}`}>Practise interviews with AI</h2>
              <div>
                <p className="text-body">Clearing the aptitude test is only half the campus drive. The AI Interviewer runs a realistic mock interview for the role you’re applying for, asks follow-up questions based on your answers, and gives you a structured report on what to improve before the real panel.</p>
                {/* copy doc: "[confirm free access]" before launch */}
                <Pill href={SIGNUP_URL} className="mt-6">Try a free AI mock interview</Pill>
              </div>
            </div>
            <div className="mt-10 grid grid-cols-[7fr_5fr] gap-6 m:grid-cols-1" data-reveal="">
              <div className={`row-span-2 flex flex-col overflow-hidden p-10 m:row-span-1 m:p-6 ${GLOW}`}>
                <h3 className={BENTO_H}>Technical interview</h3>
                <p className="mt-2 max-w-[440px] text-body">Role-based technical interview questions for software engineering and other fresher roles, with follow-ups like a real panel.</p>
                <div className="mt-auto pt-10 drop-shadow-[0_24px_48px_rgba(29,29,31,.14)]"><InterviewWin /></div>
              </div>
              <div className="flex flex-col rounded-[24px] bg-alt p-8 m:p-6">
                <h3 className={BENTO_H}>HR interview</h3>
                <p className="mt-2 text-body">Common HR interview questions such as “Tell me about yourself” and “Why should we hire you?”, practised until your answers sound natural.</p>
                <div className="mt-auto pt-5" aria-hidden="true"><div className="flex items-center gap-3 rounded-2xl border border-line bg-s1 px-4 py-3 text-[13px] text-ink">
                  <span className="h-2 w-2 flex-none rounded-full bg-err" /><span className="min-w-0 flex-1 truncate">Answering: “Tell me about yourself”</span>
                  <span className="flex h-4 items-end gap-[3px]">{[6, 12, 8, 14, 5].map((h, i) => <i key={i} className="block w-[3px] rounded-full bg-lav" style={{ height: h }} />)}</span><span className="font-mono tabular-nums text-muted">00:48</span>
                </div></div>
              </div>
              <div className="rounded-[24px] bg-alt p-8 m:p-6">
                <div className="flex items-start justify-between gap-3"><h3 className={BENTO_H}>Structured feedback</h3><span className={`${tw.badge} ${tw.bN}`}>Example</span></div>
                {/* copy doc: evaluation criteria still "[confirm]" */}
                <p className="mt-2 text-body">A report on content, clarity and communication, showing which answers to rework first.</p>
                <div className="mt-3" aria-hidden="true">{([['Content', 74], ['Clarity', 81], ['Communication', 63]] as const).map(([k, v]) => <Bar key={k} label={<><span>{k}</span><span className="tabular-nums text-muted">{v}/100</span></>} w={v} />)}</div>
              </div>
            </div>
            <div className="mt-8 flex flex-wrap items-center justify-between gap-x-8 gap-y-2">
              <p className="text-[14px] text-muted">AI feedback helps you prepare. It doesn’t replace a human interviewer or guarantee a selection.</p>
              <TextLink href={ROUTES.aiInterviewer}>See how AI mock interviews work</TextLink>
            </div>
          </div>
        </section>

        {/* 6c ---------- Learn from industry experts (copy doc §10): compact bento plus an expert strip ---------- */}
        <section className="bg-alt py-sec">
          <div className={tw.wrap}>
            <p className={`${SOON} !bg-s1`}><Icon name="users" />SME Network</p>
            <div className="mt-5 grid grid-cols-[6fr_5fr] items-start gap-12 m:grid-cols-1 m:gap-5">
              <h2 data-blur className={`text-balance ${H2}`}>Mentoring from people on the job</h2>
              <div>
                <p className="text-body">Practice gets you through the test. Industry experts help you understand the job behind it. Our network of subject matter experts mentors freshers, designs real projects and shares how hiring actually works in their field.</p>
                <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3"><Pill href={ROUTES.mentorship}>Find a mentor</Pill><span className="flex items-center gap-1.5 text-[14px] text-muted [&_svg]:h-4 [&_svg]:w-4 [&_svg]:text-act"><Icon name="shield" />Every expert is reviewed and verified before their profile goes live.</span></div>
              </div>
            </div>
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
                <p className="mt-5 text-[18px] leading-[30px] text-white/75">Run proctored internal exams, track placement readiness by batch and department, and link practice to your own syllabus, all in one online proctored exam platform for colleges. Know which students need help weeks before a recruiter arrives. With each student’s consent, your placement cell sees the same CTC Score they do, so everyone works from the same evidence.</p>
                <ul className={`${CHECKS} mt-7 text-white/90 [&_svg]:!text-lav`}>
                  {['AI-proctored internal exams, run on your schedule', 'Placement readiness reports by batch, department and student', 'Curriculum-linked practice from your own syllabus', 'Contest and mock test results across your whole campus'].map((t) => <li className={CHECK_LI} key={t}><Icon name="checkc" /><span>{t}</span></li>)}
                </ul>
                <div className="mt-10 flex flex-wrap items-center gap-6"><Pill href={ROUTES.demo}>Book a 20-minute demo</Pill><TextLink href={ROUTES.colleges} dark>See the admin suite</TextLink></div>
              </div>
              <div className="relative rounded-[24px] bg-white/[.06] p-8 ring-1 ring-white/10 m:p-4" data-reveal=""><div className="drop-shadow-[0_30px_60px_rgba(0,0,0,.45)]"><DashWin /></div></div>
            </div>
          </div>
        </section>

        <FaqSec h="Questions students ask" items={faqs.home} />

        {/* 12 ---------- closing: painted dusk, one clear action ---------- */}
        <section className="px-4 py-4 m:px-2" data-hide-sticky>
          <Art src="/images/art/metro.webp" pos="50% 60%" className="flex min-h-[560px] items-center justify-center py-24 m:min-h-[480px]" shade="bg-[linear-gradient(180deg,rgba(8,12,40,.45),rgba(8,12,40,.25)_50%,rgba(8,12,40,.55))]">
            <div className="max-w-[760px] px-6 text-center text-white">
              <h2 data-blur className="font-head text-h1 font-bold tracking-[-.02em] text-white">Start preparing today</h2>
              <p className="mx-auto mt-5 max-w-[560px] text-[18px] leading-7 text-white/85">Create a free account, try a company mock test, take a proctored mock and see your CTC Score. It takes a minute to start, and your next placement test is closer than you think.</p>
              <div className="mt-9 flex items-center justify-center gap-6 m:flex-col m:gap-3">
                <Pill href={SIGNUP_URL} kind="white">Start practising free</Pill>
                <TextLink href={ROUTES.contact} dark>Talk to us</TextLink>
              </div>
            </div>
          </Art>
        </section>
      </Main>
      <Footer disclaim={NOT_AFFILIATED} />
      <StickyCta title="Free forever plan" sub="No credit card" cta="Start practising free" href={SIGNUP_URL} />
    </>
  );
}
