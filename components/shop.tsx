'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { categories } from '@/lib/products';
import { useProducts, priceText } from '@/lib/use-products';
import { AddButton } from './add-button';
import { ProductArt } from './product-art';

export function Shop() {
  const { products, loading } = useProducts();
  const [category, setCategory] = useState('All');
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState('featured');
  useEffect(() => {
    const u = new URLSearchParams(window.location.search);
    setQuery(u.get('q') || '');
    const c = u.get('category');
    if (c && categories.includes(c)) setCategory(c);
  }, []);
  const shown = products
    .filter(p => (category === 'All' || p.category === category) && `${p.name} ${p.category}`.toLowerCase().includes(query.toLowerCase()))
    .sort((a, b) => (sort === 'name' ? a.name.localeCompare(b.name) : 0));
  return (
    <section id="shop" className="shop-section wrap">
      <div className="section-head">
        <div><span className="eyebrow">THE FESTIVAL EDIT</span><h2>Find your festive favourites</h2><p>Browse the collection and ask us to confirm current prices and availability.</p></div>
        <label className="sort">Sort by <select value={sort} onChange={e => setSort(e.target.value)}><option value="featured">Featured</option><option value="name">Name: A to Z</option></select></label>
      </div>
      <div className="shop-tools">
        <input aria-label="Search products" placeholder="Search kites, bags, accessories…" value={query} onChange={e => setQuery(e.target.value)} />
        <div className="chips">{categories.map(c => <button key={c} className={category === c ? 'chip active' : 'chip'} onClick={() => setCategory(c)}>{c}</button>)}</div>
      </div>
      <div className="product-grid">
        {shown.map(p => (
          <article className="product-card" key={p.id}>
            <Link href={`/products/${p.slug}`} className="product-art" style={{ background: p.color }}><ProductArt p={p} />{p.badge && <i>{p.badge}</i>}{p.demo && <small>DEMO IMAGE</small>}</Link>
            <div className="product-info">
              <small className="muted">{p.category}</small>
              <Link href={`/products/${p.slug}`}><h3>{p.name}</h3></Link>
              <div className="price-row"><b>{priceText(p)}</b><span> · {p.unit}</span></div>
              <div className="card-bottom"><span className="demo-tag">{p.demo ? 'Demo item' : p.stockLabel || 'Confirm stock'}</span><AddButton id={p.id} /></div>
            </div>
          </article>
        ))}
      </div>
      {shown.length === 0 && <div className="empty">{loading ? 'Loading products…' : 'No matching products. Try another search.'}</div>}
    </section>
  );
}
