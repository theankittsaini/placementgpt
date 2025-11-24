'use client';

import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function DashboardPage() {
  const router = useRouter();

  useEffect(() => {
    router.replace('/profile');
  }, [router]);

  // Optional: small fallback while redirecting
  return (
    <main className="dashboard-root">
      <p>Redirecting to your profile...</p>
    </main>
  );
}
