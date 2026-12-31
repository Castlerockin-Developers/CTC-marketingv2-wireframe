import { APP_VERSION, DOWNLOADS, LINUX_VERSION } from '@/content/site';

/** Public electron-updater feed written by `npm run deploy` in the desktop app. */
export const UPDATE_FEED_URL = 'https://pub-c6bb8a689ac9492685b4b69d375716c3.r2.dev';

export type DownloadFile = { label: string; href: string; mb: number };

export type DesktopRelease = {
  version: string;
  linuxVersion: string;
  releasedAt: string | null;
  windows: DownloadFile;
  macUniversal: DownloadFile;
  macArm: DownloadFile;
  macIntel: DownloadFile;
  linuxX64: DownloadFile;
  linuxArm: DownloadFile;
};

type FeedFile = { url: string; size: number };
type Feed = { version: string; files: FeedFile[]; releaseDate: string | null };

const mb = (bytes: number) => Math.max(1, Math.round(bytes / 1_000_000));

function fileHref(name: string) {
  return `${UPDATE_FEED_URL}/${encodeURIComponent(name)}`;
}

function parseFeed(text: string): Feed {
  const version = text.match(/^version:\s*['"]?([^\s'"]+)/m)?.[1] ?? '';
  const releaseDate = text.match(/^releaseDate:\s*['"]?([^'"\n]+)/m)?.[1] ?? null;
  const files: FeedFile[] = [];
  for (const block of text.split(/\n\s*-\s+url:\s*/).slice(1)) {
    const url = block.split('\n')[0].trim().replace(/^['"]|['"]$/g, '');
    const size = Number(block.match(/^\s*size:\s*(\d+)/m)?.[1] ?? 0);
    if (url) files.push({ url, size });
  }
  return { version, files, releaseDate };
}

function pick(files: FeedFile[], match: (name: string) => boolean, label: string): DownloadFile | null {
  const file = files.find((f) => match(f.url));
  if (!file) return null;
  return { label, href: fileHref(file.url), mb: mb(file.size) };
}

export function fallbackRelease(): DesktopRelease {
  return {
    version: APP_VERSION,
    linuxVersion: LINUX_VERSION,
    releasedAt: null,
    windows: DOWNLOADS.windows,
    macUniversal: DOWNLOADS.macUniversal,
    macArm: DOWNLOADS.macArm,
    macIntel: DOWNLOADS.macIntel,
    linuxX64: DOWNLOADS.linuxX64,
    linuxArm: DOWNLOADS.linuxArm,
  };
}

async function readFeed(name: string): Promise<Feed | null> {
  try {
    // Cloudflare (OpenNext sets NEXT_PRIVATE_STANDALONE): no-store bypasses the data cache, whose ISR stayed STALE for days,
    // and makes the page render per request. Static export (Vercel) can't render per request, so it reads the feed once at build.
    const live = !!process.env.NEXT_PRIVATE_STANDALONE;
    const response = await fetch(`${UPDATE_FEED_URL}/${name}`, live ? { cache: 'no-store' } : {});
    if (!response.ok) return null;
    return parseFeed(await response.text());
  } catch (error) {
    console.error(`Could not read ${name} from the desktop update feed`, error);
    return null;
  }
}

/** Latest published desktop installers, or the last hardcoded links if the feed is unreachable. */
export async function loadDesktopRelease(): Promise<DesktopRelease> {
  const [win, mac, linux, linuxArm] = await Promise.all([
    readFeed('latest.yml'),
    readFeed('latest-mac.yml'),
    readFeed('latest-linux.yml'),
    readFeed('latest-linux-arm64.yml'),
  ]);

  const version = mac?.version || win?.version || linux?.version || linuxArm?.version;
  if (!version) return fallbackRelease();

  const windows = win && pick(win.files, (name) => name.endsWith('-Setup.exe'), DOWNLOADS.windows.label);
  const macUniversal = mac && pick(mac.files, (name) => name.endsWith('-universal.dmg'), DOWNLOADS.macUniversal.label);
  const macArmFile = mac && pick(mac.files, (name) => name.endsWith('-arm64.dmg'), DOWNLOADS.macArm.label);
  const macIntel = mac && pick(mac.files, (name) => name.endsWith('.dmg') && !name.endsWith('-universal.dmg') && !name.endsWith('-arm64.dmg'), DOWNLOADS.macIntel.label);
  const linuxX64 = linux && pick(linux.files, (name) => name.endsWith('_amd64.deb'), DOWNLOADS.linuxX64.label);
  const linuxArmFile = linuxArm && pick(linuxArm.files, (name) => name.endsWith('_arm64.deb'), DOWNLOADS.linuxArm.label);

  if (!windows || !macUniversal || !linuxX64) return fallbackRelease();

  const fallback = fallbackRelease();
  return {
    version,
    linuxVersion: linux?.version || linuxArm?.version || version,
    releasedAt: mac?.releaseDate || win?.releaseDate || linux?.releaseDate || null,
    windows,
    macUniversal,
    macArm: macArmFile || fallback.macArm,
    macIntel: macIntel || fallback.macIntel,
    linuxX64,
    linuxArm: linuxArmFile || fallback.linuxArm,
  };
}
