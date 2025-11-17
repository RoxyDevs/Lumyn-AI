'use client';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { useAuth, useFirestore, useUser } from '@/firebase';
import { User, signOut } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { useEffect, useState } from 'react';
import { Gem } from 'lucide-react';

interface HeaderProps {
    user: User
}

type UserProfile = {
    coins: number;
    trialEndsAt: string;
}

export function Header({ user }: HeaderProps) {
  const auth = useAuth();
  const firestore = useFirestore();
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);

  useEffect(() => {
    if (user && firestore) {
      const userRef = doc(firestore, 'users', user.uid);
      getDoc(userRef).then(docSnap => {
        if (docSnap.exists()) {
          setUserProfile(docSnap.data() as UserProfile);
        }
      });
    }
  }, [user, firestore]);

  const handleLogout = async () => {
    if (auth) {
      await signOut(auth);
    }
  };
  
  const getInitials = (name?: string | null) => {
    if (!name) return 'U';
    return name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
  }

  const isTrialActive = userProfile && new Date(userProfile.trialEndsAt) > new Date();

  return (
    <header className="flex h-16 items-center justify-end gap-4 border-b bg-card px-6">
        <div className='flex items-center gap-2 font-semibold text-primary'>
            <Gem className='h-5 w-5'/>
            <span>{userProfile?.coins ?? 0}</span>
        </div>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" className="relative h-10 w-10 rounded-full">
            <Avatar>
              <AvatarImage src={user.photoURL || ''} alt={user.displayName || 'User'} />
              <AvatarFallback>{getInitials(user.displayName)}</AvatarFallback>
            </Avatar>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuLabel>
            <div className="font-normal">
              <p className="font-semibold">{user.displayName}</p>
              <p className="text-sm text-muted-foreground">{user.email}</p>
            </div>
          </DropdownMenuLabel>
          <DropdownMenuSeparator />
          {isTrialActive && (
             <DropdownMenuItem disabled>
                Trial ends in {Math.ceil((new Date(userProfile.trialEndsAt).getTime() - new Date().getTime()) / (1000 * 3600 * 24))} days
            </DropdownMenuItem>
          )}
          <DropdownMenuItem onClick={() => alert('Navigate to pricing page!')}>
            Get more coins
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem onClick={handleLogout}>Log out</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </header>
  );
}
