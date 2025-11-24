'use client';

import { useEffect, useState } from 'react';
import { createClientComponentClient } from '@supabase/auth-helpers-nextjs';

export default function OnboardUpsert() {
  const supabase = createClientComponentClient();
  const [status, setStatus] = useState<'idle' | 'running' | 'done' | 'error'>('idle');

  useEffect(() => {
    let mounted = true;

    async function run() {
      setStatus('running');
      try {
        const { data: userData } = await supabase.auth.getUser();
        const user = userData?.user;
        if (!user) {
          setStatus('done');
          return;
        }

        // Map common metadata fields returned by providers
        const meta: any = user.user_metadata ?? {};

        // Derive name: provider metadata shapes differ; try common keys
        const fullName =
          meta.full_name ||
          meta.name ||
          ((meta.first_name || meta.last_name) ? `${meta.first_name ?? ''} ${meta.last_name ?? ''}`.trim() : null);

        // avatar: provider keys vary
        const avatar = meta.avatar_url || meta.picture || meta.profile_picture || null;
        // linkedin profile url if available
        const linkedinUrl = meta.profile_url || meta.linkedIn || meta.linkedin || null;

        // Try to map experience/education if provider returned structured info
        const experience = meta.experience ?? null;
        const education = meta.education ?? null;
        const headline = meta.headline ?? meta.title ?? null;
        const skills = meta.skills ?? null;

        const payload = {
          user_id: user.id,
          full_name: fullName,
          email: user.email,
          avatar_url: avatar,
          linkedin_url: linkedinUrl,
          headline,
          skills,
          experience,
          education,
        };

        // Call server upsert endpoint (server uses service role)
        const res = await fetch('/api/upsert-profile', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });

        if (!res.ok) {
          console.error('Upsert failed', await res.text());
          if (mounted) setStatus('error');
          return;
        }

        if (mounted) setStatus('done');
      } catch (err) {
        console.error('OnboardUpsert error', err);
        if (mounted) setStatus('error');
      }
    }

    run();
    return () => {
      mounted = false;
    };
  }, [supabase]);

  // invisible component; returns null
  return null;
}
