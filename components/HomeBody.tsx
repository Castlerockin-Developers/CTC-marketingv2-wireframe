import Link from 'next/link';
import type { ReactNode } from 'react';
import { FaqSec } from './sections';
import { StickyCta } from './interactive';
import { Band, Btn, CHECK_LI, CHECKS, DashWin, Icon, InterviewWin, MentorWin, PracticeWin, PrepDeskWin, ScoreCard } from './ui';
import { BrandLogo } from './Logo';
import { CompanySwap, FeatureTabs, JourneyBar } from './home';
import { H2, Pill } from './brand';
import { tw } from './tw';
import { Contract, Laptop, Notebook, Report } from './scenes';
import { COMPANIES, SIGNUP_URL, type Faq } from '@/content/site';
import { STATS } from '@/content/dummy';
import { ROUTES } from '@/content/routes';

// Home page under the hero (app/page.tsx), told as a first day at work: folders, clipboards, index cards and a desk.
const WHY: [string, 'yes' | 'part' | 'no', string, string][] = [
  ['Practice questions with explanations', 'yes', 'Yes', 'Yes, every answer explained'],
  ['Company-specific mock tests', 'part', 'Rarely', 'Seven companies, including playable game rounds'],
  ['Real test conditions', 'no', 'No timer or proctoring', 'Proctored mock tests: timer, camera checks, locked screen'],
  ['A placement readiness score', 'no', 'None', 'CTC Score from 0 to 10, week by week'],
  ['Contests and rankings', 'part', 'Rare', 'Monthly coding contests in test conditions'],
  ['Price', 'yes', 'Free', 'Free forever plan; Pro from ₹3,499 for 6 months'],
];
const CARD_H = 'font-head text-[20px] font-bold tracking-[-.02em] text-ink';
const more = 'inline-flex min-h-11 items-center px-1 font-medium !text-inherit !underline underline-offset-4';

const Clip = () => <svg viewBox="0 0 150 56" aria-hidden="true" className="absolute -top-6 left-1/2 !h-14 !w-[150px] -translate-x-1/2"><path d="M50 22a25 20 0 0 1 50 0Z" fill="#8E86AE" /><circle cx="75" cy="15" r="6" fill="#fff" /><rect x="10" y="20" width="130" height="32" rx="9" fill="#C9C3DF" /><rect x="10" y="20" width="130" height="12" rx="6" fill="#E4E0F2" /></svg>;
const Pin = ({ c = '#4938B2' }: { c?: string }) => <span aria-hidden="true" className="absolute -top-2 left-1/2 z-10 h-5 w-5 -translate-x-1/2 rounded-full shadow-[0_5px_6px_rgb(42_31_120/.35)]" style={{ background: `radial-gradient(circle at 35% 30%,#fff8,transparent 40%),${c}` }} />;

/** One step in a file folder; the tab sits on the folder before it. */
function Folder({ i, id, title, tone, art, p, cta, link, children }: { i: number; id: string; title: string; tone: string; art: ReactNode; p: ReactNode; cta?: [string, string]; link?: [string, string]; children?: ReactNode }) {
  const dark = i === 3;
  return (
    <section id={id} className={`relative scroll-mt-36 ${i ? '-mt-7' : 'mt-24 m:mt-16'} ${dark ? 'text-white' : 'text-ink'}`} style={{ '--f': tone } as React.CSSProperties}>
      <p className="absolute -top-[46px] flex h-[48px] items-center rounded-t-[18px] bg-[var(--f)] px-8 text-[15px] font-semibold m:-top-[38px] m:h-10 m:px-4 m:text-[13px]" style={{ left: `calc(28px + ${i * 21}%)` }}>Step 0{i + 1}</p>
      <div className={`rounded-[28px] bg-[var(--f)] p-14 shadow-[0_-10px_30px_rgb(42_31_120/.07)] t:p-10 m:rounded-[22px] m:px-5 m:pt-9 ${i < 3 ? 'pb-[118px] t:pb-[104px] m:pb-[92px]' : ''}`}>
        <div className="grid grid-cols-2 items-center gap-14 nav:grid-cols-1 nav:gap-8">
          <div>
            <h3 data-blur className="text-balance font-head text-h1 font-bold tracking-[-.04em] text-inherit">{title}</h3>
            <div className="mt-5 max-w-[480px] text-[18px] leading-[30px] m:text-[16px] m:leading-[26px]">{p}</div>
            {(cta || link) && <div className="mt-7 flex flex-wrap items-center gap-3">{cta && <Pill href={cta[1]} kind={dark ? 'white' : 'act'}>{cta[0]}</Pill>}{link && <Link href={link[1]} className={more}>{link[0]}</Link>}</div>}
          </div>
          <div className="mx-auto w-full max-w-[480px]">{art}</div>
        </div>
        {children && <div className="mt-12 rounded-[20px] bg-s1 p-9 text-body shadow-[0_18px_40px_rgb(42_31_120/.1)] m:mt-8 m:p-4">{children}</div>}
      </div>
    </section>
  );
}

export default function HomeBody({ faqs }: { faqs: Faq[] }) {
  return (
    <>
      {/* ---------- trust: an entry ticket in three stubs ---------- */}
      <section className="py-20 m:py-12">
        <div className={tw.wrap}>
          <p className="text-center text-[15px] font-medium text-muted">Trusted by engineering students and college placement cells</p>
          <dl className="dk-ticket mt-8 grid grid-cols-3 m:grid-cols-1">
            {([[STATS.students, 'students practicing for placements'], [STATS.drives, 'proctored mock tests taken'], [STATS.contest, 'contest participants']]).map(([b, s], i) => (
              <div key={s} className={`relative flex items-center justify-between gap-6 px-10 py-10 t:px-7 m:px-6 m:py-7 ${i ? 'before:absolute before:bottom-5 before:left-0 before:top-5 before:border-l-2 before:border-dashed before:border-line-2 before:content-[\'\'] m:before:inset-x-5 m:before:bottom-auto m:before:top-0 m:before:border-l-0 m:before:border-t-2' : ''}`}>
                <div className="flex flex-col-reverse"><dt className="mt-3 text-[15px] leading-5 text-muted">{s}</dt><dd className="m-0 font-head text-[clamp(38px,4.4vw,58px)] font-bold leading-none tracking-[-.05em] text-ink">{b}</dd></div>
                {i === 2 && <span aria-hidden="true" className="dk-bars flex-none t:hidden m:block" style={{ width: 76 }} />}
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ---------- companies: the board at reception ---------- */}
      <section className="pb-sec" id="top-companies">
        <div className={tw.wrap}>
          <div className="grid grid-cols-[5fr_6fr] items-center gap-14 rounded-[32px] bg-[#33278F] p-14 text-white t:p-10 nav:grid-cols-1 nav:gap-9 m:rounded-[24px] m:p-6">
            <div>
              <h2 data-blur className={`text-balance ${H2} !text-white`}>Mock tests for every company</h2>
              <p className="mt-5 text-white/85">Each recruiter has its own rounds, timings and question styles. Pick a company<span className="m:hidden">, practice its exact pattern</span> and finish <span className="m:hidden">every path </span>with a timed <span className="m:hidden">placement </span>mock test.</p>
              <p className="mt-5 text-[15px] text-white/85">Don’t see your company? <Link href={ROUTES.contact} className="!text-white !underline underline-offset-4">Request it</Link></p>
            </div>
            <div className="[&>div]:!grid-cols-2 [&>div]:gap-4 [&>div]:!border-0 [&>div]:!bg-transparent [&_a]:!h-[128px] [&_a]:rounded-[16px] [&_a]:!border-0 [&_a]:bg-s1 [&_a]:shadow-[0_10px_20px_rgb(10_5_50/.28)] m:[&>div]:gap-3 m:[&_a]:!h-[92px]"><CompanySwap items={COMPANIES} /></div>
          </div>
        </div>
      </section>

      {/* ---------- why: two clipboards ---------- */}
      <section className="bg-alt py-sec">
        <div className={tw.wrap}>
          <div className="mx-auto max-w-[700px] text-center">
            <h2 data-blur className={H2}>Why students choose us</h2>
            <p className="mt-5 text-body">Free sites give you questions. A placement preparation platform helps you clear the test itself.</p>
          </div>
          <div className="mx-auto mt-20 grid max-w-[1080px] grid-cols-[5fr_7fr] items-start gap-12 m:mt-14 m:grid-cols-1 m:gap-14" data-reveal="">
            <div className="relative mt-10 rotate-[-1.5deg] rounded-[20px] bg-[#BDB1F8] p-4 pt-8 shadow-[0_18px_40px_rgb(42_31_120/.14)] m:order-2 m:mt-0 m:rotate-0 m:p-3 m:pt-8"><Clip />
              <div className="rounded-[10px] bg-[#FFFDFB] p-7 m:p-5">
                <p className="font-head text-[20px] font-bold text-muted">Free practice sites</p>
                <p className="mt-1 text-[14px] text-muted">Good for questions. That’s about it.</p>
                <ul className="mt-5 list-none">{WHY.map(([what, v, free]) => (
                  <li key={what} className="flex min-h-[64px] items-center gap-4 border-t border-line py-2.5">
                    <span className={`flex h-7 w-7 flex-none items-center justify-center rounded-[7px] border-2 [&_svg]:h-4 [&_svg]:w-4 ${v === 'no' ? 'border-act text-act' : 'border-line-2 text-muted'}`}><Icon name={v === 'yes' ? 'check' : v === 'part' ? 'minus' : 'x'} /></span>
                    <span><span className="block text-[15px] text-body">{what}</span><span className="text-[13px] text-muted">{free}</span></span>
                  </li>))}</ul>
              </div>
            </div>
            <div className="relative rounded-[24px] bg-act p-5 pt-9 shadow-[0_30px_60px_rgb(51_39_143/.28)] m:p-3 m:pt-8"><Clip />
              <div className="rounded-[12px] bg-s1 p-9 m:p-5">
                <div className="flex items-center justify-between gap-4"><BrandLogo className="!h-8" /><span className="rounded-full bg-[var(--pop)] px-3 py-1 text-[13px] font-semibold text-ink">Built for placement tests</span></div>
                <ul className="mt-6 list-none">{WHY.map(([what, , , ctc]) => (
                  <li key={what} className="flex min-h-[72px] items-center gap-4 border-t border-line py-3">
                    <span className="flex h-8 w-8 flex-none items-center justify-center rounded-[8px] bg-act text-white [&_svg]:h-5 [&_svg]:w-5"><Icon name="check" /></span>
                    <span><span className="block text-[17px] font-medium text-ink">{what}</span><span className="text-[14px] text-body">{ctc}</span></span>
                  </li>))}</ul>
                <Pill href={SIGNUP_URL} className="mt-7">Start practicing free</Pill>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- four steps: a stack of folders ---------- */}
      <div id="how-it-works" className="relative scroll-mt-20 pb-sec">
        <JourneyBar items={[['Learn and practice', 'practice'], ['Prove it under test conditions', 'prove'], ['Get your CTC Score', 'ctc-score'], ['Get placed', 'get-placed']]} />
        <div className={tw.wrap}>
          <div className="mx-auto max-w-[700px] pt-[86px] text-center m:pt-14">
            <h2 data-blur className={`text-balance ${H2}`}>Campus placement prep in four steps</h2>
            <p className="mt-5 text-body">Learn, take proctored mock tests<span className="m:hidden"> under real conditions</span>, get one clear<span className="m:hidden"> placement</span> readiness score, then walk into your campus drive ready.</p>
          </div>
          <Folder i={0} id="practice" tone="#FFE79A" art={<Notebook />} title="Practice like it’s the real test" link={['See company prep', ROUTES.prep]}
            p="Courses, aptitude and coding drills, and company-specific mock tests that follow each recruiter’s real pattern. Works in any browser.">
            <FeatureTabs tabs={[
              { title: 'Company patterns', body: 'Infosys, Wipro, Capgemini, HCL, LTIMindtree, Oracle and Microsoft, each with a free 10-question sample on its page and full mock tests in the app.', visual: <PrepDeskWin /> },
              { title: 'Aptitude, topic by topic', body: 'Aptitude test practice for placements: quant, logical reasoning and verbal ability, with timed quizzes.', visual: <PracticeWin label="Web app, aptitude" tags={['Reasoning']} q="If APPLE is written as ELPPA, how is MANGO written?" opts={['OGNAM', 'ONGAM', 'OGMAN']} sel={0} /> },
              { title: 'Coding in five languages', body: 'Coding practice for placements in Python, Java, C, C++ and JavaScript.', visual: <PracticeWin shot="coding" label="Web app, Python course" tags={['Python', 'Loops']} q="What does range(2, 10, 3) produce?" opts={['2, 5, 8', '2, 4, 6, 8', '3, 6, 9']} sel={0} /> },
            ]} />
          </Folder>
          <Folder i={1} id="prove" tone="#CDC1FF" art={<Laptop />} title="Sit the test before the test" cta={['Get the desktop app', ROUTES.download]}
            p="Timed, AI-proctored mock tests in the free desktop app, so the real test feels familiar. Every mock ends with a section-by-section report on accuracy and time.">
            <FeatureTabs tabs={[
              { title: 'Proctored mock tests', body: 'Full timed placement mocks with AI monitoring in a secure window.', visual: <PracticeWin shot="question" /> },
              { title: 'Results you can act on', body: 'See accuracy and timing by section after every mock.', visual: <DashWin shot="results" title="Your last mock, by section" label="Mock test report" unit="accuracy" rows={[['Quant', 72], ['Reasoning', 81], ['Verbal', 64], ['Pseudocode', 58], ['Coding', 70]]} /> },
            ]} />
          </Folder>
          <Folder i={2} id="ctc-score" tone="#FFDC73" art={<Report />} title="Know when you’re ready" cta={['Get my CTC Score', SIGNUP_URL]} link={['How the score is calculated', ROUTES.ctcScore]}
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
          </Folder>
          <Folder i={3} id="get-placed" tone="#4938B2" art={<Contract />} title="Get placed" cta={['Start preparing free', SIGNUP_URL]}
            p="Walk into your campus drive having already sat the test, under the same timer and the same pressure. Your CTC Score tells you when you’re ready for the aptitude round and the interview that follows." />
        </div>
      </div>

      {/* ---------- interviews: the call, and three index cards ---------- */}
      <section className="pb-sec">
        <div className={tw.wrap}>
          <div className="grid grid-cols-[5fr_6fr] items-center gap-16 nav:grid-cols-1 nav:gap-10">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full bg-tint px-3.5 py-1.5 text-[14px] font-medium text-act [&_svg]:h-4 [&_svg]:w-4"><Icon name="spark" />AI Interviewer</p>
              <h2 data-blur className={`mt-5 text-balance ${H2}`}>Practice interviews with AI</h2>
              <p className="mt-5 text-body"><span className="m:hidden">The aptitude test is only half the drive. </span>The AI Interviewer runs a mock interview for your role<span className="m:hidden">, asks follow-ups</span> and tells you what to improve. <Link href={ROUTES.aiInterviewer} className="whitespace-nowrap font-bold !text-act !no-underline">See how it works →</Link></p>
            </div>
            <div className="rounded-[28px] bg-[#CDC1FF] p-10 m:p-4" data-reveal=""><InterviewWin /></div>
          </div>
          <div className="mt-14 grid grid-cols-3 gap-8 t:gap-5 m:mt-10 m:grid-cols-1" data-reveal="kids">
            {([['Technical interview', 'Role-based technical interview questions for software engineering and other fresher roles, with follow-ups like a real panel.', '-rotate-1'], ['HR interview', 'Common HR questions like “Tell me about yourself”, practiced until your answers sound natural.', 'rotate-1'], ['Structured feedback', 'A report on content, clarity and communication, showing which answers to rework first.', '-rotate-[.5deg]']]).map(([h, p, r]) => (
              <div key={h}><div className={`dk-index min-h-[220px] rounded-[10px] px-6 pb-5 pt-[18px] shadow-[0_16px_34px_rgb(42_31_120/.14)] m:min-h-0 m:rotate-0 ${r}`}><h3 className={`${CARD_H} leading-[28px]`}>{h}</h3><p className="mt-[25px] text-[16px] leading-[28px] text-body">{p}</p></div></div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- mentors: a pinboard ---------- */}
      <section className="pb-sec">
        <div className={tw.wrap}>
          <div className="rounded-[32px] border-[14px] border-[#7765EC] bg-[#DAD1FF] bg-[radial-gradient(rgb(73_56_178/.16)_1.5px,transparent_2px)] bg-[length:14px_14px] p-12 shadow-[inset_0_6px_18px_rgb(51_39_143/.25)] t:p-8 m:rounded-[24px] m:border-8 m:p-4 m:pt-8">
            <div className="max-w-[720px]">
              <p className="inline-flex items-center gap-2 rounded-full bg-s1 px-3.5 py-1.5 text-[14px] font-medium text-act [&_svg]:h-4 [&_svg]:w-4"><Icon name="users" />SME Network</p>
              <h2 data-blur className={`mt-5 text-balance ${H2}`}>Mentoring from people on the job</h2>
              <p className="mt-4 text-ink">Verified industry experts mentor freshers, set real projects and explain how hiring works in their field. <Link href={ROUTES.mentorship} className="whitespace-nowrap font-bold !text-act-p !underline underline-offset-4">Find a mentor</Link></p>
            </div>
            <div className="mt-12 grid grid-cols-[6fr_7fr] items-center gap-12 nav:grid-cols-1 m:mt-9 m:gap-9">
              <div className="relative -rotate-1 m:rotate-0"><Pin /><MentorWin /></div>
              <div className="grid grid-cols-2 gap-7 m:grid-cols-1">
                {([['1:1 mentoring', 'Book a session with a verified expert for interview preparation, career choices or a resume review.', '#FFE27F', '1.5deg'], ['Industry projects', 'Build projects designed by working professionals, so your fresher resume shows real work, not just marks.', '#DAD1FF', '-1.5deg']]).map(([h, p, c, r]) => (
                  <div key={h} className="relative p-6 pt-8 shadow-[0_14px_24px_rgb(51_39_143/.2)]" style={{ background: c, rotate: r }}><Pin c="#4938B2" /><h3 className={CARD_H}>{h}</h3><p className="mt-2 text-[15px] leading-6 text-ink">{p}</p></div>
                ))}
                <div className="relative col-span-2 flex items-center justify-between gap-6 bg-s1 p-6 pt-8 shadow-[0_14px_24px_rgb(51_39_143/.2)] m:col-span-1 m:flex-col m:items-start"><Pin c="#FFC72E" /><div><h3 className={CARD_H}>Are you an industry professional?</h3><p className="mt-2 text-[15px] leading-6 text-body">Turn your expertise into someone else’s career breakthrough.</p></div><Pill href={ROUTES.mentorship} className="flex-none">Become a mentor</Pill></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- colleges: a ring binder ---------- */}
      <section className="pb-sec">
        <div className={tw.wrap}>
          <div className="grid grid-cols-[5fr_6fr] overflow-hidden rounded-[32px] bg-[#33278F] text-white nav:grid-cols-1 m:rounded-[24px]">
            <div className="p-14 t:p-10 m:p-6">
              <p className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1.5 text-[14px] font-medium text-white"><Icon name="building" />For placement officers and HODs</p>
              <h2 data-blur className={`mt-6 ${H2} !text-white`}>Training for colleges</h2>
              <p className="mt-5 text-[18px] leading-[30px] text-white/85 m:text-[16px] m:leading-[26px]">One <span className="m:hidden">online </span>proctored exam platform for colleges: run<span className="m:hidden"> internal</span> exams, track readiness<span className="m:hidden"> by batch</span> and see who needs help<span className="m:hidden"> weeks before a recruiter arrives</span>.</p>
              <ul className={`${CHECKS} mt-7 text-white [&_svg]:!text-[color:var(--pop)]`}>{['AI-proctored internal exams, run on your schedule', 'Placement readiness reports by batch, department and student', 'Curriculum-linked practice from your own syllabus', 'Contest and mock test results across your whole campus'].map((t) => <li className={CHECK_LI} key={t}><Icon name="checkc" /><span>{t}</span></li>)}</ul>
              <Pill href={ROUTES.demo} kind="white" className="mt-9">Book a 20-minute demo</Pill>
            </div>
            <div className="relative my-9 mr-9 flex items-center rounded-[14px] bg-[#FFFDFB] py-10 pl-20 pr-10 nav:mx-6 nav:mt-0 m:pl-12 m:pr-3">
              <span aria-hidden="true" className="absolute inset-y-10 -left-4 flex flex-col justify-between">{[0, 1, 2, 3].map((k) => <span key={k} className="block h-5 w-[64px] rounded-full bg-[linear-gradient(#F2EFFB,#A79FC8)] shadow-[0_4px_6px_rgb(20_10_60/.35)] m:w-11" />)}</span>
              <div className="w-full" data-reveal=""><DashWin /></div>
            </div>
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
