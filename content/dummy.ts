/**
 * DRAFT SAMPLE DATA — every value in this file is invented for the mock-up.
 * Replace each one with a verified figure, a real (consented) quote or a real date before launch.
 * Real facts (prices, plan limits, address, emails, company list) live in content/site.ts.
 */



// Only figures stated on crackthecampus.com are kept here; everything else was removed until real data exists.
// shortcut: only `drives` is a real figure; the other two are DUMMY placeholders for the [X]+ stats in the homepage copy. Replace before launch.
export const STATS = { drives: '1,300+', students: '10,000+', contest: '2,000+' };

export type Quote = { text: string; name: string; meta: string };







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
const NOVA = { minutes: 90, format: '3 coding problems, easy to hard', eligibility: 'Any student enrolled in a UG or PG programme in India', languages: 'Python, Java, C, C++, JavaScript', eliteRanks: 'Ranks 1–10', growthRanks: 'Ranks 11–50' };
export const CONTESTS: Contest[] = [
  { ...NOVA, slug: 'code-nova-3', name: 'Code Nova 3', startsAt: '2026-12-14T19:00:00+05:30', deadline: '2026-12-12', resultsOn: '2026-12-17',
    banner: '/images/contest/code-nova-3.jpg', bannerAlt: 'Code Nova 3: a developer typing on a keyboard in front of two monitors showing code and a contest dashboard', results: [],
    faq: [
      ['Is Code Nova 3 free?', 'Yes, registration is free.'],
      ['What if my internet drops during the contest?', 'The app saves your progress. You can rejoin within 10 minutes and continue where you left off.'],
      ['Can I practise before the contest?', 'Yes. Try the coding practice sets and past contest problems.'],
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

// shortcut: the contest pages still read one static contest (Code Nova 3 and its predecessor) and ignore Sanity; move them to contestState() in lib/cms.tsx when more than one contest runs.
const IST = { timeZone: 'Asia/Kolkata' };
const day = (d: string) => new Date(d.length === 10 ? `${d}T12:00:00+05:30` : d).toLocaleDateString('en-GB', { ...IST, day: 'numeric', month: 'short', year: 'numeric' });
const NEXT = CONTESTS.find((c) => c.slug === 'code-nova-3')!;
const LAST = CONTESTS.find((c) => c.slug === 'code-nova-2')!;
export const CONTEST = {
  date: day(NEXT.startsAt), iso: NEXT.startsAt,
  time: new Date(NEXT.startsAt).toLocaleTimeString('en-IN', { ...IST, hour: 'numeric', minute: '2-digit', hour12: true }).toLowerCase(),
  duration: `${NEXT.minutes} minutes`, deadline: day(NEXT.deadline), results: day(NEXT.resultsOn),
  format: NEXT.format, eligibility: NEXT.eligibility, languages: NEXT.languages, eliteRanks: NEXT.eliteRanks, growthRanks: NEXT.growthRanks,
  lastName: LAST.name, lastResults: LAST.results,
};
