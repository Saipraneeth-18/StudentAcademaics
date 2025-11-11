
"use client";

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/use-auth';

export default function Home() {
  const router = useRouter();
  const { loggedIn, loading } = useAuth();

  useEffect(() => {
    if (!loading) {
      if (loggedIn) {
        router.replace('/dashboard');
      } else {
        router.replace('/login');
      }
    }
  }, [loading, loggedIn, router]);

  return (
      <div className="flex h-screen items-center justify-center">
        Loading...
      </div>
  );
}
