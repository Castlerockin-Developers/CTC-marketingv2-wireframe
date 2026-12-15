import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { FaqSec, Main } from '@/components/sections';
import { ArrowLink, Band, Btn, Frame, Head, Proof, Sec } from '@/components/ui';
import { card, heroGrid, split, tw } from '@/components/tw';
import { ADDRESS_LONG, SIGNUP_URL, MAPS_URL } from '@/content/site';
import { STATS } from '@/content/dummy';
import { ROUTES } from '@/content/routes';

export const metadata = {
  title: { absolute: 'About Crack The Campus -- Bengaluru' },
  description: 'Who we are, why we built Crack The Campus, and the team behind it in Bengaluru.',
  alternates: { canonical: ROUTES.about },
};

export default function About() {
  return (
    <>
      <Header />
      <Main>
        <section className={`${tw.hero} ${tw.heroCompact}`}>
          <div className={`${tw.wrap} ${tw.heroWrap} ${heroGrid()} ${tw.enter}`}>
            <div>
              <h1 className={`${tw.h1} ${tw.heroH1}`}>About Crack The Campus</h1>
              <p className={`${tw.lead} ${tw.heroLead}`}>We help every engineering student prove they’re ready for their first job, and help colleges see that readiness early.</p>
              <p className="mt-4 text-body">Crack The Campus is a campus-to-career platform based in Bengaluru, built for engineering students and the colleges that train them.</p>
              <div className={`${tw.ctaRow} ${tw.heroCta}`}><Btn href={SIGNUP_URL}>Start practising free</Btn></div>
            </div>
            <div><Frame alt="The Crack The Campus team at the Bengaluru office" ratio="4/3" icon="camera" /></div>
          </div>
        </section>

        <Sec className={tw.light}>
          <div className={`${split()}`} data-reveal="split" style={{ alignItems: 'start' }}>
            <h2 className={tw.h2}>Why we started</h2>
            <div className={`[.site_&>*+*]:mt-4 ${tw.lead}`}>
              <p>Students practised on scattered free sites, then froze in their first proctored online test.</p>
              <p>We built company prep on the web first, then a proctored desktop app so practice felt like the real thing, then the CTC Score to show progress. Colleges asked for the same tools, so we built the admin suite.</p>
            </div>
          </div>
        </Sec>

        <Sec className={tw.light} style={{ padding: '56px 0' }}>
          <Proof label="Crack The Campus in numbers" stats={[[STATS.drives, 'proctored drives run']]} />
        </Sec>

        <Sec>
          <Head h="What we believe" />
          <div className={`${tw.cols} ${tw.c3}`} data-reveal="kids">
            {[['Practise in real conditions.', 'Knowing the answer isn’t enough. You need to find it under a timer, on camera, without help.', 'clock'], ['Proof over promises.', 'We’d rather show you a score you can improve than promise you a job.', 'target'], ['Fair for every college.', 'A student from any college should be able to practise the same way as one from the best-known campus.', 'users']].map(([h, p]) => (
              <div className={card()} key={h}><h3 className={tw.h3s}>{h}</h3><p>{p}</p></div>
            ))}
          </div>
        </Sec>



        <Sec className={tw.light}>
          <div className={`${split()} ${tw.rev} ${tw.imgLast}`} data-reveal="split">
            <a href={MAPS_URL} aria-label="Open the office location in Google Maps"><Frame alt="Map showing the Crack The Campus office at ThiDiff Tech Park, Singasandra, Bengaluru" icon="pin" /></a>
            <div><h2 className={tw.h2}>Visit us in Bengaluru</h2><p className={tw.lead} style={{ margin: '16px 0 20px' }}>{ADDRESS_LONG}.</p><ArrowLink href={ROUTES.contact}>Contact us</ArrowLink></div>
          </div>
        </Sec>


        <FaqSec h="About us" intro={false} items={[
          ['Where is Crack The Campus based?', 'Our office is at ThiDiff Tech Park, Singasandra, Bengaluru. We work with students and colleges across India online.'],
          ['Is Crack The Campus related to “Crack The Code”?', 'No. Crack The Campus is an Indian placement preparation platform and is not connected to Crack The Code or any coding bootcamp with a similar name.'],
          ['Who uses Crack The Campus?', 'Engineering students preparing for campus placements and internships, and colleges that run assessments and track placement readiness.'],
          ['Is Crack The Campus affiliated with the companies on its prep pages?', 'No. We name companies only to describe the tests we help students practise for.'],
          ['Are you hiring?', 'Yes. Send your CV to info@crackthecampus.com with the role in the subject line.'],
        ]} />
        <Band h="Ready to see where you stand?" cta={<Btn href={SIGNUP_URL}>Start practising free</Btn>} cta2={<Link href={ROUTES.contact}>Talk to the team</Link>} />
      </Main>
      <Footer />
    </>
  );
}
