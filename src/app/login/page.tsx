
'use client';

import { useEffect, useState, useRef } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  GoogleAuthProvider,
  signInWithPopup,
  RecaptchaVerifier,
  signInWithPhoneNumber,
  ConfirmationResult,
  User
} from 'firebase/auth';
import { doc, setDoc, serverTimestamp, getDoc } from 'firebase/firestore';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useAuth, useFirestore, useUser } from '@/firebase';
import { Logo } from '@/components/lumyn/icons';
import { useToast } from '@/hooks/use-toast';

export default function LoginPage() {
  const auth = useAuth();
  const firestore = useFirestore();
  const { user, loading } = useUser();
  const router = useRouter();
  const { toast } = useToast();
  
  const [isClient, setIsClient] = useState(false);
  const [agreed, setAgreed] = useState(false);
  const [tab, setTab] = useState('email');

  // Phone auth state
  const [phoneNumber, setPhoneNumber] = useState('');
  const [verificationCode, setVerificationCode] = useState('');
  const [confirmationResult, setConfirmationResult] = useState<ConfirmationResult | null>(null);
  const [verifying, setVerifying] = useState(false);
  const [sending, setSending] = useState(false);
  
  // We use a ref for recaptchaVerifier so it persists across renders
  const recaptchaVerifierRef = useRef<RecaptchaVerifier | null>(null);
  const recaptchaContainerRef = useRef<HTMLDivElement>(null);


  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    if (isClient && !loading && user) {
      router.replace('/studio');
    }
  }, [user, loading, router, isClient]);

  const createUserProfile = async (firebaseUser: User) => {
    if (!firestore) return;
    const userRef = doc(firestore, 'users', firebaseUser.uid);
    const userDoc = await getDoc(userRef);

    if (!userDoc.exists()) {
      // Creator account gets lifetime premium access
      if (firebaseUser.email === 'roxdev2023@gmail.com') {
        await setDoc(userRef, {
          uid: firebaseUser.uid,
          email: firebaseUser.email,
          phoneNumber: firebaseUser.phoneNumber,
          displayName: firebaseUser.displayName,
          photoURL: firebaseUser.photoURL,
          createdAt: serverTimestamp(),
          trialEndsAt: new Date('9999-12-31T23:59:59Z').toISOString(), // Lifetime access
          coins: 999999, // Effectively unlimited coins
        });
      } else {
        // Standard user gets a 3-day trial
        const trialDays = 3;
        const trialEndsAt = new Date();
        trialEndsAt.setDate(trialEndsAt.getDate() + trialDays);

        await setDoc(userRef, {
          uid: firebaseUser.uid,
          email: firebaseUser.email,
          phoneNumber: firebaseUser.phoneNumber,
          displayName: firebaseUser.displayName,
          photoURL: firebaseUser.photoURL,
          createdAt: serverTimestamp(),
          trialEndsAt: trialEndsAt.toISOString(),
          coins: 100,
        });
      }
    }
    router.push('/studio');
  };

  const handleGoogleSignIn = async () => {
    if (!auth) return;
    const provider = new GoogleAuthProvider();
    try {
      const result = await signInWithPopup(auth, provider);
      await createUserProfile(result.user);
    } catch (error: any) {
       if (error.code !== 'auth/cancelled-popup-request') {
        console.error('Error signing in with Google: ', error);
        toast({
          variant: 'destructive',
          title: 'Sign-in Failed',
          description: error.message || 'An unknown error occurred.',
        });
      }
    }
  };

  const handleSendCode = async () => {
    if (!auth || !phoneNumber || !recaptchaContainerRef.current) return;
    
    setSending(true);

    try {
      // Initialize RecaptchaVerifier only when needed
      if (!recaptchaVerifierRef.current) {
        recaptchaVerifierRef.current = new RecaptchaVerifier(auth, recaptchaContainerRef.current, {
          'size': 'invisible',
          'callback': () => {
            // This callback is called when reCAPTCHA is solved.
          }
        });
      }

      const verifier = recaptchaVerifierRef.current;
      const result = await signInWithPhoneNumber(auth, phoneNumber, verifier);
      setConfirmationResult(result);
      setVerifying(true);
      toast({ title: 'Verification code sent!' });
    } catch (error: any) {
      console.error("Error sending verification code", error);
      toast({
        variant: 'destructive',
        title: 'Failed to Send Code',
        description: error.message || 'Please check the phone number and try again.',
      });
      // Reset reCAPTCHA if it fails, allowing a retry
      recaptchaVerifierRef.current?.clear();
    } finally {
      setSending(false);
    }
  };

  const handleVerifyCode = async () => {
    if (!confirmationResult || !verificationCode) return;
    try {
      const result = await confirmationResult.confirm(verificationCode);
      await createUserProfile(result.user);
    } catch (error: any) {
      console.error("Error verifying code", error);
      toast({
        variant: 'destructive',
        title: 'Verification Failed',
        description: error.message || 'The code is incorrect. Please try again.',
      });
    }
  };

  if (!isClient || loading || user) {
    return null;
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-background">
      <div ref={recaptchaContainerRef} id="recaptcha-container"></div>
      <Card className="w-full max-w-sm">
        <CardHeader className="text-center">
          <div className="flex justify-center mb-4"><Logo /></div>
          <CardTitle>Welcome to Lumyn AI</CardTitle>
          <CardDescription>Sign in or create an account</CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs value={tab} onValueChange={setTab} className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="email">Email</TabsTrigger>
              <TabsTrigger value="phone">Phone</TabsTrigger>
            </TabsList>
            <TabsContent value="email" className="space-y-4 pt-4">
              <Button className="w-full" onClick={handleGoogleSignIn} disabled={!agreed}>
                <svg className="mr-2 h-4 w-4" aria-hidden="true" focusable="false" data-prefix="fab" data-icon="google" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 488 512"><path fill="currentColor" d="M488 261.8C488 403.3 391.1 504 248 504 110.8 504 0 393.2 0 256S110.8 8 248 8c66.8 0 126 21.2 173.3 54.1L365.6 128C339.4 106.1 297.8 90.6 248 90.6c-94.5 0-171.4 78.4-171.4 175.4s76.9 175.4 171.4 175.4c97.9 0 159.3-71.1 164.7-108.6H248v-85.3h236.1c2.3 12.7 3.9 26.9 3.9 41.4z"></path></svg>
                Sign in with Google
              </Button>
            </TabsContent>
            <TabsContent value="phone" className="space-y-4 pt-4">
              {!verifying ? (
                <div className="space-y-2">
                  <Input 
                    type="tel" 
                    placeholder="+1 123 456 7890" 
                    value={phoneNumber} 
                    onChange={(e) => setPhoneNumber(e.target.value)} 
                  />
                  <Button className="w-full" onClick={handleSendCode} disabled={!agreed || sending || phoneNumber.length < 10}>
                    {sending ? 'Sending...' : 'Send Verification Code'}
                  </Button>
                </div>
              ) : (
                <div className="space-y-2">
                  <Input 
                    type="text" 
                    placeholder="Enter verification code" 
                    value={verificationCode} 
                    onChange={(e) => setVerificationCode(e.target.value)} 
                  />
                  <Button className="w-full" onClick={handleVerifyCode} disabled={verificationCode.length < 6}>
                    Verify & Sign In
                  </Button>
                </div>
              )}
            </TabsContent>
          </Tabs>

          <div className="flex items-center space-x-2 mt-4">
            <Checkbox id="terms" checked={agreed} onCheckedChange={(checked) => setAgreed(checked as boolean)} />
            <label htmlFor="terms" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
              I agree to the{' '}
              <Link href="/terms" className="underline">Terms</Link> & <Link href="/privacy" className="underline">Policy</Link>.
            </label>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
