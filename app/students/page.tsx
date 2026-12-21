import { Cards, Page, PageBanner, Steps } from '@/components/blocks';
import { SIGNUP_URL } from '@/content/site';
import { ROUTES } from '@/content/routes';

// Content doc §3.2 For Students
export const metadata = {
  title: { absolute: 'Placement Preparation for Engineering Students | CTC' },
  description: 'Practice for campus placements by company, topic and round. Free sample tests, proctored mocks and your CTC Score.',
  alternates: { canonical: ROUTES.students },
};

export default function Students() {
  return (
    <Page
      faq={{ h: 'Placement prep questions', items: [
        ['When should I start preparing for placements?', 'Ideally in 3rd year, with 30–40 minutes a day on aptitude and coding. If your drives are close, start with your target company’s pattern and timed mocks.'],
        ['What do companies test in campus placements?', 'Most mass recruiters start with an online test covering quantitative aptitude, logical reasoning, verbal ability and often coding or pseudocode, followed by technical and HR interviews. Exact rounds vary by company and year.'],
        ['Is Crack The Campus only for computer science students?', 'No. Aptitude, reasoning, verbal and most company tests are the same across branches. Coding practice helps any student applying for IT roles.'],
        ['How long does it take to get placement-ready?', 'It depends on your starting point. Regular practice with one proctored mock a week is a good plan for most students.'],
        ['Can I practice on my phone?', 'Yes, practice and courses work in a mobile browser. Proctored mocks and contests need the desktop app on a laptop or PC.'],
      ] }}
      band={{ h: 'Your next placement test is closer than you think', p: 'Start with a free account. Practice company tests, take a proctored mock and see your CTC Score.', cta: ['Start practicing free', SIGNUP_URL], link: ['Talk to us', ROUTES.contact], micro: 'Free forever plan · No credit card' }}>
      <PageBanner art="/images/art/students.webp" pos="50% 35%" eyebrow="For students" h1="Placement preparation for engineering students"
        sub={<>Whether your first drive is next month or next year, prepare in the order recruiters test you<span className="m:hidden">: aptitude, coding, company patterns, then interviews</span>.</>}
        cta={['Start practicing free', SIGNUP_URL]} link={['Find your company', '#companies']} />

      <Cards h="Start from where you are" cols={4} items={[
        { t: '2nd or 3rd year', b: 'Build your base: aptitude topics, one programming language and a first resume.', href: ROUTES.aptitude, link: 'Start with aptitude' },
        { t: 'Final year, drives coming', b: 'Switch to company prep and timed mocks for the recruiters visiting your campus.', href: ROUTES.prep, link: 'Browse companies' },
        { t: 'Drive in under 30 days', b: 'Focus on your target company’s pattern and take two full proctored mocks a week.', href: ROUTES.mockTests, link: 'Take a mock test' },
        { t: 'Off-campus or fresher', b: 'Keep practicing, keep your CTC Score current.', href: ROUTES.ctcScore, link: 'See your CTC Score' },
      ]} />

      <Cards id="companies" alt h="Everything you need for placements" cols={4} items={[
        { t: 'Company prep', icon: 'building', b: 'Hiring patterns and mocks for Infosys, Wipro, Capgemini, HCL, LTIMindtree, Oracle and Microsoft.', href: ROUTES.prep, link: 'Company prep' },
        { t: 'Aptitude practice', icon: 'sigma', b: 'Quant, reasoning and verbal, with shortcuts and timed quizzes.', href: ROUTES.aptitude, link: 'Aptitude' },
        { t: 'Coding practice', icon: 'code', b: 'Problems in the style of placement coding rounds.', href: ROUTES.coding, link: 'Coding' },
        { t: 'Courses', icon: 'book', b: 'Python, Java, C, C++, JavaScript and Aptitude & Logical Reasoning.', href: ROUTES.courses, link: 'Courses' },
        { t: 'Proctored mock tests', icon: 'monitor', b: 'Timed tests in the desktop app with AI monitoring.', href: ROUTES.mockTests, link: 'Mock tests' },
        { t: 'AI resume builder', icon: 'file', b: 'An ATS-friendly fresher resume in minutes.', href: ROUTES.resumeBuilder, link: 'Resume builder' },
        { t: 'CTC Score', icon: 'target', b: 'Your readiness score from 0 to 10.', href: ROUTES.ctcScore, link: 'CTC Score' },
      ]} />

      <Steps h="A simple weekly routine" items={[
        ['Three short sessions', '30–40 minutes on your weakest aptitude topic and one coding problem set.'],
        ['One company mock', 'A company-pattern mock for the recruiter you’re targeting.'],
        ['One review session', 'Go through your mistakes and the explanations.'],
        ['Check your score', 'Look at your CTC Score and pick next week’s focus.'],
      ]} cta={['Start practicing free', SIGNUP_URL]} />

    </Page>
  );
}
