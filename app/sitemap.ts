import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/components/site/content';

// One page. The site is static, so the build date is the date it last changed.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_URL,
      lastModified: new Date(),
      images: [`${SITE_URL}/images/me/portrait.webp`],
    },
  ];
}
