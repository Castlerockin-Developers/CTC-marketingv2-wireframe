/**
 * DRAFT SAMPLE DATA — every value in this file is invented for the mock-up.
 * Replace each one with a verified figure, a real (consented) quote or a real date before launch.
 * Real facts (prices, plan limits, address, emails, company list) live in content/site.ts.
 */



// Only figures stated on crackthecampus.com are kept here; everything else was removed until real data exists.
// shortcut: only `drives` is a real figure; the other two are DUMMY placeholders for the [X]+ stats in the homepage copy. Replace before launch.
export const STATS = { drives: '10,000+', students: '20,000+', contest: '75,000+' };

export type Quote = { text: string; name: string; meta: string };

/**
 * DUMMY video testimonials for the homepage. Names, quotes and companies are invented; every card plays the same CC0 sample clip
 * (MDN "flower.mp4") and its poster is a crop of site art. Replace with real, consented student videos before launch:
 * video → /videos/<file>.mp4, poster → a still from that video, captions → a .vtt file (needed for deaf and muted viewers).
 * company is a COMPANIES slug from content/site.ts.
 */
export type VideoStory = { name: string; college: string; company: string; headline: string; sub: string; video: string; poster: string; pos: string; captions?: string };
const MOCK_VIDEO = '/videos/testimonial-mock.mp4';
export const VIDEO_STORIES: VideoStory[] = [
  { name: 'Ananya R.', college: 'ECE, 2026 batch', company: 'infosys', headline: '“I’d already sat that test.”', sub: 'The timer and the proctoring felt the same as the mocks.', video: MOCK_VIDEO, poster: '/images/art/students.webp', pos: '31% 50%' },
  { name: 'Karthik S.', college: 'CSE, 2026 batch', company: 'wipro', headline: '3 offers', sub: 'From one placement season, after six weeks of mocks.', video: MOCK_VIDEO, poster: '/images/art/stories.webp', pos: '39% 50%' },
  { name: 'Rahul M.', college: 'IT, 2025 batch', company: 'capgemini', headline: '“My score told me when.”', sub: 'He waited for a CTC Score of 8 before applying.', video: MOCK_VIDEO, poster: '/images/art/students.webp', pos: '57% 50%' },
  { name: 'Divya K.', college: 'EEE, 2026 batch', company: 'ltimindtree', headline: '“No surprises in the interview.”', sub: 'The AI mock interviews covered the HR round she faced.', video: MOCK_VIDEO, poster: '/images/art/stories.webp', pos: '80% 50%' },
  { name: 'Arjun P.', college: 'Mech, 2026 batch', company: 'hcl', headline: '“Coding was my weak round.”', sub: 'Daily practice sets got him through the HCL coding test.', video: MOCK_VIDEO, poster: '/images/art/students.webp', pos: '45% 50%' },
  { name: 'Sneha V.', college: 'CSE, 2026 batch', company: 'oracle', headline: '“The aptitude round felt easy.”', sub: 'She had already solved the same patterns in the mocks.', video: MOCK_VIDEO, poster: '/images/art/stories.webp', pos: '62% 50%' },
  { name: 'Vikram N.', college: 'ECE, 2025 batch', company: 'infosys', headline: '42 practice sets', sub: 'Finished before his Infosys drive, one section at a time.', video: MOCK_VIDEO, poster: '/images/art/students.webp', pos: '90% 50%' },
  { name: 'Meera J.', college: 'IT, 2026 batch', company: 'wipro', headline: '“I stopped freezing.”', sub: 'Proctored mocks took the fear out of the camera and timer.', video: MOCK_VIDEO, poster: '/images/art/stories.webp', pos: '72% 50%' },
];





export const INFOSYS = {
  updated: 'November 2026',
  practiceSets: '42',
  mocks: '8',
  minutes: '15',
  rounds: '3 — online test, technical interview, HR interview',
  sections: 'Reasoning, mathematical ability, verbal ability, pseudocode, puzzle solving; coding for SP and DSE',
  duration: '100 minutes (online test)',
  negative: 'No',
};

export const COURSE = { duration: '6 weeks', modules: '8', freeModules: '2', lessons: '12', lesson1: 'Variables, input and output', lesson1Len: '14 min' };


/** photo: path under public/ once a real headshot exists (e.g. '/images/team/vikram.jpg'). */
export const AUTHOR: { name: string; role: string; reviewer: string; updated: string; bio: string; photo?: string } = { name: 'Crack The Campus team', role: 'Editorial', reviewer: 'the Crack The Campus team', updated: '26 Nov 2026', bio: 'Written by the Crack The Campus team.' };

/** DUMMY release notes for /download/releases/ (newest first). Replace with the real notes from the app team before launch. */
export type Release = { v: string; date: string; summary: string; students: string[]; colleges: string[]; fixes: string[] };
export const RELEASES: Release[] = [
  { v: '1.4.17', date: '2026-11-28', summary: 'Faster test start and a clearer system check.',
    students: ['Tests open up to 2× faster after you click Start.', 'System check now says exactly which permission is blocked (camera, microphone or screen) and how to allow it.', 'Answers save every 10 seconds, so a dropped connection no longer loses your last question.'],
    colleges: ['Lab mode: one install on a shared PC now works for every student account, no reinstall between users.', 'Proctoring flags show the exact timestamp in the exam report.', 'Silent install switch (/S) for Windows lab deployment.'],
    fixes: ['Fixed the timer freezing after the laptop wakes from sleep.', 'Fixed a blank window on some external monitors on macOS.'] },
  { v: '1.4.16', date: '2026-10-14', summary: 'ARM64 support for Linux and steadier proctoring on low-end laptops.',
    students: ['New Linux ARM64 build.', 'Lower CPU use during proctored tests, so older laptops stay responsive.', 'Coding questions keep your code if you switch between questions.'],
    colleges: ['Webcam snapshot interval can be set per exam (15, 30 or 60 seconds).', 'Exam reports export to CSV with section-wise scores.'],
    fixes: ['Fixed the microphone check failing with some Bluetooth headsets.', 'Fixed login loop when the system clock was wrong.'] },
  { v: '1.4.15', date: '2026-09-02', summary: 'Native Apple Silicon build and reconnect after network drops.',
    students: ['Native Apple Silicon build: smaller download and better battery life.', 'If your internet drops mid-test, the app reconnects and resumes where you left off.'],
    colleges: ['Live exam view shows which students are disconnected and for how long.', 'Allow-list for screen readers and approved accessibility tools.'],
    fixes: ['Fixed the full-screen lock not covering the macOS menu bar on some displays.'] },
];

// shortcut: contest dates, format and results are placeholders (Revamp doc assumption 7); replace with the real details in Sanity before launch.
// Used only when Sanity is not configured or has no contests (see lib/cms.tsx).
export type Contest = {
  slug: string; name: string; startsAt: string; minutes: number; deadline: string; resultsOn: string;
  format: string; eligibility: string; languages: string; eliteRanks: string; growthRanks: string;
  banner?: string; bannerAlt: string; results: string[][]; faq: [string, string][];
};
export const NOVA = { minutes: 90, format: '3 coding problems, easy to hard', eligibility: 'Any student enrolled in a UG or PG programme in India', languages: 'Python, Java, C, C++, JavaScript', eliteRanks: 'Ranks 1–10', growthRanks: 'Ranks 11–50' };
export const CONTESTS: Contest[] = [
  { ...NOVA, slug: 'code-nova-3', name: 'Code Nova 3', startsAt: '2026-12-14T19:00:00+05:30', deadline: '2026-12-12', resultsOn: '2026-12-17',
    banner: '/images/contest/code-nova-3.jpg', bannerAlt: 'Code Nova 3: a developer typing on a keyboard in front of two monitors showing code and a contest dashboard', results: [],
    faq: [
      ['Is Code Nova 3 free?', 'Yes, registration is free.'],
      ['What if my internet drops during the contest?', 'The app saves your progress. You can rejoin within 10 minutes and continue where you left off.'],
      ['Can I practice before the contest?', 'Yes. Try the coding practice sets and past contest problems.'],
      ['When will results be announced?', 'On 17 Dec 2026, on this page and by email.'],
      ['How will I receive my prize?', 'We email winners for a shipping address and college ID; prizes ship within 30 days.'],
    ] },
  { ...NOVA, slug: 'code-nova-2', name: 'Code Nova 2', startsAt: '2026-11-09T19:00:00+05:30', deadline: '2026-11-07', resultsOn: '2026-11-12',
    bannerAlt: 'Code Nova 2 contest banner', faq: [],
    results: [
      ['1', 'PRI****YA', '[College]', '8'],
      ['2', 'ARJ****AN', '[College]', '7.8'],
      ['3', 'NEH****RI', '[College]', '7.2'],
    ] },
];

/**
 * DUMMY copy for the "Companies" (recruiters) tab of the dev-only /home-v2/ draft. No hiring product or recruiter page exists yet:
 * every claim below is a placeholder for the owner to confirm or rewrite before any of it reaches a real page.
 */
export const HIRING_DRAFT = {
  cards: [
    ['Readiness you can verify', 'Every candidate has a CTC Score built from proctored mock tests, not self-reported skills.'],
    ['Your test, our platform', 'Run your own aptitude and coding rounds in the proctored desktop app, with AI monitoring.'],
    ['Campuses in one place', 'Reach students across partner colleges without arranging a separate drive at each one.'],
  ] as [string, string][],
  checks: ['Shortlist by CTC Score, skills, branch and batch', 'Proctoring reports with every assessment', 'Candidates opt in before you see their profile', 'Results exported to your ATS as CSV'],
  steps: [
    ['Share the role', 'Tell us the role, skills and how many freshers you need.', 'Day 1'],
    ['Get a shortlist', 'We match opted-in students by CTC Score and skills.', 'Week 1'],
    ['Run your assessment', 'Candidates sit your test in the proctored desktop app.', 'Week 2'],
    ['Interview and hire', 'Interview the top scorers and make offers.'],
  ] as ([string, string] | [string, string, string])[],
  faqs: [
    ['How is a candidate’s CTC Score calculated?', 'It combines completed prep, practice consistency and verified results from proctored mock tests, on a scale of 0 to 10.'],
    ['Can we use our own questions?', 'Yes. Upload your aptitude, coding or technical questions and run them under proctoring.'],
    ['Do students agree to share their data?', 'Yes. Students opt in before recruiters can see their profile or scores.'],
    ['What does it cost?', 'Pricing depends on the number of roles and assessments. Talk to our team for a quote.'],
  ] as [string, string][],
};
