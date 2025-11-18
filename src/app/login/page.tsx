'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { GoogleAuthProvider, signInWithPopup } from 'firebase/auth';
import { doc, setDoc, serverTimestamp, getDoc } from 'firebase/firestore';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useAuth, useFirestore, useUser } from '@/firebase';
import { Logo } from '@/components/lumyn/icons';

export default function LoginPage() {
  const auth = useAuth();
  const firestore = useFirestore();
  const { user, loading } = useUser();
  const router = useRouter();
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    if (isClient && !loading && user) {
      router.replace('/studio');
    }
  }, [user, loading, router, isClient]);

  const handleSignIn = async () => {
    if (!auth || !firestore) return;

    const provider = new GoogleAuthProvider();
    try {
      const result = await signInWithPopup(auth, provider);
      const user = result.user;

      if (user) {
        const userRef = doc(firestore, 'users', user.uid);
        const userDoc = await getDoc(userRef);

        if (!userDoc.exists()) {
          // New user, create profile and set trial
          const trialDays = 3;
          const trialEndsAt = new Date();
          trialEndsAt.setDate(trialEndsAt.getDate() + trialDays);

          await setDoc(userRef, {
            uid: user.uid,
            email: user.email,
            displayName: user.displayName,
            photoURL: user.photoURL,
            createdAt: serverTimestamp(),
            trialEndsAt: trialEndsAt.toISOString(),
            coins: 100, // Initial coins for trial
          });
        }
        // User already exists, just log them in.
        router.push('/studio');
      }
    } catch (error: any) {
      if (error.code === 'auth/cancelled-popup-request') {
        // User closed the popup, this is not a critical error.
        console.log('Sign-in popup closed by user.');
      } else {
        console.error('Error signing in with Google: ', error);
      }
    }
  };
  
  if (!isClient || loading || user) {
    // While loading or if user is already logged in, don't render the login form.
    // This prevents hydration errors and content flashing.
    return null;
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-background">
      <Card className="w-full max-w-sm">
        <CardHeader className="text-center">
          <div className="flex justify-center mb-4">
            <Logo />
          </div>
          <CardTitle>Welcome to Lumyn AI</CardTitle>
          <CardDescription>Sign in to start creating</CardDescription>
        </CardHeader>
        <CardContent>
          <Button className="w-full" onClick={handleSignIn}>
            <svg className="mr-2 h-4 w-4" aria-hidden="true" focusable="false" data-prefix="fab" data-icon="google" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 488 512"><path fill="currentColor" d="M488 261.8C488 403.3 391.1 504 248 504 110.8 504 0 393.2 0 256S110.8 8 248 8c66.8 0 126 21.2 173.3 54.1L365.6 128C339.4 106.1 297.8 90.6 248 90.6c-94.5 0-171.4 78.4-171.4 175.4s76.9 175.4 171.4 175.4c97.9 0 159.3-71.1 164.7-108.6H248v-85.3h236.1c2.3 12.7 3.9 26.9 3.9 41.4z"></path></svg>
            Sign in with Google
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
