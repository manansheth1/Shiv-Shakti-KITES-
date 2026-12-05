import type { Metadata } from 'next';
import Link from 'next/link';
import { shop } from '@/lib/shop-info';

export const metadata: Metadata = { title: 'Terms' };

export default function Page() {
  return (
    <main className="wrap simple-page prose">
      <span className="eyebrow">USING THIS WEBSITE</span>
      <h1>Terms</h1>
      <p>This website is a catalogue and enquiry service. Adding an item to the cart or sending a message does not confirm an order.</p>
      <p>Prices, stock, product details and delivery are confirmed by the shop. Product pictures may differ from the actual item.</p>
      <p>Fly kites safely and follow local laws and festival guidelines.</p>
      <p>Questions: {shop.email}</p>
    </main>
  );
}
