'use client';
import Link from 'next/link';
import { createElement, Fragment, useEffect, useId, useRef, useState, type HTMLAttributes, type ReactNode } from 'react';
import { Icon } from './ui';
import { btn, FORM_NOTE, INP, tw } from './tw';
import type { Faq as FaqT } from '@/content/site';
import { ROUTES } from '@/content/routes';

/* ---------- FAQ / module accordion ---------- */
const FAQ_BTN = 'group w-full flex gap-4 justify-between items-center text-left bg-transparent py-5 px-1 min-h-16 cursor-pointer !text-tx font-body font-semibold text-h4 hover:!text-l700 m:py-4 m:px-0 m:min-h-14';
// +/- icon: two bars drawn with ::before/::after; the vertical one rotates flat when open
const FAQ_PM = "flex-none w-9 h-9 rounded-full border border-l500 relative transition-[transform,background] duration-med ease-site m:w-8 m:h-8 group-aria-expanded:bg-act group-aria-expanded:border-act group-aria-expanded:text-white before:content-[''] before:absolute before:left-1/2 before:top-1/2 before:w-3.5 before:h-0.5 before:-mt-px before:-ml-[7px] before:bg-current before:rounded-sm before:transition-transform before:duration-med before:ease-site after:content-[''] after:absolute after:left-1/2 after:top-1/2 after:w-3.5 after:h-0.5 after:-mt-px after:-ml-[7px] after:bg-current after:rounded-sm after:transition-transform after:duration-med after:ease-site after:rotate-90 group-aria-expanded:after:rotate-0";
export function Faq({ items, openFirst = true }: { items: (FaqT | [ReactNode, string, ReactNode?])[]; openFirst?: boolean }) {
  const [openK, setOpenK] = useState<number | null>(openFirst ? 0 : null); // one item open at a time
  const id = useId();
  const toggle = (k: number) => setOpenK((o) => (o === k ? null : k));
  const open = { has: (k: number) => openK === k };
  return (
    <div className="border-t border-l200" data-reveal="">
      {items.map((q, k) => (
        <div className="border-b border-l200" key={k}>
          <h3>
            <button className={FAQ_BTN} type="button" aria-expanded={open.has(k)} aria-controls={`${id}-${k}`} onClick={() => toggle(k)}>
              <span>{q[0]}</span>{q[2]}<span className={FAQ_PM} aria-hidden="true" />
            </button>
          </h3>
          <div className={`grid transition-[grid-template-rows] duration-med ease-site ${open.has(k) ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`} id={`${id}-${k}`} role="region"><div className="overflow-hidden"><p className="pt-0 pr-14 pb-6 pl-1 text-[16px] leading-[26px] text-tx2 m:p-0 m:pb-5">{q[1]}</p></div></div>
        </div>
      ))}
    </div>
  );
}

/* ---------- Sticky mobile CTA: hidden while any [data-hide-sticky] block is on screen ---------- */
export function StickyCta({ title, sub, cta, href = '#' }: { title?: string; sub?: ReactNode; cta: string; href?: string }) {
  const [hide, setHide] = useState(true);
  useEffect(() => {
    const vis = new Set<Element>();
    const io = new IntersectionObserver((es) => {
      es.forEach((e) => (e.isIntersecting ? vis.add(e.target) : vis.delete(e.target)));
      setHide(vis.size > 0);
    }, { threshold: 0.15 });
    document.querySelectorAll('[data-hide-sticky]').forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return (
    <div className={`${tw.sticky} ${hide ? 'translate-y-[110%] opacity-0 pointer-events-none' : ''}`} role="region" aria-label="Quick action">
      {title && <div className={tw.stickyText}><b>{title}</b>{sub}</div>}
      <a className={`${btn('p', { size: 'min-h-12 px-[18px]' })} ${title ? '' : 'flex-1 justify-center'}`} data-btn="p" href={href}>{cta}</a>
    </div>
  );
}

/* ---------- Mobile footer column accordion ---------- */
export function FooterCol({ title, children }: { title: string; children: ReactNode }) {
  const [o, setO] = useState(false);
  return (
    <div className={`m:border-b border-l200 [&_ul]:list-none [&_ul]:mt-3 m:[&_ul]:mt-0 m:[&_ul]:mb-3 [&_a]:!text-l900 [&_a]:!no-underline [&_a]:inline-flex [&_a]:items-center [&_a]:min-h-9 [&_a:hover]:!text-l950 [&_a:hover]:!underline t:[&_a]:min-h-11 ${o ? 'm:[&_ul]:block' : 'm:[&_ul]:hidden'}`}>
      <h2><button className="bg-transparent p-0 text-l950 font-body font-semibold text-[14px] leading-5 tracking-[.02em] cursor-default flex justify-between w-full text-left m:min-h-[52px] m:items-center m:cursor-pointer m:text-[15px] [&_svg]:hidden [&_svg]:w-5 [&_svg]:h-5 m:[&_svg]:block m:[&_svg]:transition-transform m:[&_svg]:duration-fast m:aria-expanded:[&_svg]:rotate-180" type="button" aria-expanded={o} onClick={() => setO(!o)}>{title}<Icon name="down" /></button></h2>
      {children}
    </div>
  );
}

/* ---------- Countdown to an ISO date ---------- */
export function Countdown({ iso, seconds = false, label }: { iso: string; seconds?: boolean; label: string }) {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => { setNow(Date.now()); const t = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(t); }, []);
  const diff = Math.max(0, new Date(iso).getTime() - (now ?? Date.now()));
  const parts: [number, string][] = [[Math.floor(diff / 864e5), 'days'], [Math.floor(diff / 36e5) % 24, 'hours'], [Math.floor(diff / 6e4) % 60, 'minutes']];
  if (seconds) parts.push([Math.floor(diff / 1e3) % 60, 'seconds']);
  return (
    <div className="flex gap-2.5 m:gap-1.5" role="timer" aria-label={label}>
      {parts.map(([v, u]) => <div className="min-w-[76px] py-3 px-2.5 rounded-xl bg-s1 border border-l200 text-center m:min-w-0 m:flex-1 m:py-2.5 m:px-1" key={u}><b className="block font-mono font-medium text-[28px] leading-[34px] text-l800 tabular-nums m:text-[22px] m:leading-7" suppressHydrationWarning>{now === null ? '--' : String(v).padStart(2, '0')}</b><span className="text-[12px] tracking-normal normal-case text-l700">{u}</span></div>)}
    </div>
  );
}

/* ---------- Form delivery: Web3Forms emails each submission to the team inbox (static site, no server) ---------- */
const FORM_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY || '';
export async function sendForm(subject: string, data: Record<string, string>): Promise<boolean> {
  // shortcut: the prod key guard in next.config.mjs is disabled, so with no key this fakes success (lead silently lost); re-enable the guard once the key is set
  if (!FORM_KEY) { console.info(`[form] ${subject} (not sent: NEXT_PUBLIC_WEB3FORMS_KEY is unset)`, data); return true; }
  try {
    const r = await fetch('https://api.web3forms.com/submit', {
      method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ access_key: FORM_KEY, subject: `Website: ${subject}`, from_name: 'crackthecampus.com', page: location.pathname, ...data }),
    });
    return (await r.json()).success === true;
  } catch { return false; }
}
/** Hidden honeypot field: humans never see or fill it; Web3Forms drops submissions that tick it. */
export const Honeypot = () => <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" />;

/* ---------- Form fields + validation (mock: no network, success state only) ---------- */
export type FieldDef = { name: string; label: string; type?: 'text' | 'email' | 'tel' | 'select' | 'textarea'; ph?: string; help?: string; err?: string; req?: 'text' | 'email' | 'phone'; options?: string[]; full?: boolean; optional?: boolean; ac?: string };

const valid = (t: FieldDef['req'], v: string) => {
  v = v.trim();
  if (t === 'email') return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
  if (t === 'phone') return /^\d{10}$/.test(v.replace(/[\s-]/g, '').replace(/^\+?91/, ''));
  return !!v;
};

export function Field({ f, value, bad, onChange, onBlur }: { f: FieldDef; value: string; bad: boolean; onChange: (v: string) => void; onBlur: () => void }) {
  const id = useId();
  const common = {
    id, name: f.name, className: `${INP} ${!bad && f.req && value && valid(f.req, value) ? 'border-ok' : 'border-l500'} ${f.type === 'select' ? 'pl-3.5 pr-10 appearance-none bg-[url("data:image/svg+xml,%3Csvg_xmlns=%27http://www.w3.org/2000/svg%27_width=%2720%27_height=%2720%27_fill=%27none%27_stroke=%27%236A6683%27_stroke-width=%272%27_viewBox=%270_0_24_24%27%3E%3Cpath_d=%27m6_9_6_6_6-6%27/%3E%3C/svg%3E")] bg-no-repeat bg-[position:right_12px_center]' : 'px-3.5'} ${f.type === 'textarea' ? 'min-h-[120px] resize-y' : ''}`, value,
    'aria-invalid': bad || undefined, 'aria-describedby': `${id}-h ${id}-e`, onBlur,
    onChange: (e: { target: { value: string } }) => onChange(e.target.value),
  };
  return (
    <div className={`flex flex-col gap-1.5 ${f.full ? 'col-[1/-1]' : ''}`}>
      <label className="text-[14px] leading-5 font-medium text-tx" htmlFor={id}>{f.label}{f.optional && <span className="text-tx3 font-normal"> (optional)</span>}</label>
      {f.type === 'select' ? (
        <select {...common}><option value="">{f.ph || 'Select'}</option>{f.options?.map((o) => <option key={o}>{o}</option>)}</select>
      ) : f.type === 'textarea' ? (
        <textarea {...common} placeholder={f.ph} />
      ) : (
        <input {...common} type={f.type || 'text'} placeholder={f.ph} autoComplete={f.ac || (f.type === 'email' ? 'email' : f.type === 'tel' ? 'tel' : undefined)} inputMode={f.type === 'tel' ? 'numeric' : undefined} spellCheck={f.type === 'email' ? false : undefined} />
      )}
      {f.help ? <span className={`text-[13px] leading-[18px] text-tx3 ${bad ? 'hidden' : ''}`} id={`${id}-h`}>{f.help}</span> : <span id={`${id}-h`} hidden />}
      <span className={`text-[14px] leading-[18px] text-err gap-1.5 items-start font-medium [&_svg]:w-4 [&_svg]:h-4 [&_svg]:flex-none [&_svg]:mt-px ${bad ? 'flex' : 'hidden'}`} id={`${id}-e`} role="alert"><Icon name="alert" /><span>{f.err || 'Please fill in this field.'}</span></span>
    </div>
  );
}

export function LeadForm({ fields, submit, subject, next, className = '', grid = true, children, success, btnClass = btn('p', { blk: true }), note, privacy }: {
  fields: FieldDef[]; submit: string; /** email subject, e.g. 'College demo request' */ subject: string; /** thank-you page to open after a successful send */ next?: string; className?: string; grid?: boolean; children?: ReactNode; btnClass?: string; note?: string; /** adds 'See our Privacy policy.' after the note */ privacy?: boolean;
  /** `{field}` tokens are filled from the submitted values, e.g. 'Thanks, {name}.' ({name} = first word). */
  success: { title: string; body: string };
}) {
  const [vals, setVals] = useState<Record<string, string>>({});
  const [bad, setBad] = useState<Set<string>>(new Set());
  const [done, setDone] = useState(false);
  const [state, setState] = useState<'idle' | 'sending' | 'error'>('idle');
  const formRef = useRef<HTMLFormElement>(null);
  const okRef = useRef<HTMLDivElement>(null);
  const check = (f: FieldDef, v = vals[f.name] || '') => {
    const ok = !f.req || valid(f.req, v);
    setBad((s) => { const n = new Set(s); if (ok) n.delete(f.name); else n.add(f.name); return n; });
    return ok;
  };
  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const failed = fields.filter((f) => !check(f));
    if (failed.length) { formRef.current?.querySelector<HTMLElement>(`[name="${failed[0].name}"]`)?.focus(); return; }
    if ((formRef.current?.elements.namedItem('botcheck') as HTMLInputElement | null)?.checked) return; // bot: drop quietly
    setState('sending');
    const data = Object.fromEntries(fields.map((f) => [f.label, (vals[f.name] || '').trim()]));
    if (!(await sendForm(subject, data))) { setState('error'); return; }
    if (next) { location.assign(next); return; }
    setDone(true);
    setTimeout(() => okRef.current?.focus(), 0);
  };
  return (
    <div className={className}>
      <form className={done ? 'hidden' : ''} ref={formRef} noValidate onSubmit={onSubmit}>
        {children}
        <div className={grid ? 'grid grid-cols-[1fr_1fr] gap-5 m:grid-cols-[minmax(0,1fr)]' : ''}>
          {fields.map((f) => (
            <Field key={f.name} f={f} value={vals[f.name] || ''} bad={bad.has(f.name)}
              onChange={(v) => { setVals((s) => ({ ...s, [f.name]: v })); if (bad.has(f.name)) check(f, v); }}
              onBlur={() => { if (vals[f.name] || bad.has(f.name)) check(f); }} />
          ))}
        </div>
        <Honeypot />
        <div style={{ marginTop: 24 }}><button className={btnClass} data-btn="p" type="submit" disabled={state === 'sending'}>{state === 'sending' ? 'Sending…' : submit}</button></div>
        {state === 'error' && <p className="mt-3 flex items-start gap-1.5 text-[14px] font-medium text-err [&_svg]:mt-0.5 [&_svg]:h-4 [&_svg]:w-4" role="alert"><Icon name="alert" />Something went wrong on our side. Please try again in a minute, or email us.</p>}
        {note && <p className={FORM_NOTE}><Icon name="lock" />{note}{privacy && <> See our <Link href={ROUTES.privacy}>Privacy policy</Link>.</>}</p>}
      </form>
      <div className={`text-center py-6 px-2 ${done ? 'block animate-pop' : 'hidden'}`} role="status" tabIndex={-1} ref={okRef}>
        {done && (<>
          <span className="w-16 h-16 rounded-full bg-l100 text-l800 flex items-center justify-center mx-auto mb-4 [&_svg]:w-[30px] [&_svg]:h-[30px]"><Icon name="check" /></span>
          <h3 className={`${tw.h3s} !mb-2`}>{success.title}</h3>
          <p className={tw.sm}>{success.body.replace(/\{(\w+)\}/g, (_, k) => (k === 'name' ? (vals.name || '').trim().split(' ')[0] : (vals[k] || '').trim()))}</p>
        </>)}
      </div>
    </div>
  );
}

/** Shows one audience's panel, picked by the URL hash (#students, #institutions, #companies); the first key is the default.
 *  Other hashes (in-page anchors like #faq) leave the panel alone. Without JS the default panel renders. */
export function AudienceSwitch({ panels }: { panels: Record<string, ReactNode> }) {
  const keys = Object.keys(panels);
  const [k, setK] = useState(keys[0]);
  useEffect(() => {
    const read = () => { const h = location.hash.slice(1); if (keys.includes(h)) setK(h); else if (!h) setK(keys[0]); };
    // Lenis (smooth scroll) takes over #links and changes the URL without a hashchange event, so also act on the click itself.
    // Bubble phase on document: a click DragInHero cancels after a drag stops at React's root and never gets here.
    const click = (e: MouseEvent) => {
      const h = (e.target as Element).closest?.('a[href^="#"]')?.getAttribute('href')?.slice(1);
      if (!h || !keys.includes(h)) return;
      if (location.hash !== '#' + h) history.pushState(null, '', '#' + h);
      setK(h);
    };
    read();
    addEventListener('hashchange', read); addEventListener('popstate', read); document.addEventListener('click', click);
    return () => { removeEventListener('hashchange', read); removeEventListener('popstate', read); document.removeEventListener('click', click); };
  }, [keys.join()]); // eslint-disable-line react-hooks/exhaustive-deps -- keys is a fresh array each render
  // Motion.tsx only splits (and so un-hides) headings present at page load; globals.css hides the rest for 2.5s, so after a switch show them now
  const first = useRef(true);
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    document.querySelectorAll('[data-blur], main h1, main h2').forEach((el) => el.classList.add('is-split'));
  }, [k]);
  // keyed so a switch mounts a fresh panel: the panels are server-rendered markup, and patching one into another in place breaks wherever
  // Motion.tsx has already split a heading into word spans (the h1 kept the old audience's text)
  return <Fragment key={k}>{panels[k]}</Fragment>;
}

/** <svg> whose SMIL animations (<animate>) pause for reduced-motion users: CSS media queries can't stop SMIL. */
export function CalmSvg(props: React.SVGProps<SVGSVGElement>) {
  const ref = useRef<SVGSVGElement>(null);
  useEffect(() => { if (matchMedia('(prefers-reduced-motion: reduce)').matches) ref.current?.pauseAnimations(); }, []);
  return <svg ref={ref} {...props} />;
}

/** Decorative looping background video. Started from script, not autoPlay, so visitors with reduced motion keep the still poster. */
export function CalmVideo(props: React.VideoHTMLAttributes<HTMLVideoElement>) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => { if (!matchMedia('(prefers-reduced-motion: reduce)').matches) ref.current?.play().catch(() => { /* blocked (e.g. low-power mode): the poster stays */ }); }, []);
  return <video ref={ref} muted loop playsInline preload="none" aria-hidden="true" tabIndex={-1} {...props} />;
}

/** Lets its child (the hero audience switcher) be dragged anywhere inside the hero box (the <section>'s child), never past its edges.
 *  Mouse or pen: drag straight away. Touch: press and hold ~0.3s, then drag; a quick swipe still scrolls the page. A drag never counts as a click on a tab.
 *  Position is cosmetic, so there is no keyboard equivalent: the tabs themselves work by click, tap and keyboard wherever they sit.
 *  The offset is kept per hero for the session, so it stays put when the audience panel (and this component) remounts. */
export function DragInHero({ id, className = 'inline-flex', children }: { id: string; className?: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [drag, setDrag] = useState(false);
  const [vert, setVert] = useState(false); // tabs stacked in a column instead of a row
  const live = useRef(pos), moved = useRef(false), held = useRef(false);
  const key = `ctc-switcher-${id}`;
  // keep the switcher inside the hero: limits are worked out from where it would sit with no offset
  const place = (x: number, y: number) => {
    const el = ref.current, box = el?.closest('section > div'); // the rounded hero box, not the padded <section> around it
    if (el && box) {
      const r = el.getBoundingClientRect(), b = box.getBoundingClientRect(), nx = r.left - live.current.x, ny = r.top - live.current.y;
      x = Math.min(Math.max(x, b.left - nx), b.right - r.width - nx);
      y = Math.min(Math.max(y, b.top - ny), b.bottom - r.height - ny);
    }
    live.current = { x, y };
    setPos(live.current);
    try { localStorage.setItem(key, JSON.stringify(live.current)); } catch { /* private mode: position just isn't remembered */ }
  };
  useEffect(() => {
    // no clamping here: on a fresh mount the hero is still sizing (screens loading), and clamping then pulls the switcher back home
    try { const s = JSON.parse(localStorage.getItem(key) || 'null'); if (s) setPos((live.current = { x: +s.x || 0, y: +s.y || 0 })); } catch { /* bad or missing value: start at home */ }
    setVert(localStorage.getItem(key + '-vert') === '1');
    const el = ref.current;
    if (!el) return;
    // links and images inside would otherwise start the browser's own drag-and-drop (a ghost link), which swallows the pointer
    el.querySelectorAll('a, img').forEach((n) => ((n as HTMLElement).draggable = false));
    // once a touch hold has armed the drag, stop the page from scrolling under the finger (needs a non-passive listener)
    const tm = (e: TouchEvent) => { if (held.current) e.preventDefault(); };
    const cm = (e: Event) => { if (held.current || moved.current) e.preventDefault(); }; // long-press menu on links
    el.addEventListener('touchmove', tm, { passive: false }); el.addEventListener('contextmenu', cm);
    return () => { el.removeEventListener('touchmove', tm); el.removeEventListener('contextmenu', cm); };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps -- restore once on mount
  // the switcher changes shape when it flips, so pull it back inside the hero
  const flipped = useRef(false);
  useEffect(() => { if (flipped.current) place(live.current.x, live.current.y); flipped.current = true; }, [vert]); // eslint-disable-line react-hooks/exhaustive-deps
  const flip = () => setVert((v) => { try { localStorage.setItem(key + '-vert', v ? '0' : '1'); } catch { /* not remembered */ } return !v; });
  const start = (e: React.PointerEvent) => {
    if (e.button !== 0) return;
    const sx = e.clientX, sy = e.clientY, o = live.current, touch = e.pointerType === 'touch';
    moved.current = false; held.current = false;
    // touch: arm only after a still hold, so a swipe that starts here scrolls the page as usual
    const timer = touch ? setTimeout(() => { held.current = true; setDrag(true); navigator.vibrate?.(10); }, 300) : 0;
    const move = (ev: PointerEvent) => {
      const far = Math.hypot(ev.clientX - sx, ev.clientY - sy);
      if (touch && !held.current) { if (far > 8) up(); return; } // finger moved before the hold: it's a scroll
      if (!moved.current && far < 5) return; // small wobble is still a click
      moved.current = true; setDrag(true);
      place(o.x + ev.clientX - sx, o.y + ev.clientY - sy);
    };
    const up = () => {
      clearTimeout(timer); held.current = false; setDrag(false);
      removeEventListener('pointermove', move); removeEventListener('pointerup', up); removeEventListener('pointercancel', up);
    };
    addEventListener('pointermove', move); addEventListener('pointerup', up); addEventListener('pointercancel', up);
  };
  return (
    <div ref={ref} data-vert={vert || undefined} onPointerDown={start} onDragStart={(e) => e.preventDefault()}
      onClickCapture={(e) => { if (moved.current) { e.preventDefault(); e.stopPropagation(); moved.current = false; } }}
      className={`group/sw relative z-10 items-center gap-1 select-none [-webkit-touch-callout:none] transition-[filter] ${vert ? '[&_nav]:flex-col [&_nav]:items-stretch [&_nav]:gap-1 [&_nav_a]:justify-start' : ''} ${drag ? 'cursor-grabbing drop-shadow-[0_8px_16px_rgba(28,22,65,.18)]' : 'cursor-grab'} ${className}`}
      style={{ transform: `translate(${pos.x}px, ${pos.y}px)` }}>
      {children}
      {/* shown on hover or keyboard focus; always shown on touch screens, which have no hover */}
      <button type="button" onClick={flip} onPointerDown={(e) => e.stopPropagation()} aria-pressed={vert}
        aria-label={vert ? 'Show tabs in a row' : 'Stack tabs in a column'} title={vert ? 'Show tabs in a row' : 'Stack tabs in a column'}
        className="grid h-8 w-8 flex-none cursor-pointer place-items-center rounded-lg border border-line bg-white text-body opacity-0 shadow-sm transition-opacity hover:text-ink focus-visible:opacity-100 group-hover/sw:opacity-100 m:h-11 m:w-11 [@media(hover:none)]:opacity-100">
        <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true" className={`transition-transform ${vert ? 'rotate-90' : ''}`}>
          <path d="M2 8h12M5 5 2 8l3 3M11 5l3 3-3 3" />
        </svg>
      </button>
    </div>
  );
}

/** Draft-page copy you can click and type over to try wording. Kept in localStorage under `id`; Enter finishes, Escape puts the original back.
 *  Plain text only (no pasted formatting); nothing is written to the code or the CMS. */
export function Editable({ id, as = 'p', className = '', children, ...rest }: { id: string; as?: 'h1' | 'p' } & HTMLAttributes<HTMLElement>) {
  const ref = useRef<HTMLElement>(null), orig = useRef('');
  const key = 'ctc-edit-' + id;
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    orig.current = el.textContent || ''; // not innerText: that reads '' while the heading is still hidden for its entrance
    const saved = localStorage.getItem(key);
    if (saved !== null) el.textContent = saved; // flattens any SplitText word spans; the is-split class stays on the element
  }, [key]);
  const save = () => {
    const el = ref.current;
    if (!el) return;
    const t = (el.textContent || '').trim();
    if (!t || t === orig.current) { localStorage.removeItem(key); el.textContent = orig.current; } else localStorage.setItem(key, t);
  };
  return createElement(as, {
    ...rest, ref, contentEditable: 'plaintext-only', suppressContentEditableWarning: true, spellCheck: false, title: 'Click to edit',
    className: `${className} whitespace-pre-line cursor-text rounded-lg outline-dashed outline-2 outline-offset-4 outline-transparent hover:outline-current/25 focus:outline-current/50`,
    onBlur: save,
    onKeyDown: (e: React.KeyboardEvent<HTMLElement>) => {
      if (e.key === 'Enter') { e.preventDefault(); e.currentTarget.blur(); }
      if (e.key === 'Escape') { e.currentTarget.textContent = orig.current; e.currentTarget.blur(); }
    },
  }, children);
}
