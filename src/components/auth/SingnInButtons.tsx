'use client';

import React from 'react';
import { createClientComponentClient } from '@supabase/auth-helpers-nextjs';
import { useRouter } from 'next/navigation';
import './SignInButtons.css';

/**
 * SignInButtons
 * - Shows two buttons (Google, LinkedIn)
 * - Uses supabase.auth.signInWithOAuth to start OAuth flow
 * - redirectTo optional; Supabase will redirect back to /auth/v1/callback then to your redirectTo
 */
export default function SignInButtons({ redirectTo = '/dashboard' }: { redirectTo?: string }) {
  const supabase = createClientComponentClient();
  const router = useRouter();

  const startOAuth = async (provider: 'google' | 'linkedin') => {
    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider,
        options: { redirectTo: `${location.origin}${redirectTo}` }, // redirect after callback
      });
      if (error) {
        console.error('OAuth error', provider, error);
        // you can show UI toast here
      }
      // Supabase will redirect the browser to provider's consent page
    } catch (err) {
      console.error('Sign-in failed', err);
    }
  };

  return (
    <div className="signin-buttons">
      <button
        onClick={() => startOAuth('google')}
        className="signin-btn signin-google"
        aria-label="Sign in with Google"
      >
        Sign in with Google
      </button>

      <button
        onClick={() => startOAuth('linkedin')}
        className="signin-btn signin-linkedin"
        aria-label="Sign in with LinkedIn"
      >
        Sign in with LinkedIn
      </button>
    </div>
  );
}
