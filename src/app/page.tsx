'use client';

import { useState } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import { createClientComponentClient } from '@supabase/auth-helpers-nextjs';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import './home/home-auth.css';
const Spline = dynamic(() => import('@splinetool/react-spline'), { ssr: false });

export default function Home() {
  const [loading, setLoading] = useState(false);
  const supabase = createClientComponentClient();

  // Start OAuth flow for Google or LinkedIn
const startOAuth = async (provider: 'google' | 'linkedin_oidc') => {
  try {
    setLoading(true);
    const { error } = await supabase.auth.signInWithOAuth({
      provider,
      options: {
        // Redirect to profile after callback
        redirectTo: `${window.location.origin}/profile`,
      },
    });
    if (error) {
      console.error('OAuth error', provider, error);
    }
  } catch (err) {
    console.error('startOAuth failed', err);
  } finally {
    setLoading(false);
  }
};

  return (
    <div className="home-root">
      {/* Background layers (keep these in page or layout as you prefer) */}
      <img className="image-gradient" src="/gradient.png" alt="gradient" />
      <div className="layer-blur" />

      <main>
        <div className="content-wrapper">
          {/* LEFT: content column */}
          <div className="content">
            <p className="content-subtitle">
              From LinkedIn
              <br />
              To
              <br />
              Offer Letter 
              <br />
              In 30 Days
            </p>

            {/* ---------- AUTH BUTTONS (replaces LinkedIn URL + Get Started) ---------- */}
            <div className="auth-buttons-wrapper">
              <button
                onClick={() => startOAuth('linkedin_oidc')}
                className="oauth-btn linkedin-btn"
                disabled={loading}
                aria-label="Sign in with LinkedIn"
                type="button"
              >
                {loading ? 'Opening...' : 'Sign in with LinkedIn'}
              </button>

              <button
                onClick={() => startOAuth('google')}
                className="oauth-btn google-btn"
                disabled={loading}
                aria-label="Sign in with Google"
                type="button"
              >
                {loading ? 'Opening...' : 'Sign in with Google'}
              </button>
            </div>
            {/* ----------------------------------------------------------------------- */}

            <div className="stats-grid" aria-hidden>
              <div className="stat-item">
                <h3 className="stat-number">10K+</h3>
                <p>Students Placed</p>
              </div>
              <div className="stat-item">
                <h3 className="stat-number">92%</h3>
                <p>Success Rate</p>
              </div>
              <div className="stat-item">
                <h3 className="stat-number">₹0</h3>
                <p>Setup Cost</p>
              </div>
            </div>

            {/* Quick links (optional) */}
            <div className="quick-tools" aria-label="Quick AI tools">
              <Link href="/ai-career-tools/ai-resume" className="tool-link">Try AI Resume</Link>
              <Link href="/ai-career-tools/auto-apply" className="tool-link">Auto-Apply Engine</Link>
              <Link href="/ai-career-tools/mocks" className="tool-link">Mock Tests</Link>
            </div>
          </div>

          {/* RIGHT: Spline */}
          <div className="spline-container" aria-hidden>
            <Spline scene="https://prod.spline.design/9FOn0DAVYmKAfwp5/scene.splinecode" />
          </div>
        </div>
      </main>
    </div>
  );
}
