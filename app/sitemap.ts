import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';
  const pages = ['', '/shop', '/about', '/guides', '/safety', '/faq', '/contact', '/delivery-returns', '/privacy', '/terms'];
  return pages.map(path => ({ url: base + path }));
}
