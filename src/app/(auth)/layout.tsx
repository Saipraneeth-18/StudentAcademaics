
"use client";

import { useAuth } from "@/hooks/use-auth";
import { useRouter } from "next/navigation";
import React from "react";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { loggedIn, loading } = useAuth();
  const router = useRouter();

  React.useEffect(() => {
    if (!loading && loggedIn) {
      router.push('/dashboard');
    }
  }, [loggedIn, loading, router]);

  if (loading || loggedIn) {
    return (
      <div className="flex h-screen items-center justify-center">
        Loading...
      </div>
    );
  }
  
  return <>{children}</>;
}
