'use client';

import { useEffect, useState } from 'react';
import type { User } from 'firebase/auth';

import { useAuth } from '../';

export function useUser() {
  const auth = useAuth();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!auth) {
      // Auth service might not be initialized yet.
      // The provider will re-render when it is.
      setLoading(true);
      return;
    }

    const unsubscribe = auth.onAuthStateChanged((user) => {
      setUser(user);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [auth]);

  return { user, loading };
}
