import { Page, PageBanner, Prose, Steps } from '@/components/blocks';
import { Crumb, Head, Sec } from '@/components/ui';
import { CompanyGrid } from './CompanyGrid';
import { SIGNUP_URL, NOT_AFFILIATED } from '@/content/site';
import { ROUTES } from '@/content/routes';

// Content doc §3.3 Company prep hub. The doc asks for company names as text here, not logos.
// The featured card is random per visit and follows hover (CompanyGrid); its round tags show only while featured.
// Only Capgemini's rounds come from the content doc; the other tags are placeholders to verify against it.
const COS: [name: string, body: string, href: string, link: string, tags?: string[]][] = [
  ['Capgemini', 'Pseudocode, aptitude, English and the game-based aptitude round. Play the games before test day.', ROUTES.company('capgemini'), 'Start Capgemini prep', ['Pseudocode', 'Aptitude', 'English', 'Game-based aptitude']],
  ['Infosys', 'Pattern by round, free sample and full mocks.', ROUTES.company('infosys'), 'Start Infosys prep', ['Reasoning', 'Maths', 'Verbal', 'Pseudocode']],
  ['Wipro', 'Elite NTH pattern, eligibility and mocks.', ROUTES.company('wipro'), 'Start Wipro prep', ['Aptitude', 'Essay writing', 'Coding']],
  ['HCL', 'Test pattern and practice for HCL fresher hiring.', ROUTES.company('hcl'), 'Start HCL prep', ['Quantitative', 'Logical', 'Verbal']],
  ['LTIMindtree', 'Aptitude test practice and mocks.', ROUTES.company('ltimindtree'), 'Start LTIMindtree prep', ['Aptitude', 'Logical', 'Verbal', 'Coding']],
  ['Oracle', 'Aptitude and technical practice for freshers.', ROUTES.company('oracle'), 'Start Oracle prep', ['Aptitude', 'Technical MCQ', 'Coding']],
  ['Microsoft', 'Online assessment practice for freshers.', ROUTES.company('microsoft'), 'Start Microsoft prep', ['Online assessment', 'Coding', 'Problem solving']],
  ['More companies', 'We’re adding new companies every season. Tell us which one you need.', ROUTES.contact, 'Request a company'],
];
export const metadata = {
  title: { absolute: 'Company-Specific Mock Tests for Placements | CTC' },
  description: 'Prepare for Infosys, Wipro, Capgemini, HCL, LTIMindtree and more. Hiring patterns, free samples and full proctored mocks.',
  alternates: { canonical: ROUTES.prep },
};

export default function PrepHub() {
  return (
    <Page disclaim={NOT_AFFILIATED}
      faq={{ h: 'Company prep questions', items: [
        ['Are these the real questions from company tests?', 'No. We create practice questions that follow each company’s published and reported test patterns. Practising the pattern and timing is what helps on test day.'],
        ['How often are company patterns updated?', 'We review each company page before every hiring season. The date at the top of each page shows when it was last checked.'],
        ['Can I practise for more than one company?', 'Yes. Most students prepare for several recruiters. Aptitude and coding practice carries over between companies.'],
        ['Which company should I start with?', 'Start with the first recruiter visiting your campus, or with Capgemini or Infosys, whose patterns cover most of what other mass recruiters test.'],
        ['Is company prep free?', 'Each company page has a free 10-question sample. Full mocks and section practice are included in the free plan up to its limits and fully in Pro plans.'],
      ] }}
      band={{ h: 'Your next placement test is closer than you think', p: 'Pick your company, try 10 free questions and see where you stand.', cta: ['Take a free sample test', ROUTES.mockTests], link: ['Start practising free', SIGNUP_URL] }}>
      <PageBanner art="/images/art/prep.webp" pos="50% 50%" eyebrow="Company prep" h1="Company-wise placement preparation"
        sub="Each company tests a little differently. Pick yours to see the pattern, try 10 free questions and practise full mocks in test conditions."
        cta={['Take a free sample test', ROUTES.mockTests]} link={['Choose your company', '#companies']} crumb={<Crumb items={[['Home', ROUTES.home], ['Company prep']]} />} />

      <Sec id="companies">
        <Head h="Choose your company" />
        <CompanyGrid cos={COS} />
      </Sec>

      <Steps alt h="How company prep works" items={[
        ['Read the pattern', 'See the rounds, sections and timing for your company.'],
        ['Try 10 free questions', 'No sign-up needed to start.'],
        ['Practise section by section', 'Drill the topics that company tests most.'],
        ['Take full proctored mocks', 'In the desktop app, under real time limits.'],
      ]} />

      <Prose h="Which companies come for campus placement?">
        <p>Most engineering colleges see a mix of mass recruiters, which hire freshers in large numbers through online tests, and product or specialist companies, which hire fewer students with harder coding rounds.</p>
        <p>Mass recruiters usually visit first and set the pace of the placement season, so preparing for their test patterns early pays off. The list for your college depends on its region, branches and past results; ask your placement cell for last year’s list and start with those companies.</p>
      </Prose>
    </Page>
  );
}
