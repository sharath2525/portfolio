import type { MetadataRoute } from 'next';
import { siteUrl } from './site-config';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteUrl,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 1,
    },
    { url: new URL('/certificates', siteUrl).href },
    { url: new URL('/projects', siteUrl).href },
    { url: new URL('/hackathon', siteUrl).href },
  ];
}
