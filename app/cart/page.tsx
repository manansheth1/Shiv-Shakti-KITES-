'use client';

import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import { useProducts } from '@/lib/use-products';
import { ProductArt } from '@/components/product-art';
import { SaveOrder } from '@/components/save-order';
import { whatsappLink } from '@/lib/shop-info';
import { readCart, writeCart, type CartItem } from '@/lib/cart';

export default function Cart() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [ready, setReady] = useState(false);
  const { products, loading } = useProducts();

  useEffect(() => {
    setCart(readCart());
    setReady(true);
  }, []);

  function save(next: CartItem[]) {
    setCart(next);
    writeCart(next);
  }

  function update(id: string, qty: number) {
    save(cart.map(item => item.id === id ? { ...item, qty } : item).filter(item => item.qty > 0));
  }

  const lines = useMemo(() => cart.flatMap(item => {
    const product = products.find(p => p.id === item.id);
    return product ? [{ ...item, product }] : [];
  }), [cart, products]);

  const message = [
    'Hello Shiv Shakti Kites, I would like to enquire about these products:',
    ...lines.map(item => `• ${item.product.name} — Qty: ${item.qty}`),
    '',
    'Please confirm current price, availability and delivery charges.'
  ].join('\n');
  const whatsappUrl = whatsappLink(message);

  if (!ready || loading) return <main className="wrap simple-page"><h1>Shopping cart</h1><p className="muted">Loading your cart…</p></main>;

  return (
    <main className="wrap simple-page">
      <span className="eyebrow">YOUR BAG</span>
      <h1>Shopping cart</h1>
      <div className="notice">
        <b>Price and stock confirmation:</b> The website does not take online payments. Send your selected items to the shop on WhatsApp to confirm actual prices, stock and delivery.
      </div>
      {lines.length === 0 ? (
        <div className="empty">Your cart is empty. <p><Link className="text-link" href="/shop">Browse the collection →</Link></p></div>
      ) : (
        <div className="cart-layout">
          <div>
            {lines.map(item => (
              <div className="cart-row" key={item.id}>
                <span className="cart-emoji" style={{ background: item.product.color }}><ProductArt p={item.product} /></span>
                <div className="cart-name"><b>{item.product.name}</b><small>{item.product.category} · Price to be confirmed</small></div>
                <div className="qty">
                  <button aria-label={`Decrease ${item.product.name} quantity`} onClick={() => update(item.id, item.qty - 1)}>−</button>
                  {item.qty}
                  <button aria-label={`Increase ${item.product.name} quantity`} onClick={() => update(item.id, item.qty + 1)}>+</button>
                </div>
                <button className="text-link" onClick={() => update(item.id, 0)}>Remove</button>
              </div>
            ))}
          </div>
          <aside className="summary">
            <h3>Enquiry summary</h3>
            <p>Selected products <b>{lines.length}</b></p>
            <p>Total quantity <b>{lines.reduce((sum, item) => sum + item.qty, 0)}</b></p>
            <hr />
            <p className="total">Final price <b>Confirmed on WhatsApp</b></p>
            <a className="btn-primary full" href={whatsappUrl} target="_blank" rel="noreferrer">Enquire on WhatsApp ↗</a>
            <SaveOrder items={lines.map(l => ({ name: l.product.name, qty: l.qty }))} />
            <small>No order or payment is placed until the shop confirms your enquiry.</small>
          </aside>
        </div>
      )}
    </main>
  );
}
