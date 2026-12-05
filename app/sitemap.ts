import type { MetadataRoute } from 'next';
import { products } from '@/lib/products';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';
  const pages = ['', '/shop', '/about', '/guides', '/safety', '/faq', '/contact', '/delivery-returns', '/privacy', '/terms'];
  return [...pages, ...products.map(p => `/products/${p.slug}`)].map(path => ({ url: base + path }));
}
