import type { Metadata } from 'next';
import { Shop } from '@/components/shop';

export const metadata: Metadata = { title: 'Shop' };

export default function Page() {
  return <main><Shop /></main>;
}
