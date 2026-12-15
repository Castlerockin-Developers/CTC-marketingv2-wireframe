import Link from 'next/link';
import { Icon, Head, Sec } from '@/components/ui';
import { card, tw } from '@/components/tw';
import type { DesktopRelease, DownloadFile } from '@/content/desktop-release';
import { ROUTES } from '@/content/routes';

const FILE_LINK = 'block py-2.5 text-[15px] font-medium';

function Platform({ name, icon, body, primary, more }: { name: string; icon: string; body: string; primary: DownloadFile; more?: DownloadFile[] }) {
  return (
    <article className={`${card({ lg: true })} flex flex-col`}>
      <div><span className={tw.ic}><Icon name={icon} /></span>
        <h3 className={tw.h3s}>{name}</h3>
        <p className="mt-2 nav:min-h-[3lh] m:min-h-0">{body}</p></div>
      <a className="mt-6 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-act px-6 font-medium !text-white !no-underline hover:bg-act-h" href={primary.href} download>
        <Icon name="dl" />Download for {name}
      </a>
      {more?.length ? (
        <details className="group mt-2 text-center text-[13px] text-muted">
          <summary className="flex min-h-11 cursor-pointer list-none items-center justify-center [&::-webkit-details-marker]:hidden">{primary.label} · {primary.mb} MB · <span className="inline-flex items-center gap-0.5 font-medium text-act [&_svg]:h-3.5 [&_svg]:w-3.5 [&_svg]:transition-transform group-open:[&_svg]:rotate-180">More<Icon name="down" /></span></summary>
          <div className="mt-3 border-t border-line pt-2 text-left">{more.map((m) => <a key={m.href} className={FILE_LINK} href={m.href} download>{m.label} · {m.mb} MB</a>)}</div>
        </details>
      ) : <div className="mt-2 text-center text-[13px] text-muted">{primary.label} · {primary.mb} MB</div>}
    </article>
  );
}

export function DownloadPlatforms({ release }: { release: DesktopRelease }) {
  return (
    <Sec id="platforms">
      <Head h="Choose your platform" />
      <div className={`${tw.cols} ${tw.c3} [&:has(details[open])]:items-start`} data-reveal="kids">
        <Platform name="Windows" icon="monitor" body="Installer for personal laptops and college labs." primary={release.windows} />
        <Platform name="macOS" icon="monitor" body="Universal disk image for Apple Silicon and Intel Macs." primary={release.macUniversal} more={[release.macArm, release.macIntel]} />
        <Platform name="Linux" icon="server" body={`.deb packages for x64 and ARM64 (version ${release.linuxVersion}).`} primary={release.linuxX64} more={[release.linuxArm]} />
      </div>
      <p className="mt-8 text-[15px]">What’s new in version {release.version}? <Link href={ROUTES.releases}>Read the release notes</Link></p>
    </Sec>
  );
}
