'use client';

import { FirebaseProvider, initializeFirebase } from './';
import React, { useMemo } from 'react';
import { firebaseConfig } from './config';

export function FirebaseClientProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const firebaseApp = useMemo(() => {
    if (!firebaseConfig.apiKey) {
      console.warn('[FIREBASE] Missing Firebase config. Some features may not work.');
      return null;
    }
    return initializeFirebase(firebaseConfig);
  }, []);

  if (!firebaseApp) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-background">
        <p>Configuring Firebase... Please set up your .env.local file.</p>
      </div>
    );
  }
  
  return (
    <FirebaseProvider
      firebaseApp={firebaseApp.firebaseApp}
      auth={firebaseApp.auth}
      firestore={firebaseApp.firestore}
    >
      {children}
    </FirebaseProvider>
  );
}
