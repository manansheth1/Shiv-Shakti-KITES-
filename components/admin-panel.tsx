'use client';
import { useCallback, useEffect, useState, type ChangeEvent, type FormEvent } from 'react';
import Link from 'next/link';
import { addDoc, collection, deleteDoc, doc, getDocs, setDoc, updateDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { useAuth } from '@/lib/use-auth';
import { categories, type Product } from '@/lib/products';
import { newestFirst, orderDate, statuses, type Order } from '@/lib/orders';

type Customer = { id: string; name?: string; phone?: string; email?: string; address?: string };
const blank = { name: '', category: categories[1], price: 0, unit: 'piece', description: '', stockLabel: 'In stock', image: '' };

// Makes the photo small enough to keep in the database.
async function shrink(file: File) {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, 700 / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#fff';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  return canvas.toDataURL('image/jpeg', 0.75);
}

function Dashboard() {
  const [tab, setTab] = useState<'orders' | 'products' | 'customers'>('orders');
  const [orders, setOrders] = useState<Order[]>([]);
  const [items, setItems] = useState<Product[]>([]);
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [form, setForm] = useState(blank);
  const [editing, setEditing] = useState('');
  const [message, setMessage] = useState('');

  const load = useCallback(async () => {
    if (!db) return;
    try {
      const [o, p, c] = await Promise.all(['orders', 'products', 'users'].map(n => getDocs(collection(db!, n))));
      setOrders(o.docs.map(d => ({ ...(d.data() as Order), id: d.id })).sort(newestFirst));
      setItems(p.docs.map(d => ({ ...(d.data() as Product), id: d.id })));
      setCustomers(c.docs.map(d => ({ ...(d.data() as Customer), id: d.id })));
    } catch { setMessage('Could not load data. Check that the database rules are published.'); }
  }, []);
  useEffect(() => { load(); }, [load]);

  async function run(action: () => Promise<unknown>, done: string) {
    try { await action(); setMessage(done); await load(); } catch { setMessage('That did not work. Please try again.'); }
  }

  async function photo(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    try { const image = await shrink(file); setForm(f => ({ ...f, image })); }
    catch { setMessage('Could not read this photo. Use a JPG or PNG.'); }
  }

  function save(e: FormEvent) {
    e.preventDefault();
    if (!db) return;
    const data = { ...form, color: '#fff0ec', emoji: '🪁' };
    run(async () => {
      if (editing) await setDoc(doc(db!, 'products', editing), data);
      else await addDoc(collection(db!, 'products'), data);
      setForm(blank); setEditing('');
    }, 'Product saved.');
  }

  return (
    <>
      <div className="chips">
        {(['orders', 'products', 'customers'] as const).map(t => <button key={t} className={tab === t ? 'chip active' : 'chip'} onClick={() => setTab(t)}>{t} ({t === 'orders' ? orders.length : t === 'products' ? items.length : customers.length})</button>)}
        <button className="chip" onClick={load}>Refresh</button>
      </div>
      {message && <p className="form-message" role="status">{message}</p>}

      {tab === 'orders' && (orders.length === 0 ? <p className="muted">No saved orders yet. Also check WhatsApp.</p> : orders.map(o => (
        <div className="admin-tile order" key={o.id}>
          <b>{o.name} · <a href={`tel:${o.phone}`}>{o.phone}</a></b>
          <small>{orderDate(o)} · {o.email}</small>
          <span>{o.items.map(i => `${i.name} × ${i.qty}`).join(', ')}</span>
          <label>Status <select value={o.status} onChange={e => run(() => updateDoc(doc(db!, 'orders', o.id), { status: e.target.value }), 'Status updated.')}>{statuses.map(s => <option key={s}>{s}</option>)}</select></label>
        </div>
      )))}

      {tab === 'products' && (
        <>
          <form className="form-card" onSubmit={save}>
            <b>{editing ? 'Edit product' : 'Add product'}</b>
            <label>Name<input required maxLength={100} value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} /></label>
            <label>Category<select value={form.category} onChange={e => setForm({ ...form, category: e.target.value })}>{categories.slice(1).map(c => <option key={c}>{c}</option>)}</select></label>
            <label>Price in ₹ (0 shows &quot;Ask price&quot;)<input type="number" min={0} step="any" required value={form.price} onChange={e => setForm({ ...form, price: Number(e.target.value) })} /></label>
            <label>Unit (piece, pack of 5)<input required maxLength={40} value={form.unit} onChange={e => setForm({ ...form, unit: e.target.value })} /></label>
            <label>Stock<select value={form.stockLabel} onChange={e => setForm({ ...form, stockLabel: e.target.value })}><option>In stock</option><option>Out of stock</option><option>Confirm stock</option></select></label>
            <label>Description<textarea rows={3} maxLength={600} value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} /></label>
            <label>Photo<input type="file" accept="image/*" onChange={photo} /></label>
            {form.image && <img src={form.image} alt="Preview" width={120} />}
            <button className="btn-primary">Save product</button>
            {editing && <button type="button" className="text-link" onClick={() => { setForm(blank); setEditing(''); }}>Cancel edit</button>}
          </form>
          {items.map(p => (
            <div className="cart-row" key={p.id}>
              <div className="cart-name"><b>{p.name}</b><small>₹{p.price} · {p.unit} · {p.stockLabel}</small></div>
              <button className="text-link" onClick={() => { setEditing(p.id); setForm({ name: p.name, category: p.category, price: p.price, unit: p.unit, description: p.description, stockLabel: p.stockLabel ?? 'In stock', image: p.image ?? '' }); window.scrollTo(0, 0); }}>Edit</button>
              <button className="text-link" onClick={() => window.confirm(`Delete ${p.name}?`) && run(() => deleteDoc(doc(db!, 'products', p.id)), 'Product deleted.')}>Delete</button>
            </div>
          ))}
        </>
      )}

      {tab === 'customers' && customers.map(c => <div className="admin-tile order" key={c.id}><b>{c.name || 'No name'}</b><span>{c.phone}</span><small>{c.email}</small><small>{c.address}</small></div>)}
    </>
  );
}

export function AdminPanel() {
  const { user, loading, isAdmin } = useAuth();
  return (
    <main className="wrap simple-page narrow">
      <span className="eyebrow">STORE MANAGEMENT</span>
      <h1>Admin</h1>
      {!db ? <p className="notice">Admin is not switched on yet. Add the Firebase settings first.</p>
        : loading ? <p>Loading…</p>
        : isAdmin ? <Dashboard />
        : <><p>{user ? 'This account is not the verified shop owner account.' : 'Sign in with the shop owner account.'}</p><Link className="btn-primary" href="/account">Go to sign in</Link></>}
    </main>
  );
}
