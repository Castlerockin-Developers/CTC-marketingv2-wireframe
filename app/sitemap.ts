import type { MetadataRoute } from 'next';
import { COMPANIES, POST_SLUG, SITE_URL } from '@/content/site';
import { COURSE_LIST } from '@/content/courses';
import { POSTS } from '@/content/guides';
import { PRODUCTS } from '@/content/products';
import { ROUTES as R } from '@/content/routes';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  // every indexable page; thank-you pages are noindex and stay out
  const paths = [R.home, R.students, R.prep, ...COMPANIES.map((c) => R.company(c.slug)), R.companyGame('capgemini'), R.companyPseudocode('capgemini'), R.gameAptitude,
    R.mockTests, R.ctcScore, R.aptitude, R.coding, R.resumeBuilder, R.aiInterviewer, R.courses, ...COURSE_LIST.map((c) => R.course(c.slug)),
    R.pricing, R.download, R.releases,
    R.colleges, R.proctoredExams, R.placementTraining, R.readinessAnalytics, R.demo, R.caseStudies,
    R.about, R.contact, R.faq, R.docs, R.guides, R.guide(POST_SLUG), ...POSTS.map((p) => R.guide(p.slug)), R.privacy, R.terms, R.refund, ...PRODUCTS.map((p) => R.product(p.slug))];
  return paths.map((p) => ({ url: SITE_URL + p, lastModified: new Date('2026-11-26') }));
}
