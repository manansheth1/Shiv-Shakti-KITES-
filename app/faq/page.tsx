import type { Metadata } from 'next';
import Link from 'next/link';
import { whatsappLink } from '@/lib/shop-info';

export const metadata: Metadata = { title: 'Questions' };

export default function Page() {
  return (
    <main className="wrap simple-page prose">
      <span className="eyebrow">HELP</span>
      <h1>Common questions</h1>
      <h2>When are you open?</h2><p>The shop is open every day from 9 am to 10 pm. You can send online orders 24x7. We confirm each order on WhatsApp.</p>
      <h2>How do I order?</h2><p>Add products to your cart and send the list to us on WhatsApp. We reply with price, stock and delivery charges.</p>
      <h2>Can I pay online?</h2><p>Not on this website yet. Ask us about payment when we confirm your order.</p>
      <h2>Do you deliver outside Surendranagar?</h2><p>We deliver across India, subject to availability. Send us your PIN code to check.</p>
      <h2>Do you take bulk orders?</h2><p>Message us with the items and quantity you need.</p>
      <a className="btn-primary" href={whatsappLink('Hello Shiv Shakti Kites, I have a question.')} target="_blank" rel="noreferrer">Ask on WhatsApp</a>
    </main>
  );
}
