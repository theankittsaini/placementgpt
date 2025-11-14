'use client';

import { useEffect, useState } from 'react';
import { createClientComponentClient } from '@supabase/auth-helpers-nextjs';

export default function OnboardUpsert() {
  const supabase = createClientComponentClient();
  const [done, setDone] = useState(false);

  useEffect(() => {
    let mounted = true;
    async function upsertProfile() {
      try {
        const { data: userResult } = await supabase.auth.getUser();
        const user = userResult?.user;
        if (!user) return;

        // Map metadata (Supabase / provider dependent)
        const metadata = user.user_metadata ?? {};
        const fullName = metadata.full_name || metadata.name || metadata?.first_name
          ? `${metadata.first_name ?? ''} ${metadata.last_name ?? ''}`.trim()
          : null;

        const payload = {
          user_id: user.id,
          full_name: fullName,
          email: user.email,
          avatar_url: metadata.avatar_url || metadata.picture || null,
          linkedin_url: metadata?.profile_url || null,
          headline: metadata?.headline || null,
          skills: metadata?.skills || null,
        };

        // Call server upsert endpoint
        await fetch('/api/upsert-profile', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
      } catch (err) {
        console.error('Onboard upsert failed', err);
      } finally {
        if (mounted) setDone(true);
      }
    }

    upsertProfile();

    return () => {
      mounted = false;
    };
  }, [supabase]);

  if (!done) return <div style={{ display: 'none' }} />; // invisible while running
  return null;
}
