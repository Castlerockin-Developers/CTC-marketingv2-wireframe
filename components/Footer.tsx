'use client';
import Link from 'next/link';
import { useState } from 'react';
import { Icon } from './ui';
import { btn, INP, tw } from './tw';
import { FooterCol, Honeypot, sendForm } from './interactive';
import { BrandLogo } from './Logo';
import { ADDRESS_LONG, EMAIL, FOOTER_COLS, SOCIAL, SUPPORT } from '@/content/site';
import { ROUTES } from '@/content/routes';

function Newsletter() {
  const [v, setV] = useState('');
  const [bad, setBad] = useState(false);
  const [done, setDone] = useState(false);
  const [err, setErr] = useState(false);
  if (done) return <p className="text-[14px] text-ok flex gap-1.5 items-center" role="status"><Icon name="checkc" />You’re in. Look out for our next email on Monday.</p>;
  return (
    <form noValidate onSubmit={async (e) => {
      e.preventDefault();
      const ok = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());
      setBad(!ok);
      if (!ok || (e.currentTarget.elements.namedItem('botcheck') as HTMLInputElement | null)?.checked) return;
      const sent = await sendForm('Newsletter sign-up', { Email: v.trim() });
      setErr(!sent); setDone(sent);
    }}>
      <Honeypot />
      <div className="flex flex-col gap-1.5">
        <label className={tw.sr} htmlFor="nl-email">Email</label>
        <div className="flex gap-2">
          <input className={`${INP} border-l500 px-3.5 flex-1 min-w-0`} id="nl-email" type="email" autoComplete="email" placeholder="you@gmail.com" spellCheck={false} value={v} aria-invalid={bad || undefined} aria-describedby="nl-err" onChange={(e) => setV(e.target.value)} />
          <button className={btn('s', { sm: true })} data-btn="s" type="submit">Subscribe</button>
        </div>
        <span className={`text-[14px] leading-[18px] text-err gap-1.5 items-start font-medium [&_svg]:w-4 [&_svg]:h-4 [&_svg]:flex-none [&_svg]:mt-px ${bad ? 'flex' : 'hidden'}`} id="nl-err" role="alert"><Icon name="alert" />Enter a valid email address, like name@gmail.com.</span>
        {err && <span className="text-[14px] font-medium text-err" role="alert">Couldn’t subscribe right now. Please try again in a minute.</span>}
      </div>
    </form>
  );
}

/** The page closes on a painted campus that fills the whole footer; the links stand on its dark lawn. .foot-dark flips the colour tokens, so the parts inside need no dark variants. */
export default function Footer({ disclaim }: { disclaim?: string }) {
  return (
    <footer className="foot">
      {/* eslint-disable-next-line @next/next/no-img-element -- static export; pre-compressed site art */}
      <img src="/images/art/campus-dusk.webp" alt="" width={2400} height={1500} loading="lazy" decoding="async" />
      <div className="foot-scene" />
      <div className="foot-dark pb-3 pt-4 text-[15px] leading-6 text-l700">
        <div className={tw.wrap}>
          <div className="grid grid-cols-[4fr_8fr] gap-16 t:grid-cols-[minmax(0,1fr)] t:gap-10 m:gap-8">
            <div>
              <Link className={`${tw.logo} mr-4 m:mr-auto`} href={ROUTES.home} aria-label="Crack The Campus home"><BrandLogo variant="light" /></Link>
              <p className="mb-2.5 mt-3 font-head text-[18px] font-medium text-l950">Get drive alerts and new guides</p>
              <Newsletter />
              <p className="mt-2 text-[13px] leading-5">One email a week. Unsubscribe any time.</p>
            </div>
            <div className="grid grid-cols-4 gap-6 border-l200 m:grid-cols-[minmax(0,1fr)] m:gap-0 m:border-t">
              {FOOTER_COLS.map((c) => (
                <FooterCol key={c.title} title={c.title}>
                  <ul>{c.links.map(([t, h]) => <li key={t}><Link href={h}>{t}</Link></li>)}</ul>
                </FooterCol>
              ))}
            </div>
          </div>
          <div className="mt-5 flex items-start justify-between gap-x-12 gap-y-4 border-t border-l200 py-4 text-[14px] t:flex-wrap m:mt-6 m:flex-col m:border-t-0 m:py-0">
            <p className="max-w-[460px]">{ADDRESS_LONG}</p>
            {[['Email', EMAIL], ['Student support', SUPPORT]].map(([t, e]) => (
              <p key={t}>{t}<a className="-mt-1.5 flex min-h-11 w-fit items-center font-medium !text-l950 !no-underline hover:!underline" href={`mailto:${e}`}>{e}</a></p>
            ))}
            {SOCIAL.length > 0 && <div className="flex gap-2">{SOCIAL.map((x) => <a key={x.label} className="grid h-11 w-11 place-items-center rounded-full border border-l200 !text-l950 transition-colors hover:bg-white/15" href={x.href} rel="noopener" aria-label={`Crack The Campus on ${x.label}`}><Icon name={x.icon} /></a>)}</div>}
          </div>
          <div className="flex items-start justify-between gap-x-8 gap-y-2 border-t border-l200 pt-1 text-[13px] leading-5 t:flex-col m:mt-5">
            <span className="py-3">© 2026 Castlerockin Private Limited (Crack The Campus). All rights reserved.{disclaim && <span className="mt-1 block max-w-[560px]">{disclaim}</span>}</span>
            <nav className="flex flex-wrap gap-x-5 [&_a:hover]:!underline [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center [&_a]:!text-l900 [&_a]:!no-underline" aria-label="Legal"><Link href={ROUTES.privacy}>Privacy policy</Link><Link href={ROUTES.terms}>Terms of service</Link><Link href={ROUTES.refund}>Refund &amp; cancellation policy</Link></nav>
          </div>
        </div>
      </div>
    </footer>
  );
}
