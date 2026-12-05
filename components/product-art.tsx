import type { Product } from '@/lib/products';

export function ProductArt({ p }: { p: Product }) {
  return p.image ? <img className="product-photo" src={p.image} alt={p.name} /> : <span>{p.emoji}</span>;
}
