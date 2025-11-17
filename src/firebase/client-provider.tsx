'use client';

import { FirebaseProvider, initializeFirebase } from './';
import React, { useState, useEffect } from 'react';
import { getFirebaseConfig } from './config';

let firebaseApp: ReturnType<typeof initializeFirebase> | null = null;

export function FirebaseClientProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [initialized, setInitialized] = useState(false);
  const firebaseConfig = getFirebaseConfig();

  useEffect(() => {
    if (!firebaseConfig) {
      return;
    }
    if (!firebaseApp) {
      firebaseApp = initializeFirebase(firebaseConfig);
    }
    setInitialized(true);
  }, [firebaseConfig]);

  if (!initialized || !firebaseApp) {
    // You can return a loading state here if needed
    return <div className="flex items-center justify-center min-h-screen">Loading Firebase...</div>;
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
