'use client';
import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { db, firebaseConfigured } from '@/lib/firebase';
import { useAuth } from '@/lib/use-auth';

export function SaveOrder({ items }: { items: { name: string; qty: number }[] }) {
  const { user } = useAuth();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);
  if (!firebaseConfigured) return null;
  if (!user) return <p><Link className="text-link" href="/account">Sign in to save this order and see its status</Link></p>;

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (!db || !user || busy) return;
    setBusy(true);
    try {
      await addDoc(collection(db, 'orders'), { userId: user.uid, email: user.email ?? '', name, phone, items, status: 'new', createdAt: serverTimestamp() });
      setMessage('Order request saved. Now also send it on WhatsApp.');
    } catch { setMessage('Could not save. Please send it on WhatsApp.'); }
    setBusy(false);
  }

  return (
    <form className="stack" onSubmit={submit}>
      <input aria-label="Your name" placeholder="Your name" required maxLength={100} value={name} onChange={e => setName(e.target.value)} />
      <input aria-label="Mobile number" placeholder="Mobile number" type="tel" required pattern="[0-9+ ]{10,15}" value={phone} onChange={e => setPhone(e.target.value)} />
      <button className="btn-secondary" disabled={busy}>Save order request</button>
      {message && <p className="form-message" role="status">{message}</p>}
    </form>
  );
}
