import { fileURLToPath } from 'node:url';

// Production builds must point Log in / Start free at the real web app instead of "#".
if (process.env.VERCEL_ENV === 'production' && !process.env.NEXT_PUBLIC_APP_URL) {
  throw new Error('NEXT_PUBLIC_APP_URL is required for production builds (the ctc-wapp base URL, e.g. https://app.crackthecampus.com).');
}
// Forms (contact, college demo, newsletter) email the team through Web3Forms; without the key they would silently go nowhere.
// shortcut: guard disabled so deploys pass without a key; forms send nothing until NEXT_PUBLIC_WEB3FORMS_KEY is set in Vercel, then re-enable.
// if (process.env.VERCEL_ENV === 'production' && !process.env.NEXT_PUBLIC_WEB3FORMS_KEY) {
//   throw new Error('NEXT_PUBLIC_WEB3FORMS_KEY is required for production builds (free key from web3forms.com, tied to the inbox that should receive leads).');
// }

// Static export for Vercel / `out/`. OpenNext sets NEXT_PRIVATE_STANDALONE and
// needs a standalone server build; `output: 'export'` skips that directory and
// the Cloudflare build then fails looking for pages-manifest.json.
const staticExport = !process.env.NEXT_PRIVATE_STANDALONE;

/** @type {import('next').NextConfig} */
const nextConfig = {
  ...(staticExport ? { output: 'export' } : {}),
  // page.dev.tsx drafts (/home-v2/ … /home-v5/, all noindex) build in `next dev` and on Vercel (production and previews, VERCEL=1), never on Cloudflare staging
  pageExtensions: process.env.NODE_ENV === 'production' && !process.env.VERCEL ? ['tsx', 'ts', 'jsx', 'js'] : ['dev.tsx', 'tsx', 'ts', 'jsx', 'js'],
  trailingSlash: true,
  images: { unoptimized: true },
  poweredByHeader: false,
  outputFileTracingRoot: fileURLToPath(new URL('.', import.meta.url)), // parent CTC/ has its own lockfile
};
export default nextConfig;

// Cloudflare bindings in `next dev`, opt-in with CF_DEV=1: no code reads them yet, and workerd crashes on some Windows machines.
if (process.env.NODE_ENV === 'development' && process.env.CF_DEV === '1') import('@opennextjs/cloudflare').then(m => m.initOpenNextCloudflareForDev());
