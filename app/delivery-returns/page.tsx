import type { Metadata } from 'next';
import Link from 'next/link';
import { shop } from '@/lib/shop-info';

export const metadata: Metadata = { title: 'Delivery and returns' };

export default function Page() {
  return (
    <main className="wrap simple-page prose">
      <span className="eyebrow">BEFORE YOU ORDER</span>
      <h1>Delivery and returns</h1>
      <h2>Delivery</h2><p>Delivery depends on your location and stock. Charges and expected time are confirmed on WhatsApp before you pay.</p>
      <h2>Damaged or wrong items</h2><p>Kites are delicate. Check your parcel when it arrives and send us photos as soon as possible if something is damaged or wrong.</p>
      <h2>Returns and refunds</h2><p>Please ask for the return and refund terms for your items before you confirm the order.</p>
      <p>Contact: {shop.phones.join(', ')} · {shop.email}</p>
    </main>
  );
}
