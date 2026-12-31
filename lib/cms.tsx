import Link from 'next/link';
import { cache } from 'react';
import { PortableText, type PortableTextComponents } from '@portabletext/react';
import { sanityList, strictCms } from './sanity';
import { SIGNUP_URL, FAQS, type Faq, type Guide } from '@/content/site';
import { CONTESTS, NOVA, RELEASES, type Contest, type Release } from '@/content/dummy';
import { CtaBox, type ArticleProps, type Author } from '@/components/Article';
import { tw } from '@/components/tw';

// Content from Sanity (guides, contests, release notes, FAQs), mapped into the shapes the pages already use.
// Contests, releases and FAQs fall back to content/ when Sanity is not configured; guides live only in Sanity.

/* ---------- Dates: everything is shown in IST ---------- */
const IST = { timeZone: 'Asia/Kolkata' } as const;
/** '2026-12-14' or a full ISO time → '14 Dec 2026' (IST). */
export const fmtDate = (d: string) => new Date(d.length === 10 ? `${d}T12:00:00+05:30` : d).toLocaleDateString('en-GB', { ...IST, day: 'numeric', month: 'short', year: 'numeric' });
/** ISO time → '7:00 pm' (IST). */
export const fmtTime = (iso: string) => new Date(iso).toLocaleTimeString('en-IN', { ...IST, hour: 'numeric', minute: '2-digit', hour12: true }).toLowerCase();

/* ---------- Release notes ---------- */
export const getReleases = cache(async (): Promise<Release[]> => {
  const docs = await sanityList(`*[_type == "release" && defined(version) && defined(date)] | order(date desc) {
    "v": version, date, "summary": coalesce(summary, ""), "students": coalesce(students, []), "colleges": coalesce(colleges, []), "fixes": coalesce(fixes, [])
  }`);
  return (docs as Release[] | null) ?? RELEASES;
});

/* ---------- FAQs: one Sanity document per group; a group missing in Sanity keeps its local list ---------- */
export const getFaqs = cache(async (): Promise<typeof FAQS> => {
  const docs = (await sanityList(`*[_type == "faqGroup" && defined(group)] { group, "items": items[defined(question) && defined(answer)] { question, answer } }`)) as { group: string; items: { question: string; answer: string }[] | null }[] | null;
  const out = { ...FAQS };
  for (const d of docs ?? []) if (d.group in out) out[d.group as keyof typeof FAQS] = (d.items ?? []).map((i): Faq => [i.question, i.answer]);
  return out;
});

/* ---------- Contests ---------- */
export const getContests = cache(async (): Promise<Contest[]> => {
  const docs = (await sanityList(`*[_type == "contest" && defined(slug.current) && defined(startsAt)] | order(startsAt desc) {
    "slug": slug.current, name, startsAt, "minutes": coalesce(minutes, 90), deadline, resultsOn, format, eligibility, languages, eliteRanks, growthRanks,
    "banner": banner.asset->url, "bannerAlt": coalesce(banner.alt, name),
    "results": coalesce(results[]{ rank, participant, college, points }, []), "faq": coalesce(faq[defined(question) && defined(answer)]{ question, answer }, [])
  }`)) as (Omit<Contest, 'results' | 'faq'> & { results: { rank?: number; participant?: string; college?: string; points?: number }[]; faq: { question: string; answer: string }[] })[] | null;
  if (!docs) return [...CONTESTS].sort((a, b) => b.startsAt.localeCompare(a.startsAt));
  return docs.map((d) => ({
    ...d, deadline: d.deadline ?? d.startsAt.slice(0, 10), resultsOn: d.resultsOn ?? d.startsAt.slice(0, 10),
    // fields an editor left empty fall back to the standard contest rules instead of rendering "undefined"
    format: d.format ?? NOVA.format, eligibility: d.eligibility ?? NOVA.eligibility, languages: d.languages ?? NOVA.languages,
    eliteRanks: d.eliteRanks ?? NOVA.eliteRanks, growthRanks: d.growthRanks ?? NOVA.growthRanks,
    banner: d.banner && `${d.banner}?w=1200&auto=format`,
    results: d.results.map((r) => [String(r.rank ?? ''), r.participant ?? '', r.college ?? '', String(r.points ?? '')]),
    faq: d.faq.map((f): Faq => [f.question, f.answer]),
  }));
});

/** Code Nova 3 in the display shape the contest pages use, plus the latest past contest that has results. */
export const getContest = cache(async (slug = 'code-nova-3') => {
  const all = await getContests();
  const c = all.find((x) => x.slug === slug);
  // fail the build: falling back to another contest would publish its date and rules under this contest's name and .ics UID
  if (!c) throw new Error(`Sanity has no contest with slug "${slug}"; restore it or update the contest pages.`);
  const last = all.find((x) => x !== c && x.results.length);
  return {
    ...c, iso: c.startsAt, date: fmtDate(c.startsAt), time: fmtTime(c.startsAt), duration: `${c.minutes} minutes`,
    deadline: fmtDate(c.deadline), results: fmtDate(c.resultsOn), lastName: last?.name ?? '', lastResults: last?.results ?? [],
  };
});

/** Contests split by the build time: the static site updates its "upcoming" state on each rebuild. */
export async function contestState() {
  const all = await getContests(); // newest first
  const now = Date.now();
  const upcoming = all.filter((c) => new Date(c.startsAt).getTime() > now).reverse(); // soonest first
  const lastResults = all.find((c) => new Date(c.startsAt).getTime() <= now && c.results.length);
  return { all, upcoming, next: upcoming[0], lastResults };
}

/* ---------- Guides ---------- */
export type Post = Omit<ArticleProps, 'children'> & { seoTitle: string; body: React.ReactNode };
type Span = { _type: string; text?: string };
type Block = { _type: string; style?: string; children?: Span[] };
type Cta = { heading?: string; text?: string; buttonLabel?: string; buttonUrl?: string };
type GuideDoc = {
  slug: string; title: string; seoTitle?: string; summary?: string; category?: string; readMinutes?: number; cover?: string; alt: string;
  updated: string; comingSoon?: boolean; featured?: boolean; author?: Author; body?: Block[]; cta?: Cta; faq: { question: string; answer: string }[];
};

const text = (b: Block) => (b.children ?? []).map((c) => c.text ?? '').join('');
/** Heading text → anchor id, e.g. 'What is a proctored exam?' → 'what-is-a-proctored-exam'. */
export const anchor = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
// Editors type links: allow site paths, http(s) and mailto only (blocks javascript: and similar).
const safeHref = (h: string) => (/^(\/|#|https?:\/\/|mailto:)/.test(h) ? h : '#');

const pt: PortableTextComponents = {
  block: { h2: ({ children, value }) => <h2 id={anchor(text(value as Block))}>{children}</h2> },
  marks: {
    link: ({ children, value }) => {
      const href = safeHref(String(value?.href ?? ''));
      return href.startsWith('/') ? <Link href={href}>{children}</Link> : <a href={href} {...(href.startsWith('http') && { target: '_blank', rel: 'noopener noreferrer' })}>{children}</a>;
    },
  },
  types: {
    // eslint-disable-next-line @next/next/no-img-element -- static export; Sanity's CDN sizes the image
    image: ({ value }) => (value?.url ? <img src={`${value.url}?w=1400&auto=format`} alt={value.alt ?? ''} loading="lazy" decoding="async" /> : null),
    table: ({ value }: { value: { caption?: string; rows?: { _key: string; label: string; text: string }[] } }) => (
      <div className={tw.tablebox}><table className={tw.dtable}>{value.caption && <caption className={tw.sr}>{value.caption}</caption>}<tbody>
        {(value.rows ?? []).map((r) => <tr key={r._key}><th scope="row" className={tw.mono} style={{ color: 'var(--act-h)' }}>{r.label}</th><td>{r.text}</td></tr>)}
      </tbody></table></div>
    ),
  },
};

/** Guide CTA fields with the site defaults filled in. */
const ctaOf = (c: Cta = {}): ArticleProps['cta'] => ({ h: c.heading || 'Start practicing free', p: c.text || 'Free to start, no credit card.', btn: [c.buttonLabel || 'Start practicing free', safeHref(c.buttonUrl || SIGNUP_URL)] });

/** Sanity guide document → the card shown in lists and, if written, the full article. Exported for tests. */
export function fromGuideDoc(d: GuideDoc): { card: Guide; post?: Post } {
  const read = `${d.readMinutes ?? 5} min read`, cat = d.category ?? 'Guides', desc = d.summary ?? '';
  const card: Guide = { slug: d.slug, title: d.title, summary: desc, cat, read, alt: d.alt, planned: d.comingSoon || !d.body?.length, featured: d.featured, cover: d.cover && `${d.cover}?w=800&auto=format` };
  if (card.planned) return { card };
  const body = d.body!;
  const toc: [string, string][] = body.filter((b) => b._type === 'block' && b.style === 'h2').map((b) => [anchor(text(b)), text(b)]);
  const cta = ctaOf(d.cta);
  // an in-body CTA box falls back field by field to this guide's own CTA
  const ctaBox = ({ value }: { value: Cta }) => <CtaBox h={value.heading || cta.h} p={value.text || cta.p} btn={[value.buttonLabel || cta.btn[0], value.buttonUrl ? safeHref(value.buttonUrl) : cta.btn[1]]} />;
  return {
    card,
    post: {
      slug: d.slug, title: d.title, seoTitle: d.seoTitle || d.title, desc, cat, read, updated: d.updated.slice(0, 10),
      cover: d.cover ? { src: `${d.cover}?w=1600&auto=format`, alt: d.alt } : undefined,
      toc: [...toc, ['faq', 'Frequently asked questions']],
      faq: d.faq.map((f): Faq => [f.question, f.answer]),
      cta, author: d.author ?? undefined,
      body: <PortableText value={body as never} components={{ ...pt, types: { ...pt.types, ctaBox } }} />,
    },
  };
}

/** Guide cards and written articles from Sanity, newest first. Fails the build when there are none, rather than shipping an empty /guides/. */
export const getGuides = cache(async (): Promise<{ cards: Guide[]; posts: Post[] }> => {
  const docs = (await sanityList(`*[_type == "guide" && defined(slug.current) && defined(title)] | order(coalesce(updatedAt, _updatedAt) desc) {
    "slug": slug.current, title, seoTitle, summary, category, readMinutes, "cover": cover.asset->url, "alt": coalesce(cover.alt, title),
    "updated": coalesce(updatedAt, _updatedAt), comingSoon, featured, "author": author->{ name, role, bio, linkedin, "photo": photo.asset->url }, cta, "faq": coalesce(faq[defined(question) && defined(answer)]{ question, answer }, []),
    body[]{ ..., _type == "image" => { "url": asset->url, alt } }
  }`)) as GuideDoc[] | null;
  if (!docs) {
    const msg = 'Sanity has no guides or could not be reached. Run scripts/sanity-import-guides.ts or add guides in the Studio.';
    if (strictCms) throw new Error(msg);
    console.warn(`[sanity] ${msg} Showing an empty guide list.`);
    return { cards: [], posts: [] };
  }
  const all = docs.map(fromGuideDoc);
  return { cards: all.map((g) => g.card), posts: all.flatMap((g) => (g.post ? [g.post] : [])) };
});
