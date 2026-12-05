import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = { title: 'Kite guides' };

export default function Guides() {
  return (
    <main className="wrap simple-page prose">
      <span className="eyebrow">LEARN</span>
      <h1>Kite guides</h1>
      <h2>Choosing a kite</h2><p>Beginners and children usually find a small or medium kite easier to handle. Larger kites pull harder and need more space.</p>
      <h2>Before flying</h2><p>Check the paper or plastic for tears and make sure the sticks are not cracked. Choose an open place away from wires and roads.</p>
      <h2>Getting it up</h2><p>Stand with your back to the wind. Ask a friend to hold the kite a short distance away and let go as you pull the thread gently.</p>
      <h2>Storing kites</h2><p>Keep kites flat in a dry place, ideally in a kite bag.</p>
      <p><Link className="text-link" href="/safety">Read kite safety tips</Link></p>
      <Link className="btn-primary" href="/shop">Shop kites</Link>
    </main>
  );
}
