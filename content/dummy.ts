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

// shortcut: contest dates, format and last results are placeholders (Revamp doc assumption 7); replace with the real Code Nova 3 details before launch.
export const CONTEST: { date: string; iso: string; time: string; duration: string; deadline: string; results: string; format: string; eligibility: string; languages: string; eliteRanks: string; growthRanks: string; lastName: string; lastResults: string[][] } = {
  date: '14 Dec 2026',
  iso: '2026-12-14T19:00:00+05:30',
  time: '7:00 pm',
  duration: '90 minutes',
  deadline: '12 Dec 2026',
  results: '17 Dec 2026',
  format: '3 coding problems, easy to hard',
  eligibility: 'Any student enrolled in a UG or PG programme in India',
  languages: 'Python, Java, C, C++, JavaScript',
  eliteRanks: 'Ranks 1–10',
  growthRanks: 'Ranks 11–50',
  lastName: 'Code Nova 2',
  lastResults: [
    ['1', 'PRI****YA', '[College]', '8'],
    ['2', 'ARJ****AN', '[College]', '7.8'],
    ['3', 'NEH****RI', '[College]', '7.2'],
  ],
};
