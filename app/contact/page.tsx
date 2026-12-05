import type { Metadata } from 'next';
import { shop, whatsappLink } from '@/lib/shop-info';
import { EnquiryForm } from '@/components/enquiry-form';

export const metadata: Metadata = { title: 'Contact' };

export default function Contact() {
  return (
    <main className="wrap simple-page">
      <span className="eyebrow">HERE TO HELP</span>
      <h1>Contact Shiv Shakti Kites</h1>
      <p className="muted">Contact the shop for the current catalogue, prices, stock and delivery.</p>
      <div className="contact-grid">
        <div className="admin-tile"><b>Call us</b><p>{shop.phones.map(n => <a key={n} href={`tel:+91${n}`} style={{ display: 'block' }}>{n}</a>)}</p></div>
        <div className="admin-tile"><b>Email</b><p><a href={`mailto:${shop.email}`}>{shop.email}</a></p></div>
        <div className="admin-tile"><b>Visit our store</b><p>{shop.address}</p><p>{shop.hours}<br />{shop.onlineOrders}</p><a className="text-link" href={shop.mapUrl} target="_blank" rel="noreferrer">Open on Google ↗</a></div>
      </div>
      <EnquiryForm />
      <a className="btn-secondary" href={whatsappLink('Hello Shiv Shakti Kites')} target="_blank" rel="noreferrer">Chat on WhatsApp ↗</a>
    </main>
  );
}
