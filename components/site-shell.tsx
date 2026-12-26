'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { shop } from '@/lib/shop-info';
import { readCart } from '@/lib/cart';
import { firebaseConfigured } from '@/lib/firebase';
import { IconCart, IconGrid, IconHome, IconPhone } from './graphics';

export function SiteHeader() {
  const [count, setCount] = useState(0);
  useEffect(() => {
    const sync = () => setCount(readCart().reduce((n, x) => n + x.qty, 0));
    sync();
    window.addEventListener('storage', sync);
    window.addEventListener('ssk-cart-change', sync);
    return () => { window.removeEventListener('storage', sync); window.removeEventListener('ssk-cart-change', sync); };
  }, []);
  return (
    <>
      <div className="topline">Uttarayan 2027 collection · Delivery across India, subject to availability</div>
      <div className="header-shell"><header className="header wrap">
        <Link href="/" className="brand"><img className="brand-logo" src="/logo.png" alt="" width={58} height={58} /><span>SHIV SHAKTI <small>KITES · SURENDRANAGAR</small></span></Link>
        <form className="search" action="/shop" role="search"><input name="q" aria-label="Search products" placeholder="Search kites, bags, toys" /><button>Search</button></form>
        <nav aria-label="Main">
          <Link href="/">Home</Link><Link href="/shop">Shop</Link><Link href="/about">About</Link>
          <Link href="/guides">Kite guides</Link><Link href="/safety">Safety</Link><Link href="/faq">FAQ</Link><Link href="/contact">Contact</Link>
        </nav>
        <div className="head-actions">
          {firebaseConfigured && <Link className="admin-link" href="/account">Account</Link>}
          <Link className="cart-link" href="/cart"><IconCart /> Cart <b>{count}</b></Link>
        </div>
      </header></div>
      <nav className="bottom-bar" aria-label="Quick"><Link href="/"><IconHome />Home</Link><Link href="/shop"><IconGrid />Shop</Link>{firebaseConfigured && <Link href="/account">Account</Link>}<Link href="/contact"><IconPhone />Contact</Link><Link href="/cart"><IconCart />Cart ({count})</Link></nav>
    </>
  );
}

export function SiteFooter() {
  return (
    <footer className="footer">
      <div className="wrap footer-grid">
        <div><img src="/logo.png" alt="Shiv Shakti Kites logo" width={120} height={120} /><div className="brand footer-brand">SHIV SHAKTI KITES</div><p>Colourful skies. Happy celebrations.</p><p className="muted">An independent Surendranagar kite and festival store.</p></div>
        <div><b>Visit our shop</b><p>{shop.address}</p><p>{shop.hours}<br />{shop.onlineOrders}</p></div>
        <div><b>Contact</b><p>{shop.phones.map(n => <span key={n}><a href={`tel:+91${n}`}>{n}</a><br /></span>)}<a href={`mailto:${shop.email}`}>{shop.email}</a></p></div>
      </div>
      <nav className="wrap footer-links" aria-label="Help">
        <Link href="/about">About</Link><Link href="/guides">Kite guides</Link><Link href="/safety">Kite safety</Link><Link href="/faq">FAQ</Link><Link href="/track-order">Track order</Link><Link href="/delivery-returns">Delivery and returns</Link>
        <Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link>
      </nav>
      <div className="wrap footer-bottom">© 2027 Shiv Shakti Kites · Online payment is not available. Orders are confirmed on WhatsApp.</div>
    </footer>
  );
}
