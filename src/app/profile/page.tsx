// src/app/profile/page.tsx
'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function ProfileRoot() {
  const router = useRouter();

  useEffect(() => {
    router.replace('/profile/step/1'); // redirect to first step
  }, [router]);

  return (
    <main style={{ padding: 24 }}>
      <p>Redirecting to profile step 1…</p>
    </main>
  );
}
