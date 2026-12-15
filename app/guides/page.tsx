import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { GuideList } from '@/components/Guides';
import { StickyCta } from '@/components/interactive';
import { Main } from '@/components/sections';
import { Band, Btn } from '@/components/ui';
import { tw } from '@/components/tw';
import { SIGNUP_URL } from '@/content/site';
import { getGuides } from '@/lib/cms';
import { ROUTES } from '@/content/routes';

export const metadata = {
  title: { absolute: 'Placement Guides for Engineering Students | CTC' },
  description: 'Company hiring patterns, aptitude and coding plans, resume tips and contest recaps for campus placements.',
  alternates: { canonical: ROUTES.guides },
};

export default async function Guides() {
  return (
    <>
      <Header />
      <Main>
        <section className={`${tw.hero} ${tw.heroCompact} text-center`} style={{ paddingBottom: 40 }}>
          <div className={`${tw.wrap} ${tw.heroWrap} ${tw.enter}`}>
            <h1 className={`${tw.h1} ${tw.heroH1}`}>Placement guides</h1>
            <p className={`${tw.lead} ${tw.heroLead} mx-auto`} style={{ maxWidth: 720, margin: '16px auto 0' }}>Practical guides for every stage of placement prep: what each company tests, how to practice it and how to walk into test day ready. Updated every hiring season.</p>
          </div>
        </section>
        <section className={tw.sec} style={{ paddingTop: 8 }}><div className={tw.wrap}><GuideList guides={(await getGuides()).cards} /></div></section>
        <Band h="Practice what you read." p="Free company-wise practice, mock tests and your CTC Score." cta={<Btn href={SIGNUP_URL}>Start practicing free</Btn>} cta2={<Link href="#nl-email">Get new guides by email</Link>} />
      </Main>
      <Footer />
      <StickyCta title="Free forever plan" sub="No credit card" cta="Start practicing free" href={SIGNUP_URL} />
    </>
  );
}
