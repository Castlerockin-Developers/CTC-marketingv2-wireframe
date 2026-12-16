import { Hero, Page, Steps } from '@/components/blocks';
import { ProctorWin } from '@/components/ui';
import { InstallVideos } from '@/components/InstallVideos';
import { DownloadPlatforms } from '@/components/DownloadRelease';
import { loadDesktopRelease } from '@/content/desktop-release';
import { SITE_URL } from '@/content/site';
import { ROUTES } from '@/content/routes';

// Content doc §3.7 Download. Installer links come from the published update feed.
// Always read the live feed — OpenNext ISR on Cloudflare was stuck serving STALE 2.0.2.
export const dynamic = 'force-dynamic';

export const metadata = {
  title: { absolute: 'Download the CTC Desktop App (Windows, macOS, Linux)' },
  description: 'Install the Crack The Campus desktop app for proctored mock tests and contests on Windows, macOS and Linux.',
  alternates: { canonical: ROUTES.download },
};

export default async function Download() {
  const release = await loadDesktopRelease();
  return (
    <Page
      schema={{ '@context': 'https://schema.org', '@type': 'SoftwareApplication', name: 'Crack The Campus', applicationCategory: 'EducationalApplication',
        operatingSystem: 'Windows, macOS, Linux', softwareVersion: release.version, url: `${SITE_URL}/download/`, offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' } }}
      faq={{ h: 'App questions', items: [
        ['Is the desktop app free?', 'Yes. Downloading and using the app is free; proctored tests count towards your plan’s CTC assessment limit.'],
        ['Which Mac download should I choose?', 'The Universal version works on all Macs. Choose Apple Silicon or Intel only if you want a smaller download.'],
        ['Which Linux file should I choose?', 'Most laptops use x64. The .deb packages install on Ubuntu, Debian and their derivatives.'],
      ] }}
      band={{ h: 'Ready for your first proctored mock?', p: 'Install the app, run the system check and sit a full mock under real conditions.', cta: ['Start a mock test', ROUTES.mockTests] }}
      sticky={['Desktop app', `Version ${release.version} · free`, 'Download', '#platforms']}>
      <Hero crumb={[['Home', ROUTES.home], ['Download']]} h1="Download the Crack The Campus app"
        sub="The desktop app runs proctored mock tests, ranked assessments and contests in a secure, focused window."
        cta={['Choose your platform', '#platforms']} micro={`Version ${release.version} · Windows, macOS and Linux · Free`} visual={<ProctorWin />} />

      <DownloadPlatforms release={release} />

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
