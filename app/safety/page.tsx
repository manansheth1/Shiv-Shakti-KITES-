import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = { title: 'Kite safety' };

export default function Page() {
  return (
    <main className="wrap simple-page prose">
      <span className="eyebrow">FLY WITH CARE</span>
      <h1>Kite safety</h1>
      <ul>
        <li>Do not use Chinese, nylon or glass-coated manja. It can badly hurt people and birds. Follow local rules.</li>
        <li>Fly away from electric wires. Never pull a kite off a wire or a pole.</li>
        <li>On a terrace, watch the edge and do not walk backwards.</li>
        <li>Do not run onto roads to catch a falling kite.</li>
        <li>Children should fly with an adult nearby.</li>
        <li>If you find an injured bird, contact a local bird rescue or vet quickly.</li>
      </ul>
    </main>
  );
}
