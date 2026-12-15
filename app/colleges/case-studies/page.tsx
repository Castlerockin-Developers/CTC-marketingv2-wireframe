import { Hero, Page } from '@/components/blocks';
import { Head, Sec } from '@/components/ui';
import { COLLEGE_STICKY, collegeBand, collegeCrumb, DEMO } from '@/content/colleges';
import { ROUTES } from '@/content/routes';

// Content doc §4.26 Case studies. Publish a college's story only with its written permission.
export const metadata = {
  title: { absolute: 'College Case Studies: Placement Readiness Results | CTC' },
  description: 'How colleges use Crack The Campus for proctored assessments, training and readiness tracking.',
  alternates: { canonical: ROUTES.caseStudies },
  robots: { index: false },
};

export default function CaseStudies() {
  return (
    <Page sticky={COLLEGE_STICKY} band={collegeBand('Want to see what’s possible for your college?')}>
      <Hero crumb={collegeCrumb('Case studies')} eyebrow="For colleges" h1="College case studies" sub="We will publish college stories here once each college has given written permission." cta={['Book a demo', DEMO]} />
      <Sec><Head h="Coming soon" /></Sec>
    </Page>
  );
}
