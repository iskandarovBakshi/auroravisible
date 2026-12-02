import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/features/seo/jsonLd';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      // Link prefetch payloads. Googlebot rendered them by the thousand
      // (85% of crawl requests) without needing them to index the HTML.
      disallow: ['/*?_rsc=', '/*&_rsc='],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
