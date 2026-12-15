import Link from 'next/link';
import { cache } from 'react';
import { PortableText, type PortableTextComponents } from '@portabletext/react';
import { sanityList } from './sanity';
import { SIGNUP_URL, FAQS, GUIDES, type Faq, type Guide } from '@/content/site';
import { CONTESTS, NOVA, RELEASES, type Contest, type Release } from '@/content/dummy';
import { POSTS, type Post } from '@/content/guides';

// Content from Sanity (guides, contests, release notes, FAQs), mapped into the shapes the pages already use.
// Each getter falls back to content/ when Sanity is not configured or has no documents of that type.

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
type Span = { _type: string; text?: string };
type Block = { _type: string; style?: string; children?: Span[] };
type GuideDoc = {
  slug: string; title: string; seoTitle?: string; summary?: string; category?: string; readMinutes?: number; cover?: string; alt: string;
  updated: string; comingSoon?: boolean; body?: Block[]; cta?: { heading?: string; text?: string; buttonLabel?: string; buttonUrl?: string }; faq: { question: string; answer: string }[];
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
  },
};

/** Sanity guide document → the card shown in lists and, if written, the full article. Exported for tests. */
export function fromGuideDoc(d: GuideDoc): { card: Guide; post?: Post } {
  const read = `${d.readMinutes ?? 5} min read`, cat = d.category ?? 'Guides', desc = d.summary ?? '';
  const card: Guide = { slug: d.slug, title: d.title, summary: desc, cat, read, alt: d.alt, planned: d.comingSoon || !d.body?.length, cover: d.cover && `${d.cover}?w=800&auto=format` };
  if (card.planned) return { card };
  const body = d.body!;
  const toc: [string, string][] = body.filter((b) => b._type === 'block' && b.style === 'h2').map((b) => [anchor(text(b)), text(b)]);
  const c = d.cta ?? {};
  return {
    card,
    post: {
      slug: d.slug, title: d.title, seoTitle: d.seoTitle || d.title, desc, cat, read, updated: d.updated.slice(0, 10),
      cover: d.cover ? { src: `${d.cover}?w=1600&auto=format`, alt: d.alt } : undefined,
      toc: [...toc, ['faq', 'Frequently asked questions']],
      faq: d.faq.map((f): Faq => [f.question, f.answer]),
      cta: { h: c.heading || 'Start practicing free', p: c.text || 'Free to start, no credit card.', btn: [c.buttonLabel || 'Start practicing free', safeHref(c.buttonUrl || SIGNUP_URL)] },
      body: <PortableText value={body as never} components={pt} />,
    },
  };
}

/**
 * Guide cards and written articles. Sanity guides come first (newest first); a local guide stays listed
 * until Sanity has a guide with the same slug, so the articles written in content/guides.tsx are not lost.
 */
export const getGuides = cache(async (): Promise<{ cards: Guide[]; posts: Post[] }> => {
  const docs = (await sanityList(`*[_type == "guide" && defined(slug.current) && defined(title)] | order(coalesce(updatedAt, _updatedAt) desc) {
    "slug": slug.current, title, seoTitle, summary, category, readMinutes, "cover": cover.asset->url, "alt": coalesce(cover.alt, title),
    "updated": coalesce(updatedAt, _updatedAt), comingSoon, cta, "faq": coalesce(faq[defined(question) && defined(answer)]{ question, answer }, []),
    body[]{ ..., _type == "image" => { "url": asset->url, alt } }
  }`)) as GuideDoc[] | null;
  const cms = (docs ?? []).map(fromGuideDoc);
  const has = new Set(cms.map((g) => g.card.slug));
  return {
    cards: [...cms.map((g) => g.card), ...GUIDES.filter((g) => !has.has(g.slug))],
    posts: [...cms.flatMap((g) => (g.post ? [g.post] : [])), ...POSTS.filter((p) => !has.has(p.slug))],
  };
});
