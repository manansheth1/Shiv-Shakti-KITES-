'use client';
import Link from 'next/link';
import { useProducts, priceText } from '@/lib/use-products';
import { whatsappLink } from '@/lib/shop-info';
import { AddButton } from './add-button';
import { ProductArt } from './product-art';

export function ProductDetail({ slug }: { slug: string }) {
  const { products, loading } = useProducts();
  const p = products.find(x => x.slug === slug);
  if (!p) return <main className="wrap simple-page"><h1>{loading ? 'Loading…' : 'Product not found'}</h1><Link className="text-link" href="/shop">Back to shop</Link></main>;
  return (
    <main className="wrap detail-page">
      <Link href="/shop" className="back-link">← Back to collection</Link>
      <div className="detail-grid">
        <div className="detail-art" style={{ background: p.color }}><ProductArt p={p} />{p.demo && <small>PRODUCT PHOTO COMING SOON</small>}</div>
        <div className="detail-copy">
          <span className="eyebrow">{p.category}</span>
          <h1>{p.name}</h1>
          <div className="detail-price">{priceText(p)} <small>per {p.unit}</small></div>
          <p>{p.description}</p>
          <p className="muted">Please contact the shop to confirm the current price, stock and delivery options.</p>
          <div className="hero-ctas">
            <AddButton id={p.id} className="btn-primary" label="Add to cart" />
            <a className="btn-secondary" href={whatsappLink(`Hello Shiv Shakti Kites, is the ${p.name} available? Please share the price.`)} target="_blank" rel="noreferrer">Ask about availability ↗</a>
          </div>
        </div>
      </div>
    </main>
  );
}
