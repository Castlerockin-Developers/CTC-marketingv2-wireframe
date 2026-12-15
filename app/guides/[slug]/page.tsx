import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Article } from '@/components/Article';
import { getGuides } from '@/lib/cms';
import { POST_SLUG } from '@/content/site';

// Guide articles from Sanity, plus the ones still written in content/guides.tsx (the first guide keeps its own page at its own path).
export const dynamicParams = false;
export const generateStaticParams = async () => (await getGuides()).posts.filter((p) => p.slug !== POST_SLUG).map((p) => ({ slug: p.slug }));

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
