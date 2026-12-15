import Link from 'next/link';
import { Hero, Page, Steps } from '@/components/blocks';
import { Head, Icon, ProctorWin, Sec } from '@/components/ui';
import { InstallVideos } from '@/components/InstallVideos';
import { card, tw } from '@/components/tw';
import { APP_VERSION, DOWNLOADS, LINUX_VERSION, SITE_URL } from '@/content/site';
import { ROUTES } from '@/content/routes';

// Content doc §3.7 Download. Installer links live in content/site.ts (DOWNLOADS).
export const metadata = {
  title: { absolute: 'Download the CTC Desktop App (Windows, macOS, Linux)' },
  description: 'Install the Crack The Campus desktop app for proctored mock tests and contests on Windows, macOS and Linux.',
  alternates: { canonical: ROUTES.download },
};

const D = DOWNLOADS;
const FILE_LINK = 'block py-2 text-[15px] font-medium';

function Platform({ name, icon, body, primary, more }: { name: string; icon: string; body: string; primary: { label: string; href: string; mb: number }; more?: { label: string; href: string; mb: number }[] }) {
  return (
    // cards share a height until a list opens, then size on their own so only that one grows; the text keeps 3 lines on tablets, where one card wraps to 3, so the buttons still line up
    <article className={`${card({ lg: true })} flex flex-col`}>
      <div><span className={tw.ic}><Icon name={icon} /></span>
        <h3 className={tw.h3s}>{name}</h3>
        <p className="mt-2 nav:min-h-[3lh] m:min-h-0">{body}</p></div>
      <a className="mt-6 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-act px-6 font-medium !text-white !no-underline hover:bg-act-h" href={primary.href} download>
        <Icon name="dl" />Download for {name}
      </a>
      {more ? (
        <details className="group mt-2 text-center text-[13px] text-muted">
          <summary className="cursor-pointer list-none [&::-webkit-details-marker]:hidden">{primary.label} · {primary.mb} MB · <span className="inline-flex items-center gap-0.5 font-medium text-act [&_svg]:h-3.5 [&_svg]:w-3.5 [&_svg]:transition-transform group-open:[&_svg]:rotate-180">More<Icon name="down" /></span></summary>
          <div className="mt-3 border-t border-line pt-2 text-left">{more.map((m) => <a key={m.href} className={FILE_LINK} href={m.href} download>{m.label} · {m.mb} MB</a>)}</div>
        </details>
      ) : <div className="mt-2 text-center text-[13px] text-muted">{primary.label} · {primary.mb} MB</div>}
    </article>
  );
}

export default function Download() {
  return (
    <Page
      schema={{ '@context': 'https://schema.org', '@type': 'SoftwareApplication', name: 'Crack The Campus', applicationCategory: 'EducationalApplication',
        operatingSystem: 'Windows, macOS, Linux', softwareVersion: APP_VERSION, url: `${SITE_URL}/download/`, offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' } }}
      faq={{ h: 'App questions', items: [
        ['Is the desktop app free?', 'Yes. Downloading and using the app is free; proctored tests count towards your plan’s CTC assessment limit.'],
        ['Which Mac download should I choose?', 'The Universal version works on all Macs. Choose Apple Silicon or Intel only if you want a smaller download.'],
        ['Which Linux file should I choose?', 'Most laptops use x64. The .deb packages install on Ubuntu, Debian and their derivatives.'],
      ] }}
      band={{ h: 'Ready for your first proctored mock?', p: 'Install the app, run the system check and sit a full mock under real conditions.', cta: ['Start a mock test', ROUTES.mockTests] }}
      sticky={['Desktop app', `Version ${APP_VERSION} · free`, 'Download', '#platforms']}>
      <Hero crumb={[['Home', ROUTES.home], ['Download']]} h1="Download the Crack The Campus app"
        sub="The desktop app runs proctored mock tests, ranked assessments and contests in a secure, focused window."
        cta={['Choose your platform', '#platforms']} micro={`Version ${APP_VERSION} · Windows, macOS and Linux · Free`} visual={<ProctorWin />} />

      <Sec id="platforms">
        <Head h="Choose your platform" />
        <div className={`${tw.cols} ${tw.c3} [&:has(details[open])]:items-start`} data-reveal="kids">
          <Platform name="Windows" icon="monitor" body="Installer for personal laptops and college labs." primary={D.windows} />
          <Platform name="macOS" icon="monitor" body="Universal disk image for Apple Silicon and Intel Macs." primary={D.macUniversal} more={[D.macArm, D.macIntel]} />
          <Platform name="Linux" icon="server" body={`.deb packages for x64 and ARM64 (version ${LINUX_VERSION}).`} primary={D.linuxX64} more={[D.linuxArm]} />
        </div>
        <p className="mt-8 text-[15px]">What’s new in version {APP_VERSION}? <Link href={ROUTES.releases}>Read the release notes</Link></p>
      </Sec>

      <Steps alt h="How to install" p="Watch the 2-minute walkthrough for your system, or follow the steps."
        aside={<InstallVideos />}
        items={[
          ['Download', 'Pick your platform above. You need a laptop or PC with a webcam and microphone.'],
          ['Install', 'Open the file and follow the installer. College PC? Ask your lab admin for install rights.'],
          ['Sign in', 'Use your Crack The Campus account.'],
          ['Run the system check', 'Do it once before your first proctored test, on a stable internet connection.'],
        ]} />
    </Page>
  );
}
