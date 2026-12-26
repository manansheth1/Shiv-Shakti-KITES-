import type { Product } from '@/lib/products';
import { BagArt, GiftArt, KiteArt, KitArt } from './graphics';

export function ProductArt({ p }: { p: Product }) {
  if (p.image) return <img className="product-photo" src={p.image} alt={p.name} />;
  const seed = p.id.split('').reduce((n, ch) => n + ch.charCodeAt(0), 0);
  switch (p.category) {
    case 'Kite Bags': return <BagArt />;
    case 'Kite-Making Kits': return <KitArt />;
    case 'Festival Accessories & Toys': return <GiftArt />;
    case 'LED Decorative': return <KiteArt seed={seed} glow />;
    case 'Designer & Fancy': return <KiteArt seed={seed} fancy />;
    default: return <KiteArt seed={seed} />;
  }
}
