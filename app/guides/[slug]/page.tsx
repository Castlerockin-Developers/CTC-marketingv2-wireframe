import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Article } from '@/components/Article';
import { getGuides } from '@/lib/cms';

// Guide articles, all from Sanity.
export const dynamicParams = false;
export async function generateStaticParams() {
  const slugs = (await getGuides()).posts.map((p) => ({ slug: p.slug }));
  // static export refuses an empty list; when the CMS fallback has no guides, one placeholder path renders the 404 page
  return slugs.length ? slugs : [{ slug: 'none' }];
}

type P = { params: Promise<{ slug: string }> };
const find = async (slug: string) => (await getGuides()).posts.find((p) => p.slug === slug);

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const p = await find((await params).slug);
  return p ? { title: { absolute: p.seoTitle }, description: p.desc, alternates: { canonical: `/guides/${p.slug}/` }, openGraph: { type: 'article', title: p.title, description: p.desc, ...(p.cover && { images: [p.cover.src] }) } } : {};
}

export default async function Guide({ params }: P) {
  const p = await find((await params).slug);
  if (!p) notFound();
  const { body, ...rest } = p;
  return <Article {...rest} related={(await getGuides()).cards}>{body}</Article>;
}
