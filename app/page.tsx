import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { AudienceSwitch } from '@/components/interactive';
import { Main } from '@/components/sections';
import { SIGNUP_URL, NOT_AFFILIATED } from '@/content/site';
import { getFaqs } from '@/lib/cms';
import { ROUTES } from '@/content/routes';
import { Hero } from '@/components/HomeAudiences';
import HomeBody from '@/components/HomeBody';

// Copy follows "CTC Homepage Copy — SEO Version (Same Layout)", H1 replaced by owner (prep + jobs, no company names); one filled button per screen, the rest are text links.
export const metadata = {
  title: { absolute: 'Campus Placement Preparation Platform | Crack The Campus' },
  description: 'Campus placement preparation online: company-specific mock tests, aptitude and coding practice, proctored mocks, AI interviews and a CTC readiness score.',
  openGraph: { title: 'Campus placement preparation, built like the real test', siteName: 'Crack The Campus', type: 'website', locale: 'en_IN' },
  alternates: { canonical: ROUTES.home },
};

export default async function Home() {
  const faqs = await getFaqs();
  return (
    <>
      <Header />
      <Main>
        {/* 1 ---------- hero: the audience tabs swap only this (copy: HERO_COPY in components/HomeAudiences.tsx) ---------- */}
        <AudienceSwitch panels={{
          students: <Hero aud="students" cta={['Start practicing free', SIGNUP_URL]} link={['See how it works', '#how-it-works']} />,
          institutions: <Hero aud="institutions" cta={['Book a 20-minute demo', ROUTES.demo]} link={['See training for colleges', ROUTES.colleges]} />,
          companies: <Hero aud="companies" cta={['Talk to our hiring team', ROUTES.contact]} link={['See how we score freshers', ROUTES.ctcScore]} />,
        }} />
        <HomeBody faqs={faqs.home} />
      </Main>
      <Footer disclaim={NOT_AFFILIATED} />
    </>
  );
}
