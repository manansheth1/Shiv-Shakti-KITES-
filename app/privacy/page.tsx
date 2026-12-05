import type { Metadata } from 'next';
import Link from 'next/link';
import { shop } from '@/lib/shop-info';

export const metadata: Metadata = { title: 'Privacy' };

export default function Page() {
  return (
    <main className="wrap simple-page prose">
      <span className="eyebrow">YOUR INFORMATION</span>
      <h1>Privacy</h1>
      <h2>Cart</h2><p>Your cart is saved in your own browser. It is not sent to us until you send the WhatsApp message.</p>
      <h2>Messages</h2><p>When you contact us by WhatsApp, phone or email, we receive the details you share and use them to answer you and handle your order.</p>
      <h2>Accounts and orders</h2><p>If you create an account, your email, the details you save and your order requests are stored in Google Firebase. The shop owner can see them to handle your orders.</p>
      <h2>Chat assistant</h2><p>Questions typed in the chat are sent to our website server to prepare a reply. When AI replies are turned on, they are also sent to Anthropic, the AI provider. Do not type private details.</p>
      <h2>Google reviews</h2><p>Reviews and photos shown from Google are loaded from Google services under Google's privacy policy.</p>
      <h2>Other services</h2><p>This site uses Google Fonts and links to WhatsApp and Google. Those services and our hosting provider have their own privacy policies. If customer accounts are turned on, sign-in is handled by Google Firebase.</p>
      <h2>Your choice</h2><p>To ask us to delete your details, email {shop.email}.</p>
    </main>
  );
}
