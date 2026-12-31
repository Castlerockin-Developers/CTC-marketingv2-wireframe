import type { Metadata, Viewport } from 'next';
import Script from 'next/script';
import { Inter, Outfit, JetBrains_Mono, Gochi_Hand, Fredoka, Newsreader } from 'next/font/google';
import './globals.css';
import { SITE_URL, EMAIL } from '@/content/site';
import { JsonLd } from '@/components/ui';
import Motion from '@/components/Motion';
import { SITE } from '@/components/tw';

const head = Outfit({ subsets: ['latin'], variable: '--font-head', display: 'swap' });
const serif = Newsreader({ subsets: ['latin'], weight: '500', style: 'italic', variable: '--font-serif', display: 'swap' }); // "AI era" in the home headline
const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });
const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono', display: 'swap', preload: false }); // scores and timers only, so not preloaded
// home hero IndiaBix look-alike wordmark only, so not preloaded
const hand = Gochi_Hand({ subsets: ['latin'], weight: '400', variable: '--font-hand', display: 'swap', preload: false });
const round = Fredoka({ subsets: ['latin'], weight: '600', variable: '--font-round', display: 'swap', preload: false });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: 'Crack The Campus — placement prep for engineering students', template: '%s | Crack The Campus' },
  description: 'Company-wise aptitude and coding practice, proctored mock tests and a CTC Score from 0 to 10 for engineering students and colleges in India.',
  openGraph: { siteName: 'Crack The Campus', type: 'website', locale: 'en_IN' },
  twitter: { card: 'summary_large_image', creator: '@crackthecampus' },
  icons: { icon: '/ctc-icon.png' },
  // Same Search Console property as the live site.
  verification: { google: 'nRIXqWPiT5hLeDvzV50i9y_N2scWMntn4ql2Hs3RACc' },
};
export const viewport: Viewport = { themeColor: '#FFFFFF' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${head.variable} ${serif.variable} ${inter.variable} ${mono.variable} ${hand.variable} ${round.variable}`}>
      <body className={`site ${SITE} min-h-screen`}>
        <JsonLd data={{ '@context': 'https://schema.org', '@type': 'Organization', name: 'Crack The Campus', url: SITE_URL, email: EMAIL, logo: `${SITE_URL}/ctc-icon.png`,
          address: { '@type': 'PostalAddress', streetAddress: 'Ground Floor, ThiDiff Tech Park, Singasandra', addressLocality: 'Bengaluru', addressRegion: 'Karnataka', postalCode: '560068', addressCountry: 'IN' } }} />
        {children}
        <Motion />
        {/* Microsoft Clarity. id must not be "clarity": the element would become window.clarity and break the tag */}
        <Script id="ms-clarity" strategy="afterInteractive">
          {`(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script","zstnpa6n2l");`}
        </Script>
        <Script src="https://analytics.ahrefs.com/analytics.js" data-key="K60MzEtcGcHolLyj6XCZIg" strategy="afterInteractive" />
      </body>
    </html>
  );
}
