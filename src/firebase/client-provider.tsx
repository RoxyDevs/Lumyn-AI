'use client';

import { FirebaseProvider, initializeFirebase } from './';
import React, from 'react';
import { getFirebaseConfig } from './config';

let firebaseApp: ReturnType<typeof initializeFirebase> | null = null;
const firebaseConfig = getFirebaseConfig();

if (firebaseConfig && !firebaseApp) {
  firebaseApp = initializeFirebase(firebaseConfig);
}

export function FirebaseClientProvider({
  children,
}: {
  children: React.ReactNode;
}) {

  if (!firebaseApp) {
    return <div className="flex items-center justify-center min-h-screen">Configuring Firebase... Please set up your .env.local file.</div>;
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
