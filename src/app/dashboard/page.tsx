'use client';

import React, { useEffect, useState } from 'react';
import { createClientComponentClient } from '@supabase/auth-helpers-nextjs';
import Link from 'next/link';
import './dashboard.css';

type EducationItem = { institution?: string; degree?: string; year?: string };
type ProjectItem = { title?: string; desc?: string };

type ProfilePayload = {
  id?: string;
  full_name?: string;
  headline?: string;
  summary?: string;
  skills?: string[];
  education?: EducationItem[];
  projects?: ProjectItem[];
};

export default function DashboardPage() {

  const supabase = createClientComponentClient();
  const [loading, setLoading] = useState(true);
  const [userId, setUserId] = useState<string | null>(null);
  const [profile, setProfile] = useState<ProfilePayload>({});
  const [status, setStatus] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      try {
        const {
          data: { user },
        } = await supabase.auth.getUser();

        if (!user) {
          setUserId(null);
          setLoading(false);
          return;
        }

        setUserId(user.id);

        // Try to prefill from your API (optional). Implement /api/get-profile on server.
        try {
          const res = await fetch(`/api/get-profile?user_id=${user.id}`);
          if (res.ok) {
            const json = await res.json();
            if (json?.profile) setProfile(json.profile);
          }
        } catch (err) {
          console.warn('get-profile failed', err);
        }
      } catch (err) {
        console.error('failed to get user', err);
      } finally {
        setLoading(false);
      }
    })();
  }, [supabase]);

  const handleImportLinkedIn = async () => {
    const url = window.prompt('Paste your LinkedIn profile URL (public):');
    if (!url) return;

    setStatus('Importing from LinkedIn...');

    try {
      const res = await fetch('/api/linkedin-import', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ linkedinUrl: url, userId }),
      });

      if (!res.ok) {
        const text = await res.text();
        throw new Error(text || 'LinkedIn import failed');
      }

      const data = await res.json();
      // server should return { parsedProfile: {...} }
      setProfile((prev) => ({ ...prev, ...(data.parsedProfile ?? {}) }));
      setStatus('Imported LinkedIn profile — please review and save.');
    } catch (err) {
      console.error(err);
      setStatus('LinkedIn import failed. You can paste fields manually.');
    }
  };

  const handleSaveProfile = async () => {
    if (!userId) {
      setStatus('You must sign in first.');
      return;
    }

    setStatus('Saving profile...');

    try {
      const payload: ProfilePayload = { ...profile, id: userId };

      const res = await fetch('/api/upsert-profile', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const text = await res.text();
        throw new Error(text || 'Failed to save profile');
      }

      setStatus('Profile saved successfully! Redirecting to resume builder...');
      // adjust target if you have another route
      window.location.href = '/profile';
    } catch (err) {
      console.error(err);
      setStatus('Failed to save profile. See console for details.');
    }
  };

  const updateField = (key: keyof ProfilePayload, value: any) => {
    setProfile((p) => ({ ...p, [key]: value }));
  };

  if (loading) return <div className="dashboard-root">Loading...</div>;

  if (!userId)
    return (
      <main className="dashboard-root">
        <h1>Dashboard</h1>
        <p>You are not signed in.</p>
        <Link href="/">Return to home</Link>
      </main>
    );

  return (
    <main className="dashboard-root">
      <div className="dashboard-header">
        <h1>Welcome to Your Dashboard</h1>
        <div className="dashboard-actions">
          <button onClick={handleImportLinkedIn} className="btn-primary">
            Import from LinkedIn
          </button>
          <Link href="/ai-career-tools" className="btn-secondary">
            Try AI Tools
          </Link>
        </div>
      </div>

      <section className="dashboard-status" aria-live="polite">
        {status}
      </section>

      <section className="dashboard-form">
        <label>
          Full name
          <input
            value={profile.full_name ?? ''}
            onChange={(e) => updateField('full_name', e.target.value)}
            placeholder="Full name"
          />
        </label>

        <label>
          Headline
          <input
            value={profile.headline ?? ''}
            onChange={(e) => updateField('headline', e.target.value)}
            placeholder="e.g. Software engineer | ML intern"
          />
        </label>

        <label>
          Summary
          <textarea
            value={profile.summary ?? ''}
            onChange={(e) => updateField('summary', e.target.value)}
            placeholder="Short summary about you"
            rows={6}
          />
        </label>

        <label>
          Skills (comma separated)
          <input
            value={(profile.skills || []).join(', ')}
            onChange={(e) =>
              updateField('skills', e.target.value.split(',').map((s) => s.trim()))
            }
            placeholder="React, Node.js, SQL"
          />
        </label>

        <div className="dashboard-form-actions">
          <button onClick={handleSaveProfile} className="btn-primary">
            Save Profile
          </button>
          <Link href="/profile" className="btn-secondary">
            Edit Profile Page
          </Link>
        </div>
      </section>
    </main>
  );
}
