import type { Metadata } from 'next';
import Link from 'next/link';
import { shop } from '@/lib/shop-info';

export const metadata: Metadata = { title: 'About us' };

export default function Page() {
  return (
    <main className="wrap simple-page prose">
      <span className="eyebrow">ROOTED IN SURENDRANAGAR</span>
      <h1>About Shiv Shakti Kites</h1>
      <p>Shiv Shakti Kites is an independent kite and festival store in Surendranagar, Gujarat.</p>
      <p>Browse our collection of kites, bags and festival accessories, then contact us to confirm price, stock and delivery.</p>
      <h2>Visit the shop</h2>
      <p>{shop.address}</p>
      <p>{shop.hours}. {shop.onlineOrders}.</p>
      <p><a className="text-link" href={shop.mapUrl} target="_blank" rel="noreferrer">Find us on Google ↗</a></p>
      <Link className="btn-primary" href="/shop">See the collection</Link>
    </main>
  );
}
