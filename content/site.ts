// Real facts and shared structure, taken from ctc-light-mockups.html / the content doc.

// Web app (ctc-wapp). Default to the live app so Log in / Start free never fall back to "#".
export const APP_URL = (process.env.NEXT_PUBLIC_APP_URL || 'https://app.crackthecampus.com').replace(/\/$/, '');
// The web app uses hash routing, so /login would open the app root instead of the login screen.
export const LOGIN_URL = `${APP_URL}/#/login`;
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://crackthecampus.com').replace(/\/$/, '');
export const DOWNLOAD_URL = '/download/';

/** Fallback desktop installers, used only if the published update feed cannot be read. Sizes in MB. */
const STORE = 'https://storage.crackthecampus.com/';
export const APP_VERSION = '1.4.17';
// shortcut: the 1.4.17 .deb files on storage are empty (96 bytes), so Linux points at 1.4.16 until they are re-uploaded
export const LINUX_VERSION = '1.4.16';
export const DOWNLOADS = {
  windows: { label: 'Windows installer (.exe)', href: `${STORE}Crack%20The%20Campus-${APP_VERSION}-Setup.exe`, mb: 150 },
  macUniversal: { label: 'macOS Universal (.dmg)', href: `${STORE}Crack%20The%20Campus-${APP_VERSION}-universal.dmg`, mb: 255 },
  macArm: { label: 'Apple Silicon only (.dmg)', href: `${STORE}Crack%20The%20Campus-${APP_VERSION}-arm64.dmg`, mb: 173 },
  macIntel: { label: 'Intel only (.dmg)', href: `${STORE}Crack%20The%20Campus-${APP_VERSION}.dmg`, mb: 180 },
  linuxX64: { label: 'Linux x64 (.deb)', href: `${STORE}crackthecampus_${LINUX_VERSION}_amd64.deb`, mb: 133 },
  linuxArm: { label: 'Linux ARM64 (.deb)', href: `${STORE}crackthecampus_${LINUX_VERSION}_arm64.deb`, mb: 128 },
};
/** Social profiles render in the footer only when a URL is set here. */
export const SOCIAL: { label: string; icon: string; href: string }[] = [
  { label: 'LinkedIn', icon: 'linkedin', href: process.env.NEXT_PUBLIC_LINKEDIN_URL || '' },
  { label: 'Instagram', icon: 'instagram', href: process.env.NEXT_PUBLIC_INSTAGRAM_URL || '' },
  { label: 'YouTube', icon: 'youtube', href: process.env.NEXT_PUBLIC_YOUTUBE_URL || '' },
].filter((x) => x.href);

export const EMAIL = 'info@crackthecampus.com';
export const SUPPORT = 'support@crackthecampus.com';
export const ADDRESS_LONG =
  'Ground Floor, ThiDiff Tech Park, Metro Station – Patalamma Temple, near Singasandra, Aishwarya Crystal Layout, Singasandra, Bengaluru, Karnataka 560068';
export const ADDRESS_SHORT = 'Ground Floor, ThiDiff Tech Park, Singasandra, Bengaluru, Karnataka 560068';
export const MAPS_URL = 'https://maps.app.goo.gl/y6P9HgeWedwsfCiz9';

export type NavItem = { title: string; desc?: string; icon: string; href: string };

export const STUDENT_NAV: NavItem[] = [
  { title: 'Prep Desk', desc: 'Company-wise tracks and mocks for Infosys, Wipro, Capgemini and more', icon: 'building', href: '/prep/' },
  { title: 'Skill Center', desc: 'Courses in coding and aptitude, beginner to placement-ready', icon: 'book', href: '/courses/' },
  { title: 'Mock tests', desc: 'Timed and proctored, free to start', icon: 'clock', href: '/mock-tests/' },
  { title: 'Resume builder', desc: 'An ATS-friendly fresher resume in minutes', icon: 'file', href: '/resume-builder/' },
  { title: 'CTC Score', desc: 'Your placement readiness score from 0 to 10', icon: 'chart', href: '/ctc-score/' },
  { title: 'AI Interviewer', desc: 'Practise technical and HR interviews, get a report', icon: 'chat', href: '/ai-interviewer/' },
];
export const COLLEGE_NAV: NavItem[] = [
  { title: 'Platform overview', desc: 'Everything in one admin suite', icon: 'grid', href: '/colleges/' },
  { title: 'Placement training (CRT)', desc: 'Tracks for every batch', icon: 'layers', href: '/colleges/#placement-training' },
  { title: 'Proctored exams', desc: 'Secure internal tests', icon: 'shield', href: '/colleges/#proctored-exams' },
  { title: 'Readiness analytics', desc: 'Who is ready, by batch', icon: 'chart', href: '/colleges/#readiness-analytics' },
  { title: 'Case studies', desc: 'Stories from partner colleges', icon: 'file', href: '/colleges/case-studies/' },
];
export const RESOURCE_NAV: NavItem[] = [
  { title: 'Placement guides', icon: 'book', href: '/guides/' },
  { title: 'Help docs', icon: 'info', href: '/docs/' },
  { title: 'FAQ', icon: 'chat', href: '/faq/' },
];

// Footer per Revamp doc §2.2. Careers/Press are "[if hiring]"/"[when available]" in the doc, so Careers stays as a mail link and Press is left out.
export const FOOTER_COLS: { title: string; links: [string, string][] }[] = [
  { title: 'Students', links: [['Prep Desk', '/prep/'], ['Skill Center', '/courses/'], ['Aptitude', '/aptitude/'], ['Coding', '/coding/'], ['Contests', '/contests/'], ['Download the app', DOWNLOAD_URL]] },
  { title: 'Colleges', links: [['Platform overview', '/colleges/'], ['Proctored exams', '/colleges/#proctored-exams'], ['Placement training', '/colleges/#placement-training'], ['Readiness analytics', '/colleges/#readiness-analytics'], ['Case studies', '/colleges/case-studies/'], ['Book a demo', '/colleges/demo/']] },
  { title: 'Company', links: [['About us', '/about/'], ['Contact', '/contact/'], ['Careers', 'mailto:info@crackthecampus.com?subject=Careers']] },
  { title: 'Resources', links: [['Placement guides', '/guides/'], ['Help docs', '/docs/'], ['FAQ', '/faq/'], ['CTC Score explained', '/ctc-score/']] },
];

/** logoH: rendered logo height in px, tuned per mark so wide wordmarks and square marks look the same size.
 *  seoTitle: the <title> from the content doc (§3, one primary keyword per page).
 *  Logos (public/images/logos/<slug>.svg) are the companies' trademarks from Wikimedia Commons; used only to name the test we prep for. */
export const COMPANIES: { slug: string; name: string; logoH: number; seoTitle: string }[] = [
  { slug: 'infosys', name: 'Infosys', logoH: 30, seoTitle: 'Infosys Mock Test \& Exam Pattern 2026 | CTC' },
  { slug: 'wipro', name: 'Wipro', logoH: 52, seoTitle: 'Wipro NLTH Mock Test, Pattern \& Eligibility | CTC' },
  { slug: 'capgemini', name: 'Capgemini', logoH: 30, seoTitle: 'Capgemini Mock Test \& Exam Pattern 2026 | CTC' },
  { slug: 'hcl', name: 'HCL', logoH: 20, seoTitle: 'HCL Test Pattern \& Mock Test for Freshers | CTC' },
  { slug: 'ltimindtree', name: 'LTIMindtree', logoH: 26, seoTitle: 'LTIMindtree Mock Test \& Aptitude Test Pattern | CTC' },
  { slug: 'oracle', name: 'Oracle', logoH: 20, seoTitle: 'Oracle Aptitude Test for Freshers: Practice | CTC' },
  { slug: 'microsoft', name: 'Microsoft', logoH: 30, seoTitle: 'Microsoft Online Assessment Practice for Freshers | CTC' },
];

/** The content doc's wording for any page that names recruiters. */
export const NOT_AFFILIATED = 'Company names are used only to describe the tests we help you practise for. Crack The Campus is not affiliated with these companies.';

export type Faq = [string, string];

export const FAQ_HOME: Faq[] = [
  ['Is Crack The Campus free?', 'Yes. The free placement preparation plan has no time limit and needs no credit card. It includes practice assessments, a few CTC assessments and limited contests. Pro plans add more mock tests, advanced courses and full contest access.'],
  ['What is the CTC Score in placement prep, and who can see it?', 'It’s a placement readiness score from 0 to 10, based on your skills, practice and proctored mock test results. It isn’t your salary “CTC”. Only you can see it unless you share your profile link with a recruiter.'],
  ['Do I need the desktop app?', 'You can learn and practise in any browser. Proctored mock tests and contests need the free desktop app for Windows, macOS or Linux, because they run in a secure, monitored window.'],
  ['Which companies can I prepare for?', 'Infosys, Wipro, Capgemini, HCL, LTIMindtree, Oracle and Microsoft, each with company-specific mock tests, and more being added. You can request a company from the company prep page.'],
  ['Can my college use Crack The Campus?', 'Yes. Colleges get an admin suite for placement training, proctored internal exams and readiness analytics. Book a 20-minute demo on the colleges page.'],
  ['When should I start preparing for placements?', 'Ideally in your third year, and at least a few weeks before your first campus drive. Start with a free company mock test to see where you stand, then follow the topics your report suggests.'],
];

export const PLAN_PRICES = {
  pro: { p6: '₹3,499', w6: '₹4,665', m6: 'about ₹583 a month', p12: '₹5,499', w12: '₹10,998', m12: 'about ₹458 a month' },
  pp: { p6: '₹7,499', w6: '₹9,999', m6: 'about ₹1,250 a month', p12: '₹9,999', w12: '₹19,998', m12: 'about ₹833 a month' },
};

export const COLLEGE_INCLUDES = ['Unlimited assessments', 'Unlimited AI learning', 'Full admin access', 'Detailed analytics', 'Contest access', 'Access to job opportunities', 'Internship offers', 'Priority support', 'Dedicated account manager', 'Custom branding'];

export type Guide = { slug: string; title: string; summary: string; cat: string; read: string; alt: string; planned?: boolean };
export const GUIDES: Guide[] = [
  { slug: 'capgemini-game-based-aptitude-test', title: 'Capgemini game-based aptitude test: what it is and how to prepare', summary: 'What the Capgemini game-based aptitude test is, what each game measures, how scoring usually works and a 3-week practice plan.', cat: 'Company guides', read: '7 min read', alt: 'Laptop on a study desk showing company prep tiles for Infosys, Wipro and Capgemini beside DSA and system design books' },
  { slug: 'what-is-a-proctored-exam', title: 'What is a proctored exam? A student’s guide to online proctored tests', summary: 'What online proctored exams are, what they monitor, the rules that trip students up and a checklist to prepare.', cat: 'Assessments', read: '7 min read', alt: 'Laptop on a garden table running an online coding assessment' },
  { slug: 'time-speed-distance', title: 'Time, speed and distance: shortcuts and a 30-minute practice plan', summary: 'The four formulas that cover most placement questions, and a timed drill to make them automatic.', cat: 'Aptitude', read: '6 min read', alt: 'High-speed train pulling into a station platform below green hills', planned: true },
  { slug: 'pseudo-code-questions', title: 'Pseudocode questions for placement: how to trace any snippet', summary: 'A three-step tracing method for loops, recursion and bit operations, with worked examples.', cat: 'Coding', read: '8 min read', alt: 'Monitors showing code beside a notebook with a hand-drawn flowchart', planned: true },
  { slug: 'fresher-resume-format', title: 'Fresher resume format for engineering students (with examples)', summary: 'A one-page layout that passes ATS filters, with project bullet examples for CSE, ECE and Mech.', cat: 'Resume', read: '9 min read', alt: 'Student working on a laptop at a desk in a hostel room', planned: true },
  { slug: 'hr-interview-questions', title: 'HR interview questions for freshers (with sample answers)', summary: 'The 12 questions that come up most, and how to answer them honestly in under a minute.', cat: 'Interviews', read: '10 min read', alt: 'Interview room with two chairs and a notepad on the table, overlooking a tech park', planned: true },
  { slug: 'improve-college-placement-record', title: 'How to improve your college’s placement record', summary: 'What placement cells that improved first-round clear rates did differently, term by term.', cat: 'For colleges', read: '8 min read', alt: 'Wide stone steps leading up to a glass-fronted college building', planned: true },
];

export const POST_SLUG = 'how-to-prepare-for-campus-placement';
