import type { Timestamp } from 'firebase/firestore';

export type Order = {
  id: string; userId: string; email: string; name: string; phone: string;
  items: { name: string; qty: number }[]; status: string; createdAt?: Timestamp;
};
export const statuses = ['new', 'confirmed', 'packed', 'sent', 'delivered', 'cancelled'];
export const newestFirst = (a: Order, b: Order) => (b.createdAt?.seconds ?? 0) - (a.createdAt?.seconds ?? 0);
export const orderDate = (o: Order) => o.createdAt ? o.createdAt.toDate().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }) : '';
