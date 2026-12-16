import { Hero, Page } from '@/components/blocks';
import { CHECK_LI, CHECKS, Icon, Sec } from '@/components/ui';
import { tw } from '@/components/tw';
import { RELEASES } from '@/content/dummy';
import { ROUTES } from '@/content/routes';
import { loadDesktopRelease } from '@/content/desktop-release';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: { absolute: 'CTC Desktop App Release Notes' },
  description: 'What changed in each version of the Crack The Campus desktop app, for students and colleges.',
  alternates: { canonical: ROUTES.releases },
};

function List({ h, items }: { h: string; items: string[] }) {
  return (
    <div>
      <h3 className={tw.h3s}>{h}</h3>
      <ul className={`${CHECKS} mt-4`}>{items.map((t) => <li className={CHECK_LI} key={t}><Icon name="checkc" /><span>{t}</span></li>)}</ul>
    </div>
  );
}

export default async function Releases() {
  const release = await loadDesktopRelease();
  return (
    <Page sticky={null} band={{ h: 'Get the latest version', p: `Version ${release.version} is available for Windows, macOS and Linux.`, cta: ['Download the app', ROUTES.download] }}>
      <Hero crumb={[['Home', ROUTES.home], ['Download', ROUTES.download], ['Release notes']]} h1="Release notes"
        sub="What changed in each version of the desktop app, for students and for colleges." cta={['Download the latest', ROUTES.download]} />
      {RELEASES.map((r, k) => (
        <Sec key={r.v} id={`v${r.v.replace(/\./g, '-')}`} className={k % 2 ? tw.light : ''}>
          <p className="text-[13px] font-medium text-muted">{new Date(r.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}{k === 0 && ' · Latest'}</p>
          <h2 className={`${tw.h2} mt-2`}>Version {r.v}</h2>
          <p className={`${tw.lead} mt-3 max-w-[760px]`}>{r.summary}</p>
          <div className={`${tw.cols} ${tw.c3} mt-10`}>
            <List h="For students" items={r.students} />
            <List h="For colleges" items={r.colleges} />
            <List h="Fixes" items={r.fixes} />
          </div>
        </Sec>
      ))}
    </Page>
  );
}
