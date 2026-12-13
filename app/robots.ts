import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/components/site/content';

// Everything is open to every crawler, search and AI alike.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
