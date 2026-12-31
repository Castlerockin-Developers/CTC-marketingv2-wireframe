import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Steps } from '@/components/blocks';
import { LeadForm, StickyCta, type FieldDef } from '@/components/interactive';
import { FaqSec, Main } from '@/components/sections';
import { card, FORM_CARD, FSUB, heroGrid, split, tw } from '@/components/tw';
import { Band, Btn, Checks, DashWin, Head, Icon, PracticeWin, ProctorWin, Sec, Shot, VaultWin } from '@/components/ui';
import { COLLEGE_INCLUDES } from '@/content/site';
import { ROUTES } from '@/content/routes';

export const metadata = {
  title: { absolute: 'Placement Management & Assessment Platform for Colleges' },
  description: 'Run placement-grade proctored exams and see every student’s readiness in one dashboard. Built for placement officers, HODs and faculty.',
  alternates: { canonical: ROUTES.colleges },
};

// cro: 5 required fields; role is optional context for routing.
const FIELDS: FieldDef[] = [
  { name: 'name', label: 'Full name', ph: 'Your full name…', req: 'text', err: 'Please enter your name.', ac: 'name' },
  { name: 'email', label: 'Work email', type: 'email', ph: 'name@college.edu.in', help: 'Use your official college email if you have one', req: 'email', err: 'Enter a valid email address.' },
  { name: 'phone', label: 'Phone number', type: 'tel', ph: '98765 43210', help: 'For demo scheduling only', req: 'phone', err: 'Enter a 10-digit mobile number.' },
  { name: 'college', label: 'College name', ph: 'Start typing your college…', req: 'text', err: 'Please tell us your college.', ac: 'organization' },
  { name: 'students', label: 'Number of students', type: 'select', ph: 'Select range', help: 'Students who would use it this year', req: 'text', err: 'Please choose a range.', options: ['Under 500', '500–1,500', '1,500–5,000', 'Over 5,000'] },
  { name: 'role', label: 'Your role', type: 'select', ph: 'Select', optional: true, options: ['TPO', 'HOD', 'Principal', 'Faculty', 'Other'] },
];

/** round violet frame around an icon, as on the home page's tabs */
const ROUND = 'grid size-10 flex-none place-items-center rounded-full bg-act text-white [&_svg]:h-5 [&_svg]:w-5';

export default function Colleges() {
  return (
    <>
      <Header />
      <Main>
        <section className="hero-tint relative">
          <div className={`hero-wide ${heroGrid()} ${tw.enter}`}>
            <div>
              <span className="text-[15px] font-semibold leading-5 text-act">For colleges and placement cells</span>
              <h1 className={`${tw.h1} ${tw.heroH1} !text-[clamp(32px,3.9vw,68px)] !leading-[1.06]`}>Placement management and assessments for colleges</h1>
              <p className={`${tw.lead} ${tw.heroLead}`}>Run placement-grade proctored exams and see every student’s readiness in one dashboard.<span className="m:hidden"> Built for placement officers, HODs and faculty.</span></p>
              <div className={`${tw.ctaRow} ${tw.heroCta} !hidden m:!flex`} data-hide-sticky=""><Btn blk href="#demo">Book a 20-minute demo</Btn></div>
              <div className={`${tw.ctaRow} ${tw.heroCta}`}><Btn kind="s" href="#demo" className="m:w-full">Ask for a sample readiness report <Icon name="arrow" /></Btn></div>
              <ul className="mt-6 grid max-w-[720px] list-none grid-cols-3 gap-3 nav:grid-cols-1 m:!hidden">
                {[['shield', 'Proctored internal exams in a secure desktop app'], ['chart', 'Readiness by student, batch and department'], ['book', 'Curriculum-linked practice with a 24/7 AI tutor']].map(([ic, t]) => (
                  <li key={ic} className="rounded-[18px] border border-white/80 bg-white/60 p-4 text-[14px] font-medium leading-5 text-ink nav:flex nav:items-center nav:gap-3"><span className={`${ROUND} mb-3 nav:mb-0`}><Icon name={ic} /></span>{t}</li>
                ))}
              </ul>
              <div className={tw.mOnly} style={{ marginTop: 32 }}><Shot alt="Admin dashboard showing placement readiness by department"><DashWin /></Shot></div>
            </div>
            <div id="demo" data-hide-sticky="">
              <LeadForm next={ROUTES.demoThanks} subject="College demo request" className={FORM_CARD} fields={FIELDS} submit="Book my demo"
                note="No spam."
                success={{ title: 'Demo request received', body: `Thanks, {name}. We’ll contact you to confirm a time.` }}>
                <h2 className={tw.h3s}>Book a 20-minute demo</h2>
                <p className={FSUB}>See the admin suite with your own use case.</p>
              </LeadForm>
            </div>
          </div>
        </section>

        <Sec>
          <Head h="Built for the people who own placement results" />
          <div className={`${tw.cols} ${tw.c3}`} data-reveal="kids">
            {[['Placement officers (TPOs)', 'Track readiness across batches and run drive-style assessments.', 'target'], ['HODs and faculty', 'See department progress and set practice that matches your syllabus.', 'users'], ['Principals and management', 'Get clear reports for reviews and accreditation conversations.', 'chart']].map(([h, p, ic]) => (
              <article key={h} className="wash rounded-[24px] p-7 m:p-6"><span className={ROUND}><Icon name={ic} /></span><h3 className={`${tw.h3s} mb-2 mt-6`}>{h}</h3><p className="text-body">{p}</p></article>
            ))}
          </div>
        </Sec>

        <Sec className={tw.light} id="suite">
          <Head h="One admin suite for your placement programme" />
          <div style={{ display: 'grid', gap: 72 }}>
            {[
              ['Proctored assessments', 'Host your internal tests in the proctored desktop app, with AI monitoring and screen lock, and a pre-built question library for aptitude, coding and technical rounds.', 'Assessment builder and live proctoring view', 'shield'],
              ['Placement training (CRT)', 'Aptitude, coding and company-pattern tracks for every batch, with no extra trainers to schedule.', 'Batch-wise training plan with company tracks', 'layers'],
              ['Readiness analytics', 'Readiness by student, batch and department, with downloadable reports.', 'Readiness dashboard by department', 'chart'],
              ['Curriculum vault and AI tutor', 'Upload syllabus, notes, PDFs, videos and slide decks. Students get 24/7 AI help based on your content.', 'Curriculum vault upload screen', 'book'],
            ].map(([h, p, alt, ic], k) => (
              <div id={{ shield: 'proctored-exams', layers: 'placement-training', chart: 'readiness-analytics', book: 'curriculum-vault' }[ic]} className={`${split()} ${k % 2 ? tw.rev : ''} ${tw.imgLast} scroll-mt-28`} data-reveal="split" key={h}>
                <Shot alt={alt}>{ic === 'shield' ? <ProctorWin /> : ic === 'layers' ? <PracticeWin label="Batch training, Capgemini track" tags={['Game-based', 'Pseudocode', 'English']} q="Batch 2026 CSE: week 6 of 10. Next drill, pseudocode tracing (30 min)." opts={['Assign to all sections', 'Assign to CSE-A only', 'Schedule for Monday']} sel={0} /> : ic === 'chart' ? <DashWin /> : <VaultWin />}</Shot>
                <div><span className="mb-5 flex items-center gap-3 font-mono text-[13px] font-medium tracking-[.06em] text-act after:h-px after:w-8 after:bg-tint2 after:content-['']">{String(k + 1).padStart(2, '0')}</span><h3 className={tw.h3}>{h}</h3><p className={tw.lead} style={{ marginTop: 12 }}>{p}</p></div>
              </div>
            ))}
          </div>
        </Sec>

        <Sec>
          <div className={`${split()}`} data-reveal="split" style={{ alignItems: 'start' }}>
            <div><h2 className={tw.h2}>Admin features</h2><p className={tw.lead} style={{ marginTop: 16 }}>Everything a placement cell needs to run assessments across departments.</p></div>
            <ul className="list-none border-t border-line-2" data-reveal="kids">{['Unlimited admin accounts for faculty, HODs and placement officers', 'Centralised dashboard across departments', 'Multi-department white-label branding', 'Batch management', 'Downloadable individual and batch reports'].map((t) => <li key={t} className="flex items-start gap-4 border-b border-line py-5 text-[18px] leading-7 text-ink [&_svg]:mt-1 [&_svg]:h-5 [&_svg]:w-5 [&_svg]:flex-none [&_svg]:text-act"><Icon name="check" />{t}</li>)}</ul>
          </div>
        </Sec>

        <Sec className={tw.light}>
          <div className="grid grid-cols-[4fr_8fr] gap-16 t:gap-10 m:grid-cols-1 m:gap-8">
            <div className="sticky top-28 self-start m:static"><h2 className={tw.h2}>Integrity and student data</h2><p className={`${tw.lead} mt-4`}>The questions your IT team and principal will ask.</p></div>
            <dl className="border-t border-line-2" data-reveal="kids">
              {[['What is recorded', 'Webcam snapshots, screen focus events and tab switches during proctored tests only.', 'camera'], ['Where it’s stored', 'Encrypted servers in India.', 'server'], ['How long it’s kept', 'Proctoring media for 90 days; scores for the length of your licence.', 'hourglass'], ['Who can see it', 'Your TPO and HODs, plus Crack The Campus support on request.', 'eye']].map(([h, p]) => (
                <div key={h} className="grid grid-cols-[220px_1fr] gap-8 border-b border-line py-7 m:grid-cols-1 m:gap-2 m:py-5"><dt className="font-head text-[19px] font-bold leading-7 text-ink">{h}</dt><dd className="text-[17px] leading-7 text-body">{p}</dd></div>
              ))}
            </dl>
          </div>
        </Sec>

        <Steps h="From pilot to full rollout" items={[
          ['Pilot', 'One batch or department, set up with your placement cell.', 'Weeks 1–2'],
          ['Faculty workshop', 'Train faculty and HODs on assessments and reports.', 'Week 3'],
          ['Full launch', 'All batches, scheduled assessments, monthly readiness reviews.', 'Week 4+'],
          ['Ongoing', 'Dedicated account manager and priority support.'],
        ]} />


        <Sec>
          <div className={`${split()}`} data-reveal="split" style={{ alignItems: 'start' }}>
            <div>
              <span className={tw.eyebrow}>Pricing</span>
              <h2 className={tw.h2} style={{ margin: '12px 0 16px' }}>Pricing: per-student annual licence</h2>
              <p className={tw.lead}>Scoped to cohort size, integrations, proctoring policy, training and support tier. Invoicing and custom terms available.</p>
              <div style={{ marginTop: 28 }}><Btn kind="s" href="#demo">Get a quote</Btn></div>
            </div>
            <div className={card({ lg: true })}><h3 className={tw.h4} style={{ marginBottom: 16 }}>Every licence includes</h3>{COLLEGE_INCLUDES.map(([h, items]) => <div key={h} className="mt-5 first-of-type:mt-0"><p className="mb-3 text-[14px] font-semibold text-ink">{h}</p><Checks items={items} /></div>)}</div>
          </div>
        </Sec>

        <FaqSec h="Questions from placement cells" intro={false} items={[
          ['What is placement management software for colleges?', 'Software that helps a placement cell prepare, assess and track students for hiring. Crack The Campus focuses on readiness: proctored assessments, training tracks and analytics.'],
          ['Can we run our own internal exams?', 'Yes. Upload your tests and run them in the proctored desktop app.'],
          ['Which devices do our labs need?', 'Windows, macOS or Linux machines with webcams and a stable connection: 4 GB RAM and a recent Chrome or Edge.'],
          ['Do students need separate accounts?', 'Yes. You bulk-upload a CSV or share an invite link; students verify with their college email.'],
          ['Do you support SSO?', 'SSO is scoped as part of the institutional licence. Google Workspace and Microsoft 365 are supported.'],
          ['How long does rollout take?', 'A pilot can start within 7 days; full rollout typically takes 4 weeks.'],
          ['Is student data shared with anyone?', 'No. Student data is never sold or shared with recruiters without the student’s consent.'],
        ]} />
        <Band h="See your students’ readiness before the next drive." p="A 20-minute demo with your own use case. No commitment." cta={<Btn href="#demo">Book a demo</Btn>} cta2={<Link href={ROUTES.contact}>Talk to our team</Link>} />
      </Main>
      <Footer />
      <StickyCta cta="Book a demo" href="#demo" />
    </>
  );
}
