'use client';
import { useEffect, useState } from 'react';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { products as demo, type Product } from '@/lib/products';

// Shows the admin's products. Demo items appear only while there are none.
export function useProducts() {
  const [items, setItems] = useState<Product[]>(db ? [] : demo);
  const [loading, setLoading] = useState(Boolean(db));
  useEffect(() => {
    if (!db) return;
    getDocs(collection(db, 'products'))
      .then(snap => setItems(snap.empty ? demo : snap.docs.map(d => ({ ...(d.data() as Product), id: d.id, slug: d.id }))))
      .catch(() => setItems(demo))
      .finally(() => setLoading(false));
  }, []);
  return { products: items, loading };
}

export const priceText = (p: Product) => (!p.demo && p.price > 0 ? `₹${p.price}` : 'Ask price');
