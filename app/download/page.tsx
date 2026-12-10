import Link from 'next/link';
import { Hero, Page, Steps } from '@/components/blocks';
import { Head, Icon, PH, PH_IC, ProctorWin, Sec } from '@/components/ui';
import { card, tw } from '@/components/tw';
import { APP_VERSION, DOWNLOADS, LINUX_VERSION, SITE_URL } from '@/content/site';

// Content doc §3.7 Download. Installer links live in content/site.ts (DOWNLOADS).
export const metadata = {
  title: { absolute: 'Download the CTC Desktop App (Windows, macOS, Linux)' },
  description: 'Install the Crack The Campus desktop app for proctored mock tests and contests on Windows, macOS and Linux.',
  alternates: { canonical: '/download/' },
};

const D = DOWNLOADS;
const FILE_LINK = 'block py-2 text-[15px] font-medium';

function Platform({ name, icon, body, primary, more }: { name: string; icon: string; body: string; primary: { label: string; href: string; mb: number }; more?: { label: string; href: string; mb: number }[] }) {
  return (
    // subgrid: text, button, file size and extra files sit on shared rows, so all three cards line up whatever the text length
    <article className={`${card({ lg: true })} row-span-4 grid grid-rows-subgrid gap-0`}>
      <div><span className={tw.ic}><Icon name={icon} /></span>
        <h3 className={tw.h3s}>{name}</h3>
        <p className="mt-2">{body}</p></div>
      <a className="mt-6 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-act px-6 font-medium !text-white !no-underline hover:bg-act-h" href={primary.href} download>
        <Icon name="dl" />Download for {name}
      </a>
      <p className="mt-2 text-center text-[13px] text-muted">{primary.label} · {primary.mb} MB</p>
      {more ? <div className="mt-4 border-t border-line pt-3">{more.map((m) => <a key={m.href} className={FILE_LINK} href={m.href} download>{m.label} · {m.mb} MB</a>)}</div> : <span />}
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
      band={{ h: 'Ready for your first proctored mock?', p: 'Install the app, run the system check and sit a full mock under real conditions.', cta: ['Start a mock test', '/mock-tests/'] }}
      sticky={['Desktop app', `Version ${APP_VERSION} · free`, 'Download', '#platforms']}>
      <Hero crumb={[['Home', '/'], ['Download']]} h1="Download the Crack The Campus app"
        sub="The desktop app runs proctored mock tests, ranked assessments and contests in a secure, focused window."
        cta={['Choose your platform', '#platforms']} micro={`Version ${APP_VERSION} · Windows, macOS and Linux · Free`} visual={<ProctorWin />} />

      <Sec id="platforms">
        <Head h="Choose your platform" />
        <div className={`${tw.cols} ${tw.c3}`} data-reveal="kids">
          <Platform name="Windows" icon="monitor" body="Installer for personal laptops and college labs." primary={D.windows} />
          <Platform name="macOS" icon="monitor" body="Universal disk image for Apple Silicon and Intel Macs." primary={D.macUniversal} more={[D.macArm, D.macIntel]} />
          <Platform name="Linux" icon="server" body={`.deb packages for x64 and ARM64 (version ${LINUX_VERSION}).`} primary={D.linuxX64} more={[D.linuxArm]} />
        </div>
        <p className="mt-8 text-[15px]">What’s new in version {APP_VERSION}? <Link href="/download/releases/">Read the release notes</Link></p>
      </Sec>

      <Steps alt h="How to install" p="Watch the 2-minute walkthrough, or follow the steps."
        aside={
          // shortcut: mock placeholder until the marketing team's walkthrough video is ready; swap for <video> or a YouTube embed
          <div className={`${PH} aspect-video`} role="img" aria-label="Install walkthrough video (coming soon)">
            <span className={PH_IC}><Icon name="play" /></span>
            <span className="p-3 text-center text-[13px] text-muted">Install walkthrough video · coming soon</span>
          </div>
        }
        items={[
          ['Download', 'Pick your platform above. You need a laptop or PC with a webcam and microphone.'],
          ['Install', 'Open the file and follow the installer. College PC? Ask your lab admin for install rights.'],
          ['Sign in', 'Use your Crack The Campus account.'],
          ['Run the system check', 'Do it once before your first proctored test, on a stable internet connection.'],
        ]} />
    </Page>
  );
}
