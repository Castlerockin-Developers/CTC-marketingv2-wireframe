/**
 * One-off migration: puts every guide that used to live in code (content/guides.tsx, the GUIDES cards in content/site.ts
 * and app/guides/how-to-prepare-for-campus-placement/page.tsx) into Sanity, with cover images. The site now reads guides only from Sanity.
 * Re-running replaces these 8 guides with this copy, so after editors start working in the Studio, do not run it again.
 *
 *   SANITY_PROJECT_ID=tclremib SANITY_WRITE_TOKEN=<editor token> npx -y tsx scripts/sanity-import-guides.ts
 */
import { createReadStream } from 'node:fs';
import { createClient } from '@sanity/client';
import { ROUTES } from '@/content/routes';

const { SANITY_PROJECT_ID: projectId, SANITY_DATASET: dataset = 'production', SANITY_WRITE_TOKEN: token } = process.env;
if (!projectId || !token) throw new Error('Set SANITY_PROJECT_ID and SANITY_WRITE_TOKEN.');
const client = createClient({ projectId, dataset, token, apiVersion: '2025-01-01', useCdn: false });

/* ---------- Portable Text helpers: a part is plain text, b('bold') or a('label', href) ---------- */
let k = 0;
const key = () => `k${k++}`;
type Part = string | { text: string; bold?: true; href?: string };
const b = (text: string): Part => ({ text, bold: true });
const a = (text: string, href: string): Part => ({ text, href });
const block = (style: string, parts: Part[], listItem?: 'bullet' | 'number') => {
  const markDefs: { _key: string; _type: 'link'; href: string }[] = [];
  const children = parts.map((p) => {
    const s = typeof p === 'string' ? { text: p } : p;
    const marks: string[] = s.bold ? ['strong'] : [];
    if (s.href) { const m = { _key: key(), _type: 'link' as const, href: s.href }; markDefs.push(m); marks.push(m._key); }
    return { _type: 'span', _key: key(), text: s.text, marks };
  });
  return { _type: 'block', _key: key(), style, markDefs, children, ...(listItem && { listItem, level: 1 }) };
};
const p = (...parts: Part[]) => block('normal', parts);
const h2 = (t: string) => block('h2', [t]);
const ul = (...items: Part[][]) => items.map((i) => block('normal', i, 'bullet'));
const ol = (...items: Part[][]) => items.map((i) => block('normal', i, 'number'));
const table = (caption: string, rows: [string, string][]) => ({ _type: 'table', _key: key(), caption, rows: rows.map(([label, text]) => ({ _type: 'row', _key: key(), label, text })) });
const ctaBox = () => ({ _type: 'ctaBox', _key: key() }); // empty: uses the guide's own CTA
const faq = (items: [string, string][]) => items.map(([question, answer], i) => ({ _key: `q${i}`, _type: 'faqItem', question, answer }));

type GuideIn = {
  slug: string; title: string; summary: string; category: string; readMinutes: number; alt: string; updatedAt: string;
  seoTitle?: string; featured?: boolean; comingSoon?: boolean; body?: object[]; faq?: [string, string][];
  cta?: { heading: string; text: string; buttonLabel: string; buttonUrl: string };
};

/* ---------- Written guides ---------- */
// Heading ids come from the heading text (lib/cms.tsx anchor()).
const PLACEMENT: GuideIn = {
  slug: 'how-to-prepare-for-campus-placement', featured: true, category: 'Company guides', readMinutes: 8, updatedAt: '2026-11-18T12:00:00+05:30',
  title: 'How to prepare for campus placement: a step-by-step plan',
  seoTitle: 'How to Prepare for Campus Placement (2026 Guide)',
  summary: 'A step-by-step plan for campus placements: aptitude, coding, company tests, resume and interviews, by year of study.',
  alt: 'Study desk by a window at sunrise with a desk calendar, clock, mock test sheets and an interview preparation notebook',
  cta: { heading: 'See where you stand in 15 minutes.', text: 'Take a free 10-question company sample. No sign-up needed to start.', buttonLabel: 'Start a free sample test', buttonUrl: `${ROUTES.company('infosys')}#sample` },
  body: [
    p('Campus placements can feel like one giant, scary event. In reality, they’re a sequence of fairly predictable steps: an online test, one or two interviews and an offer. Once you know the sequence, you can prepare for each step on purpose instead of panicking about all of them at once.'),
    p('This guide walks you through the whole process: what happens in a typical drive, what to practice for each round, and a simple plan whether you have a year or a month.'),

    h2('How campus placement works'),
    p('Most engineering colleges follow a similar pattern each season:'),
    ...ol(
      [b('Registration.'), ' Your placement cell shares a company’s eligibility criteria, usually marks in 10th, 12th and your degree, your branch and the number of backlogs allowed. Eligible students register.'],
      [b('Pre-placement talk.'), ' The company explains the role, location and package.'],
      [b('Online assessment.'), ' For most mass recruiters this is the biggest filter. It usually tests quantitative aptitude, logical reasoning and verbal ability, and often adds coding, pseudocode or, for some companies, game-based tasks.'],
      [b('Technical interview.'), ' Questions on your projects, programming basics and core subjects.'],
      [b('HR interview.'), ' Questions about you, your goals and how you work with people.'],
      [b('Offer.'), ' Many colleges follow a one-student, one-offer rule for mass recruiters, so check your college’s policy.'],
    ),
    p('The exact rounds vary by company and year, which is why company-specific preparation matters.'),
    ctaBox(),

    h2('When should you start preparing for placements?'),
    p('Earlier than you think, but not as early as people scare you into. A useful rule of thumb:'),
    ...ul(
      [b('2nd year:'), ' Learn one programming language properly and build a habit of solving a few problems a week.'],
      [b('3rd year:'), ' Start daily aptitude practice (30–40 minutes), pick up coding in your chosen language and build one or two projects you can talk about.'],
      [b('Final year, first semester:'), ' Switch to company-specific practice and timed mock tests. This is when most mass recruiters visit.'],
    ),
    p('If you’re already in final year and drives have started, skip to the ', a('30-day plan', '#how-to-prepare-for-placements-in-30-days'), ' at the end of this guide.'),

    h2('Step 1: Build your aptitude base'),
    p('The aptitude round decides who gets to an interview, so it deserves the most consistent practice. Focus on three areas:'),
    ...ul(
      [b('Quantitative aptitude:'), ' percentages, ratios, profit and loss, time and work, time-speed-distance, number systems, averages and data interpretation.'],
      [b('Logical reasoning:'), ' series, coding-decoding, blood relations, directions, seating arrangements and puzzles.'],
      [b('Verbal ability:'), ' grammar, sentence correction, vocabulary and reading comprehension.'],
    ),
    p('The maths is school level. What makes it hard is the clock. So practice in short, timed sets: ten questions in fifteen minutes beats an untimed hour of textbook problems. Learn shortcuts for the question types that repeat, and get used to skipping a question that’s eating your time.'),

    h2('Step 2: Get comfortable with coding'),
    p('Even service companies increasingly include coding or pseudocode questions, and product companies may test only coding. You don’t need to be a competitive programmer for most fresher roles, but you do need to write correct, working code under time pressure.'),
    ...ul(
      [b('Pick one language'), ' and stay with it. Python is quick to write; Java and C++ are common too. Check which languages your target companies allow.'],
      [b('Master the foundations:'), ' loops, conditions, arrays, strings, functions and basic recursion. Most mass-recruiter coding questions sit here.'],
      [b('Practice output tracing'), ' if your target companies use pseudocode questions. Capgemini is the best-known example.'],
      [b('Time yourself'), ' from week two onwards.'],
    ),
    p('New to programming? Start with the ', a('Python for placements', ROUTES.course('python')), ' course.'),

    h2('Step 3: Prepare for the companies visiting your campus'),
    p('This is where many students go wrong. They practice general aptitude and then meet a test with a different section mix, a strict sectional timer or an unfamiliar format like game-based aptitude.'),
    p('Ask your placement cell which companies visited last year and in what order. Then, for each company:'),
    ...ol(
      ['Read its current test pattern: sections, timing and whether there’s negative marking.'],
      ['Take a short sample test to see where you stand.'],
      ['Practice its weakest sections for you.'],
      ['Take at least two full mocks in the company’s pattern before the drive.'],
    ),
    p('Our ', a('company prep pages', ROUTES.company('infosys')), ' cover Infosys, Wipro, Capgemini, HCL, LTIMindtree, Oracle and Microsoft, each with a free 10-question sample.'),

    h2('Step 4: Practice in real test conditions'),
    p('Knowing the answers is not the same as performing on test day. Most online placement tests are proctored: your camera is on, other windows are locked and a timer is always running. Students who have never experienced that often lose marks to nerves rather than to knowledge.'),
    p('The fix is simple: take some of your practice tests under the same conditions. Proctored mock tests in the Crack The Campus desktop app recreate a monitored test environment, and your results feed into your ', a('CTC Score', `${ROUTES.home}#ctc-score`), ', so you can see whether you’re getting more ready week by week.'),

    h2('Step 5: Build a resume that gets you shortlisted'),
    p('Your resume matters most for interviews, but some companies screen on it too. As a fresher:'),
    ...ul(
      ['Keep it to one page.'],
      ['Lead with education and skills, then projects and internships.'],
      ['Describe each project in one or two lines that say what you built, with which tools, and what it achieved.'],
      ['Use a simple layout with standard headings so applicant tracking systems can read it.'],
    ),

    h2('Step 6: Prepare for technical and HR interviews'),
    p(b('Technical interviews'), ' usually start with your resume. Be ready to explain every project in detail: why you built it, what you’d change and what went wrong. Revise programming basics in your language, object-oriented concepts and the core subjects for your branch.'),
    p(b('HR interviews'), ' check communication and attitude. Prepare short, honest answers to common questions like “tell me about yourself”, “why this company” and “a challenge you faced”, and practice saying them aloud. Know your examples rather than memorising scripts.'),

    h2('How to prepare for placements in 30 days'),
    p('If drives are close, here is a focused plan:'),
    table('30-day placement plan', [
      ['Days 1–3', 'Take one full mock in your first target company’s pattern. List your three weakest topics.'],
      ['Days 4–14', 'Daily: 40 minutes on one weak aptitude topic, 30 minutes of coding or pseudocode, 10 minutes of verbal.'],
      ['Days 15–21', 'Company-specific section practice for your top two recruiters. One full timed mock every three days.'],
      ['Days 22–27', 'Two proctored mocks a week. Fix your resume. Practice interview answers aloud.'],
      ['Days 28–30', 'Light revision, rest and a final system check if your test is online.'],
    ]),

    h2('Common mistakes to avoid'),
    ...ul(
      ['Practicing only untimed questions.'],
      ['Collecting dozens of PDFs and finishing none.'],
      ['Ignoring verbal ability because it feels easy.'],
      ['Taking your first proctored test on the day of the real drive.'],
      ['Writing project descriptions you can’t explain in an interview.'],
    ),

    h2('Start today, not next semester'),
    p('You don’t need a perfect plan to begin, only a first step. Take a free sample test for the company you’re most likely to face, see where you stand, and build from there.'),
  ],
  faq: [
    ['When should I start preparing for campus placements?', 'Ideally in your pre-final year (3rd year for B.E./B.Tech). Start aptitude and one programming language 6 to 9 months before the first drive, then add company-pattern mocks in the last 8 to 10 weeks.'],
    ['How many hours a day should I practice?', 'One focused hour on weekdays and two on weekends is enough for most students. Consistency beats long weekend sessions: a 30-minute timed aptitude set every day moves your score more than one 5-hour sitting.'],
    ['Which programming language is best for placements?', 'Use the language you already know best. Python, Java and C++ are all accepted by mass recruiters. What matters is solving placement-style problems quickly and explaining your code.'],
    ['Is aptitude more important than coding for service companies?', 'For mass recruiters like Infosys, Wipro and Capgemini, the aptitude and reasoning rounds filter out most candidates, so treat them as equally important. Product companies weigh coding more heavily.'],
    ['Do I need a perfect CGPA?', 'No. Most companies set a cut-off (often 6.0 to 7.0 with no active backlogs). Once you clear it, your test performance, projects and interview matter far more than the exact number.'],
    ['How do I practice for proctored online tests?', 'Take at least two full-length mocks with your camera on, a fixed timer and no switching tabs. The Crack The Campus desktop app runs mocks under the same conditions, so the real test feels familiar.'],
  ],
};

// Editor note from the content doc: game names, counts and scoring change between drives; verify specifics before each season.
const CAPGEMINI: GuideIn = {
  slug: 'capgemini-game-based-aptitude-test', category: 'Company guides', readMinutes: 7, updatedAt: '2026-11-26T12:00:00+05:30',
  title: 'Capgemini game-based aptitude test: what it is and how to prepare',
  seoTitle: 'Capgemini Game-Based Aptitude Test: How to Prepare',
  summary: 'What the Capgemini game-based aptitude test is, what each game measures, how scoring usually works and a 3-week practice plan.',
  alt: 'Laptop on a study desk showing company prep tiles for Infosys, Wipro and Capgemini beside DSA and system design books',
  cta: { heading: 'Play a Capgemini-style challenge now', text: 'Timed practice with scores, free to start.', buttonLabel: 'Play a free challenge', buttonUrl: ROUTES.companyGame('capgemini') },
  body: [
    p('If you’ve only ever practiced multiple-choice aptitude, Capgemini’s online test can come as a surprise. In recent hiring cycles, Capgemini has replaced its traditional logical reasoning MCQs with a game-based aptitude section: a set of short, interactive tasks instead of questions with four options.'),
    p('The good news is that this round is very learnable. You can’t memorise answers, but you can learn how each game works, get used to the controls and pacing, and walk in without the shock that costs many students marks. This guide explains what to expect and gives you a simple three-week plan.'),

    h2('What is a game-based aptitude test?'),
    p('A ', a('game-based aptitude test', ROUTES.gameAptitude), ' measures thinking skills through tasks that look and feel like simple puzzle games. Each game focuses on one ability, such as:'),
    ...ul(
      [b('Memory:'), ' remembering positions, sequences or symbols for a short time.'],
      [b('Attention:'), ' staying accurate while information changes quickly.'],
      [b('Pattern recognition and deduction:'), ' working out a rule from examples, often on a grid.'],
      [b('Planning:'), ' thinking a few moves ahead to reach a goal.'],
      [b('Numerical agility:'), ' quick mental arithmetic and number comparisons.'],
    ),
    p('Many of these games adapt as you play: get a level right and the next one is harder. That means there isn’t a fixed “paper” to finish; your score depends on how far you get and how accurately and quickly you play.'),

    h2('Where it fits in the Capgemini online test'),
    p('Based on recent cycles, Capgemini’s online assessment has combined several sections:'),
    ...ul(
      [b('Pseudocode:'), ' tracing short pieces of code to predict output. ', a('Practice pseudocode', ROUTES.companyPseudocode('capgemini')), '.'],
      [b('Quantitative aptitude:'), ' arithmetic, number systems and data interpretation.'],
      [b('English communication:'), ' grammar, vocabulary and comprehension.'],
      [b('Game-based aptitude:'), ' the interactive section this guide covers.'],
      [b('Behavioural profile:'), ' work-style questions that aren’t scored as right or wrong.'],
    ),
    p('Shortlisted candidates then usually face technical and HR interviews. Always check the latest pattern for your drive on our ', a('Capgemini prep page', ROUTES.company('capgemini')), ', which shows when it was last reviewed.'),

    h2('What the games usually look like'),
    p('The exact games can change from drive to drive, but students commonly describe tasks in a few families:'),
    ...ul(
      [b('Grid and symbol puzzles,'), ' where you fill a grid so that rules hold in every row and column, or find the missing symbol.'],
      [b('Movement and planning challenges,'), ' where you move pieces to a target in as few steps as possible.'],
      [b('Memory tasks,'), ' where you see a pattern briefly and then reproduce it.'],
      [b('Quick-decision tasks,'), ' where you compare shapes, colours or numbers under a tight timer.'],
    ),
    p('On Crack The Campus you can practice Capgemini-style Cognitive Challenges, Motion Challenges and Grid Challenge sets that follow these families.'),

    h2('How is the game round scored?'),
    p('Capgemini does not publish a detailed scoring formula, so be wary of anyone who claims to know it exactly. In general, game-based tests reward:'),
    ...ul(
      [b('Level reached:'), ' progressing further usually scores higher.'],
      [b('Accuracy:'), ' careless errors can end a level or lower your score.'],
      [b('Speed:'), ' solving efficiently matters, but rushing into mistakes rarely pays off.'],
    ),
    p('The practical takeaway: aim for steady, accurate progress first, then work on speed.'),

    h2('Why practice helps so much'),
    p('The underlying skills (memory, attention, reasoning) improve slowly. But three things improve fast with practice:'),
    ...ol(
      [b('Understanding the rules.'), ' On test day, every second spent reading instructions is a second not playing.'],
      [b('Comfort with controls.'), ' Knowing how to drag, click and confirm without thinking.'],
      [b('Pacing.'), ' Learning when to slow down and check, and when to move on.'],
    ),
    p('Students who have played each game type several times walk in calmer, and calm players make fewer mistakes.'),

    h2('A 3-week practice plan'),
    p(b('Week 1: Learn the games.'), ' Play each game type once a day for 15 minutes. Don’t worry about scores; focus on understanding the rules and controls. Start basic pseudocode practice alongside.'),
    p(b('Week 2: Build accuracy.'), ' Spend 10 minutes a day on your weakest game and 5 minutes on your strongest. Keep a note of the level you reach. Add timed quant and English sets for the rest of the test.'),
    p(b('Week 3: Test conditions.'), ' Play the full game set in one sitting, under a timer, at least twice. Take one or two full ', a('proctored mock tests', ROUTES.mockTests), ' so the whole Capgemini test, not just the games, feels familiar.'),

    h2('Test-day tips'),
    ...ul(
      ['Use a laptop with a mouse if allowed; it’s usually easier than a trackpad for drag-and-drop games.'],
      ['Read each game’s instructions fully, even if you’ve practiced it. Small rule changes happen.'],
      ['If you make a mistake, reset mentally. One bad level rarely decides the whole section.'],
      ['Don’t try to “game” the behavioural profile. Answer honestly and consistently.'],
      ['Close other apps and check your internet connection before you start.'],
    ),
    p('Reading about the games is a good start. Playing them is what actually prepares you.'),
  ],
  faq: [
    ['Has Capgemini removed logical reasoning MCQs?', 'In recent cycles, game-based aptitude has replaced the traditional logical reasoning MCQ section. Confirm for your drive, as formats can change.'],
    ['Can you really prepare for a game-based test?', 'Yes. You can learn the rules, controls and pacing, which removes surprises and improves your speed and accuracy.'],
    ['How long should I practice each day?', '15–20 minutes a day for two to three weeks is enough for most students.'],
    ['Do I need to be good at video games?', 'No. These games are simple; they reward focus and logic rather than gaming skill.'],
    ['Where can I practice for free?', 'You can play Capgemini-style challenges on our game-based aptitude practice page.'],
  ],
};

const PROCTORED: GuideIn = {
  slug: 'what-is-a-proctored-exam', category: 'Assessments', readMinutes: 7, updatedAt: '2026-11-26T11:00:00+05:30',
  title: 'What is a proctored exam? A student’s guide to online proctored tests',
  seoTitle: 'What Is a Proctored Exam? How to Prepare (2026)',
  summary: 'What online proctored exams are, what they monitor, the rules that trip students up and a checklist to prepare for proctored placement tests.',
  alt: 'Laptop on a garden table running an online coding assessment',
  cta: { heading: 'Take a proctored mock test', text: 'Experience the camera check, locked screen and timer before your real drive.', buttonLabel: 'Start a free mock test', buttonUrl: ROUTES.mockTests },
  body: [
    p('A proctored exam is a test taken under supervision, so the people running it can trust that the result is really yours. In a classroom, the proctor is the invigilator walking between the rows. Online, the proctor is software, sometimes with a human reviewer behind it, watching through your camera, microphone and screen.'),
    p('If you’re preparing for campus placements, you’ll almost certainly meet online proctored tests. Many companies run their first round this way, and colleges increasingly use proctoring for internal assessments too. This guide explains how proctoring works, what it watches for, and how to prepare so the setup doesn’t cost you marks.'),

    h2('Types of proctoring'),
    p('Not every proctored test works the same way. You’ll usually see one of these:'),
    ...ul(
      [b('Live online proctoring:'), ' a person watches candidates in real time over video and can message or stop a test.'],
      [b('Recorded proctoring:'), ' your session is recorded and reviewed later.'],
      [b('AI (automated) proctoring:'), ' software monitors the session and flags unusual events for review. This is the most common type in large hiring tests because it scales to thousands of candidates.'],
    ),
    p('Many platforms combine these, for example AI monitoring during the test and human review of anything flagged.'),

    h2('How does AI proctoring work?'),
    p('AI proctoring typically does three jobs:'),
    ...ol(
      [b('Checks who you are.'), ' Before the test you may be asked to show your face and an ID, and sometimes your surroundings.'],
      [b('Controls the environment.'), ' A secure browser or desktop app can block other windows, copy-paste, screen sharing and sometimes extra monitors.'],
      [b('Watches for unusual behaviour.'), ' It looks for things like another face in the frame, you leaving the frame, frequent looking away, talking, or switching windows. These are flagged as events.'],
    ),
    p('An important point: a flag is not automatically a verdict. On most platforms, flagged events are reviewed by people before any decision is made. But you don’t want to give a reviewer reasons to doubt your session, which is why preparation matters.'),

    h2('Common rules in proctored placement tests'),
    p('Rules vary by company, so always read the instructions you receive. These are typical:'),
    ...ul(
      ['Camera and microphone must stay on for the whole test.'],
      ['You must be alone in the room.'],
      ['No phones, notes, books or second screens within reach.'],
      ['No switching tabs or opening other applications.'],
      ['Your face must stay clearly visible and well lit.'],
      ['No headphones unless allowed.'],
      ['Rough paper may or may not be allowed; check first.'],
    ),

    h2('What gets students into trouble'),
    p('Most problems in proctored tests come from setup, not cheating:'),
    ...ul(
      ['A phone buzzing on the desk, or a family member walking in.'],
      ['Bad lighting, so the camera can’t see your face clearly.'],
      ['Reading questions aloud to yourself, which can be flagged as talking.'],
      ['Looking down at rough work for long periods without knowing whether it’s allowed.'],
      ['A weak internet connection that drops mid-test.'],
      ['Notifications popping up from other apps.'],
      ['Using a laptop that hasn’t been updated or doesn’t meet requirements.'],
    ),
    p('All of these are avoidable with a little preparation.'),

    h2('Your proctored test checklist'),
    p(b('The day before')),
    ...ul(
      ['Read every instruction from the company or college, including what’s allowed on your desk.'],
      ['Install any required browser or app and run its system check. For Crack The Campus mocks, ', a('download the desktop app', ROUTES.download), '.'],
      ['Update your laptop and restart it.'],
      ['Plan where you’ll sit: a quiet room, a plain wall behind you, light in front of you rather than behind.'],
      ['Tell the people you live with when your test is, and ask not to be disturbed.'],
      ['Arrange a backup internet option, such as a phone hotspot, if allowed.'],
    ),
    p(b('One hour before')),
    ...ul(
      ['Charge your laptop and keep it plugged in.'],
      ['Close every other application and turn off notifications.'],
      ['Put your phone in another room, or face down and silent if the rules require it nearby for login.'],
      ['Keep your ID ready if verification is required.'],
      ['Have water and rough paper ready only if permitted.'],
    ),
    p(b('During the test')),
    ...ul(
      ['Keep your face in the frame and avoid covering your mouth.'],
      ['Read questions silently.'],
      ['If something goes wrong, such as a power cut or a disconnection, follow the platform’s instructions and note the time so you can report it.'],
    ),

    h2('Why you should practice under proctored conditions'),
    p('Here’s the part most students skip. Knowing the material is only half of a proctored test. The other half is performing while a timer runs, the screen is locked and you’re aware of being watched. Students who meet these conditions for the first time on the day of a drive often lose time to nerves, setup problems or simple unfamiliarity.'),
    p('The fix is to rehearse. Take a few practice tests in a proctored environment before your real one, so the camera check, the locked screen and the timer feel normal. On Crack The Campus, ', a('proctored mock tests', ROUTES.mockTests), ' run in our desktop app with AI monitoring, so you experience the same kind of setup you’ll see in many company tests. Your results also feed your ', a('CTC Score', ROUTES.ctcScore), ', which shows whether your readiness is improving.'),

    h2('For colleges: proctoring your internal tests'),
    p('If you’re a placement officer or faculty member, proctoring internal assessments has two benefits. Your readiness data becomes trustworthy, and your students get used to the conditions before hiring season. Learn how colleges run ', a('proctored online exams', `${ROUTES.colleges}#proctored-exams`), ' on Crack The Campus.'),
    p('The best way to stay calm in a proctored test is to have done one before.'),
  ],
  faq: [
    ['What does “proctored” mean?', 'It means supervised. A proctored exam is one where someone or something monitors the test to ensure fair conditions.'],
    ['Can a proctored exam detect tab switching?', 'Yes. Most proctoring tools record or block switching windows and tabs.'],
    ['Is it okay to look away from the screen?', 'Brief glances are normal, but frequent or long looks away can be flagged. Keep rough work close to the screen if it’s allowed.'],
    ['What happens if my internet disconnects?', 'It depends on the platform. Many save your progress and let you rejoin within a time limit. Always note the time and report it.'],
    ['Can I use rough paper in an online proctored test?', 'Only if the instructions allow it. Some tests provide an on-screen scratchpad instead.'],
    ['How can I practice for a proctored test?', 'Take full mock tests in a proctored environment, such as the Crack The Campus desktop app, and follow the checklist above.'],
  ],
};

/* ---------- Coming soon (card only; write the body in the Studio to publish) ---------- */
const soon = (slug: string, category: string, readMinutes: number, title: string, summary: string, alt: string, day: number): GuideIn =>
  ({ slug, category, readMinutes, title, summary, alt, comingSoon: true, updatedAt: `2026-11-${String(day).padStart(2, '0')}T12:00:00+05:30` });

const GUIDES: GuideIn[] = [
  PLACEMENT, CAPGEMINI, PROCTORED,
  // dates keep the old list order (newest first)
  soon('time-speed-distance', 'Aptitude', 6, 'Time, speed and distance: shortcuts and a 30-minute practice plan', 'The four formulas that cover most placement questions, and a timed drill to make them automatic.', 'High-speed train pulling into a station platform below green hills', 10),
  soon('pseudo-code-questions', 'Coding', 8, 'Pseudocode questions for placement: how to trace any snippet', 'A three-step tracing method for loops, recursion and bit operations, with worked examples.', 'Monitors showing code beside a notebook with a hand-drawn flowchart', 9),
  soon('fresher-resume-format', 'Resume', 9, 'Fresher resume format for engineering students (with examples)', 'A one-page layout that passes ATS filters, with project bullet examples for CSE, ECE and Mech.', 'Student working on a laptop at a desk in a hostel room', 8),
  soon('hr-interview-questions', 'Interviews', 10, 'HR interview questions for freshers (with sample answers)', 'The 12 questions that come up most, and how to answer them honestly in under a minute.', 'Interview room with two chairs and a notepad on the table, overlooking a tech park', 7),
  soon('improve-college-placement-record', 'For colleges', 8, 'How to improve your college’s placement record', 'What placement cells that improved first-round clear rates did differently, term by term.', 'Wide stone steps leading up to a glass-fronted college building', 6),
];

async function main() {
  const tx = client.transaction();
  for (const { slug, alt, faq: f, ...g } of GUIDES) {
    const asset = await client.assets.upload('image', createReadStream(`public/images/guides/${slug}.jpg`), { filename: `${slug}.jpg` });
    tx.createOrReplace({
      ...g, _id: `guide-${slug}`, _type: 'guide', slug: { _type: 'slug', current: slug },
      cover: { _type: 'image', alt, asset: { _type: 'reference', _ref: asset._id } },
      ...(f && { faq: faq(f) }),
    });
  }
  const res = await tx.commit();
  console.log(`Imported ${res.results.length} guides.`);
}

main().catch((e) => { console.error(e); process.exit(1); });
