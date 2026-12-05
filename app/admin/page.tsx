import type { Metadata } from 'next';
import { AdminPanel } from '@/components/admin-panel';

export const metadata: Metadata = { title: 'Admin', robots: { index: false } };

export default function Admin() {
  return <AdminPanel />;
}
