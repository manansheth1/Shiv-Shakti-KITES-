'use client';
import { useState } from 'react';
import { addToCart } from '@/lib/cart';

export function AddButton({ id, className, label = 'Add +' }: { id: string; className?: string; label?: string }) {
  const [added, setAdded] = useState(false);
  return (
    <button type="button" className={className} onClick={() => { addToCart(id); setAdded(true); setTimeout(() => setAdded(false), 1200); }}>
      {added ? 'Added ✓' : label}
    </button>
  );
}
