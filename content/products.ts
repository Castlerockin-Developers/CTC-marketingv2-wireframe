// AI Interviewer has its own page (app/ai-interviewer). Pages the audit (§ navigation, new SEO pages) asks for that the official site does not have yet.
// Copy only states what the audit and crackthecampus.com support; no numbers, prices or customer claims.
export type Product = { slug: string; name: string; title: string; desc: string; h1: string; sub: string; who: string; cards: { t: string; b: string }[]; cta: string };

export const PRODUCTS: Product[] = [
  { slug: 'ai-tutor', name: 'SCAI AI tutor', title: 'SCAI AI Tutor for Engineering Students | CTC', desc: 'SCAI is the Crack The Campus AI tutor for engineering students. Coming soon.',
    h1: 'SCAI, your AI tutor', sub: 'Ask doubts, get explanations and stay on track with your courses. Coming soon.', who: 'Students',
    cards: [{ t: 'Explains as you learn', b: 'Get help on a topic while you are studying it, in your own course.' }, { t: 'Works with your courses', b: 'Support follows the courses and practice you already do on Crack The Campus.' }, { t: 'Available any time', b: 'Study at your own hours instead of waiting for a class.' }], cta: 'Join the SCAI waitlist' },
  { slug: 'jobs', name: 'Job Desk', title: 'Fresher Jobs and Internships | CTC Job Desk', desc: 'Job Desk lists openings and internships for engineering students on Crack The Campus. Coming soon.',
    h1: 'Job Desk: jobs and internships for freshers', sub: 'Find openings that match your skills and apply from your CTC profile. Coming soon.', who: 'Students',
    cards: [{ t: 'Openings in one place', b: 'Browse jobs and internships for engineering freshers.' }, { t: 'Matched to you', b: 'See opportunities that fit your skills and CTC Score.' }, { t: 'Apply from your profile', b: 'Use your CTC profile and resume to apply.' }], cta: 'Join the Job Desk waitlist' },
  { slug: 'employers', name: 'Employers', title: 'Fresher Hiring Platform for Employers | CTC', desc: 'Hire pre-assessed engineering freshers with Crack The Campus assessments and campus drives. Coming soon.',
    h1: 'Hire pre-assessed freshers', sub: 'Run assessments, find candidates with verified CTC Scores and join campus hiring drives. Coming soon.', who: 'Employers',
    cards: [{ t: 'Technical assessments', b: 'Screen candidates with proctored assessments.' }, { t: 'Candidate discovery', b: 'Find candidates who already have a verified CTC Score.' }, { t: 'Campus hiring drives', b: 'Reach colleges through virtual and on-campus drives.' }], cta: 'Talk to us about hiring' },
  { slug: 'mentorship', name: 'Mentors and experts', title: 'Mentor Engineering Students | CTC Expert Network', desc: 'Industry experts can mentor engineering students and contribute projects on Crack The Campus. Coming soon.',
    h1: 'Mentor the next batch of engineers', sub: 'Share your industry experience with students through mentoring and projects. Coming soon.', who: 'Industry experts',
    cards: [{ t: 'Become a mentor', b: 'Apply to guide students on careers and skills.' }, { t: 'Industry projects', b: 'Contribute real-world projects for students to build.' }, { t: 'Simple application', b: 'We review each application before you go live.' }], cta: 'Apply to mentor' },
  { slug: 'placement-drives', name: 'Placement drives', title: 'Virtual Campus Placement Drives | CTC', desc: 'Run or join virtual campus placement drives on Crack The Campus. Coming soon.',
    h1: 'Virtual placement drives', sub: 'One place for colleges, employers and students to run and join drives. Coming soon.', who: 'Colleges, employers and students',
    cards: [{ t: 'For colleges', b: 'Host a drive with proctored assessments for your students.' }, { t: 'For employers', b: 'Reach candidates from many colleges in one drive.' }, { t: 'For students', b: 'Register for drives and take the test in the desktop app.' }], cta: 'Ask about drives' },
  { slug: 'trust-center', name: 'Trust Center', title: 'Trust Center | Crack The Campus', desc: 'Company details, privacy, terms and refund policy for Crack The Campus.',
    h1: 'Trust Center', sub: 'Who we are, how to reach us and the policies that apply to your data and payments.', who: 'Everyone',
    cards: [{ t: 'Privacy', b: 'How we collect, use and keep your data. See the Privacy policy.' }, { t: 'Terms', b: 'The rules for using Crack The Campus. See the Terms of use.' }, { t: 'Refunds', b: 'How cancellations and refunds work. See the Refund policy.' }], cta: 'Email the team' },
];
