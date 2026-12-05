'use client';
import { useEffect, useState, type FormEvent } from 'react';
import Link from 'next/link';
import {
  createUserWithEmailAndPassword, signInWithEmailAndPassword, signInWithPopup, GoogleAuthProvider,
  sendPasswordResetEmail, sendEmailVerification, signOut,
} from 'firebase/auth';
import { collection, doc, getDoc, getDocs, query, setDoc, where } from 'firebase/firestore';
import { auth, db } from '@/lib/firebase';
import { useAuth } from '@/lib/use-auth';
import { newestFirst, orderDate, type Order } from '@/lib/orders';

function friendly(err: unknown) {
  const code = (err as { code?: string }).code ?? '';
  if (code.includes('invalid-credential')) return 'Email or password is not correct.';
  if (code.includes('email-already-in-use')) return 'This email already has an account. Sign in instead.';
  if (code.includes('weak-password')) return 'Use a longer password (at least 6 characters).';
  return 'Something went wrong. Please try again.';
}

function SignIn() {
  const [register, setRegister] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  async function run(action: () => Promise<unknown>, done = '') {
    setMessage('');
    try { await action(); setMessage(done); } catch (err) { setMessage(friendly(err)); }
  }
  function submit(e: FormEvent) {
    e.preventDefault();
    if (!auth) return;
    const a = auth;
    run(async () => {
      if (register) await sendEmailVerification((await createUserWithEmailAndPassword(a, email, password)).user);
      else await signInWithEmailAndPassword(a, email, password);
    });
  }

  return (
    <>
      <h1>{register ? 'Create your account' : 'Sign in'}</h1>
      <form className="form-card" onSubmit={submit}>
        <label>Email address<input type="email" required value={email} onChange={e => setEmail(e.target.value)} /></label>
        <label>Password<input type="password" minLength={6} required value={password} onChange={e => setPassword(e.target.value)} /></label>
        <button className="btn-primary full">{register ? 'Create account' : 'Sign in'}</button>
        <button type="button" className="btn-secondary" onClick={() => auth && run(() => signInWithPopup(auth!, new GoogleAuthProvider()))}>Continue with Google</button>
        {!register && <button type="button" className="text-link" onClick={() => email ? run(() => sendPasswordResetEmail(auth!, email), 'If this email has an account, a reset link has been sent.') : setMessage('Type your email first.')}>Forgot password?</button>}
        {message && <p className="form-message" role="status">{message}</p>}
      </form>
      <button className="text-link" onClick={() => { setRegister(!register); setMessage(''); }}>{register ? 'Already registered? Sign in' : 'New here? Create an account'}</button>
    </>
  );
}

function Profile() {
  const { user, isAdmin } = useAuth();
  const [profile, setProfile] = useState({ name: '', phone: '', address: '' });
  const [orders, setOrders] = useState<Order[]>([]);
  const [message, setMessage] = useState('');
  const uid = user?.uid;

  useEffect(() => {
    if (!db || !uid) return;
    getDoc(doc(db, 'users', uid)).then(s => { if (s.exists()) setProfile(p => ({ ...p, ...s.data() })); }).catch(() => setMessage('Could not load your details.'));
    getDocs(query(collection(db, 'orders'), where('userId', '==', uid)))
      .then(s => setOrders(s.docs.map(d => ({ ...(d.data() as Order), id: d.id })).sort(newestFirst)))
      .catch(() => setMessage('Could not load your orders.'));
  }, [uid]);

  async function save(e: FormEvent) {
    e.preventDefault();
    if (!db || !user) return;
    try {
      await setDoc(doc(db, 'users', user.uid), { name: profile.name, phone: profile.phone, address: profile.address, email: user.email ?? '' });
      setMessage('Saved.');
    } catch { setMessage('Could not save.'); }
  }

  return (
    <>
      <h1>My account</h1>
      <p className="muted">{user?.email}</p>
      {user && !user.emailVerified && (
        <div className="notice">Check your inbox and open the verification link, then sign in again. <button className="text-link" onClick={() => sendEmailVerification(user).then(() => setMessage('Verification email sent.'), () => setMessage('Please wait a while and try again.'))}>Send link again</button></div>
      )}
      {isAdmin && <p><Link className="btn-primary" href="/admin">Open admin page</Link></p>}
      <form className="form-card" onSubmit={save}>
        <label>Name<input maxLength={100} value={profile.name} onChange={e => setProfile({ ...profile, name: e.target.value })} /></label>
        <label>Mobile number<input type="tel" maxLength={20} value={profile.phone} onChange={e => setProfile({ ...profile, phone: e.target.value })} /></label>
        <label>Delivery address<textarea rows={3} maxLength={500} value={profile.address} onChange={e => setProfile({ ...profile, address: e.target.value })} /></label>
        <button className="btn-primary">Save details</button>
        {message && <p className="form-message" role="status">{message}</p>}
      </form>
      <h2>My orders</h2>
      {orders.length === 0 && <p className="muted">No saved orders yet.</p>}
      {orders.map(o => <div className="admin-tile order" key={o.id}><b>{o.status.toUpperCase()}</b><small>{orderDate(o)}</small><span>{o.items.map(i => `${i.name} × ${i.qty}`).join(', ')}</span></div>)}
      <button className="btn-secondary" onClick={() => auth && signOut(auth)}>Sign out</button>
    </>
  );
}

export default function Account() {
  const { user, loading } = useAuth();
  return (
    <main className="wrap simple-page narrow">
      {!auth ? <><h1>My account</h1><p className="notice">Customer sign-in is not switched on yet.</p></> : loading ? <p>Loading…</p> : user ? <Profile /> : <SignIn />}
    </main>
  );
}
