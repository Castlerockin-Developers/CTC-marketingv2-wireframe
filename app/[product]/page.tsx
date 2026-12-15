import { notFound } from 'next/navigation';
import { Cards, Hero, Page } from '@/components/blocks';
import { PRODUCTS } from '@/content/products';
import { EMAIL } from '@/content/site';
import { ROUTES } from '@/content/routes';

export const dynamicParams = false;
export const generateStaticParams = () => PRODUCTS.map((p) => ({ product: p.slug }));
const find = (slug: string) => PRODUCTS.find((p) => p.slug === slug);

export async function generateMetadata({ params }: { params: Promise<{ product: string }> }) {
  const p = find((await params).product);
  return p ? { title: { absolute: p.title }, description: p.desc, alternates: { canonical: ROUTES.product(p.slug) } } : {};
}

export default async function Product({ params }: { params: Promise<{ product: string }> }) {
  const p = find((await params).product);
  if (!p) notFound();
  const mail = `mailto:${EMAIL}?subject=${encodeURIComponent(p.cta)}`;
  return (
    <Page sticky={null} band={{ h: p.cta, p: 'Tell us who you are and we will write to you when it is ready.', cta: [p.cta, mail] }}>
      <Hero crumb={[['Home', ROUTES.home], [p.name]]} eyebrow={p.slug === 'trust-center' ? undefined : `For ${p.who.toLowerCase()} · Coming soon`} h1={p.h1} sub={p.sub} cta={[p.cta, mail]} />
      <Cards h={p.slug === 'trust-center' ? 'Policies' : 'What it will do'} items={p.cards.map((c) => ({ t: c.t, b: c.b }))} />
    </Page>
  );
}
