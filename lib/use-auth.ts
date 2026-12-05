'use client';
import { useEffect, useState } from 'react';
import { onAuthStateChanged, type User } from 'firebase/auth';
import { auth } from '@/lib/firebase';

// Must match the email in firestore.rules. The database rules are the real protection.
export const ADMIN_EMAIL = 'shivshaktikites@gmail.com';

export function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(Boolean(auth));
  useEffect(() => {
    if (!auth) return;
    return onAuthStateChanged(auth, u => { setUser(u); setLoading(false); });
  }, []);
  return { user, loading, isAdmin: user?.email === ADMIN_EMAIL && user.emailVerified };
}
