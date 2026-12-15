import type { MetadataRoute } from 'next';
import { ROUTES } from '@/content/routes';
import { SITE_URL } from '@/content/site';

export const dynamic = 'force-static';

export default function robots(): MetadataRoute.Robots {
  return { rules: [{ userAgent: '*', allow: ROUTES.home, disallow: ROUTES.styleguide }], sitemap: `${SITE_URL}/sitemap.xml` };
}
