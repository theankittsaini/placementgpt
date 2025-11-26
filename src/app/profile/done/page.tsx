'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { createClientComponentClient } from '@supabase/auth-helpers-nextjs';

const supabase = createClientComponentClient();

export default function DonePage() {
  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [status, setStatus] = useState('');

  useEffect(() => {
    let mounted = true;

    (async () => {
      try {
        setLoading(true);
        const { data: { user } } = await supabase.auth.getUser();

        if (!user) {
          if (mounted) setStatus('You must be signed in to view the profile.');
          return;
        }

        const res = await fetch(`/api/get-profile?user_id=${encodeURIComponent(user.id)}`);
        if (!res.ok) {
          const text = await res.text();
          throw new Error(text || 'Failed to fetch profile');
        }

        const json = await res.json();
        if (mounted) setProfile(json.profile || null);
      } catch (err: any) {
        console.error(err);
        if (mounted) setStatus(err.message || 'Failed to load profile.');
      } finally {
        if (mounted) setLoading(false);
      }
    })();

    return () => {
      mounted = false;
    };
  }, []);

  if (loading) {
    return (
      <main style={{ padding: 24 }}>
        <p style={{ color: '#cbd5ff' }}>Loading profile…</p>
      </main>
    );
  }

  if (!profile) {
    return (
      <main style={{ padding: 24 }}>
        <h1 style={{ color: '#fff' }}>No profile found</h1>
        <p style={{ color: '#cbd5ff' }}>{status || 'You do not have a saved profile yet.'}</p>
        <div style={{ marginTop: 16 }}>
          <Link href="/profile/step/1">
            <button className="btn-primary">Start Profile</button>
          </Link>
        </div>
      </main>
    );
  }

  const pd = profile.personal_details || {};

  return (
    <main style={{ padding: 24 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
        <div>
          <h1 style={{ color: '#fff' }}>Profile Summary</h1>
          <p style={{ color: '#cbd5ff' }}>Review your saved profile. You can edit any section from the steps panel.</p>
        </div>

        <div style={{ display: 'flex', gap: 8 }}>
          <Link href="/">
            <button className="btn-secondary">Home</button>
          </Link>

          <Link href="/profile/step/1">
            <button className="btn-primary">Edit Profile</button>
          </Link>
        </div>
      </div>

      <section style={{ marginTop: 18, display: 'grid', gap: 14 }}>
        {/* Personal */}
        <div style={{ padding: 16, borderRadius: 12, background: 'rgba(255,255,255,0.03)' }}>
          <h2 style={{ marginBottom: 8 }}>Personal Details</h2>
          <div style={{ display: 'grid', gridTemplateColumns: '200px 1fr', gap: 8 }}>
            <div style={{ color: '#aeb8ff' }}>Full Name</div>
            <div style={{ color: '#fff' }}>{pd.fullName || '—'}</div>

            <div style={{ color: '#aeb8ff' }}>Father's Name</div>
            <div style={{ color: '#fff' }}>{pd.fatherName || '—'}</div>

            <div style={{ color: '#aeb8ff' }}>Mother's Name</div>
            <div style={{ color: '#fff' }}>{pd.motherName || '—'}</div>

            <div style={{ color: '#aeb8ff' }}>Gender</div>
            <div style={{ color: '#fff' }}>{pd.gender || '—'}</div>

            <div style={{ color: '#aeb8ff' }}>Community</div>
            <div style={{ color: '#fff' }}>{pd.community || '—'}</div>

            <div style={{ color: '#aeb8ff' }}>Disability</div>
            <div style={{ color: '#fff' }}>{pd.disability || '—'}</div>

            <div style={{ color: '#aeb8ff' }}>Date of Birth</div>
            <div style={{ color: '#fff' }}>{pd.dob || '—'}</div>

            <div style={{ color: '#aeb8ff' }}>Place of Birth</div>
            <div style={{ color: '#fff' }}>{pd.placeOfBirth || '—'}</div>

            <div style={{ color: '#aeb8ff' }}>State of Birth</div>
            <div style={{ color: '#fff' }}>{pd.stateOfBirth || '—'}</div>

            <div style={{ color: '#aeb8ff' }}>Nationality</div>
            <div style={{ color: '#fff' }}>{pd.nationality || '—'}</div>

            <div style={{ color: '#aeb8ff' }}>Mobile</div>
            <div style={{ color: '#fff' }}>{pd.mobile || '—'}</div>

            <div style={{ color: '#aeb8ff' }}>Email</div>
            <div style={{ color: '#fff' }}>{pd.email || '—'}</div>
          </div>
        </div>

        {/* Education */}
        <div style={{ padding: 16, borderRadius: 12, background: 'rgba(255,255,255,0.02)' }}>
          <h2 style={{ marginBottom: 8 }}>Education</h2>
          {(profile.education || []).length === 0 ? (
            <div style={{ color: '#9aa6ff' }}>No education entries</div>
          ) : (
            (profile.education || []).map((ed: any, i: number) => (
              <div key={i} style={{ marginBottom: 10 }}>
                <strong style={{ color: '#fff' }}>{ed.degree || '—'}</strong>
                <div style={{ color: '#aeb8ff' }}>{ed.institution || '—'}</div>
                <div style={{ color: '#9aa6ff' }}>{ed.year || ''} {ed.score ? `• ${ed.score}` : ''}</div>
              </div>
            ))
          )}
        </div>

        {/* Skills */}
        <div style={{ padding: 16, borderRadius: 12, background: 'rgba(255,255,255,0.02)' }}>
          <h2 style={{ marginBottom: 8 }}>Skills</h2>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {(profile.skills || []).length === 0 ? (
              <div style={{ color: '#9aa6ff' }}>No skills listed</div>
            ) : (
              (profile.skills || []).map((s: string, i: number) => (
                <span key={i} style={{ background: 'rgba(74,99,231,0.25)', padding: '6px 10px', borderRadius: 8, color: '#fff' }}>
                  {s}
                </span>
              ))
            )}
          </div>
        </div>

        {/* Experience */}
        <div style={{ padding: 16, borderRadius: 12, background: 'rgba(255,255,255,0.02)' }}>
          <h2 style={{ marginBottom: 8 }}>Experience</h2>
          {(profile.experience || []).length === 0 ? (
            <div style={{ color: '#9aa6ff' }}>No experience entries</div>
          ) : (
            (profile.experience || []).map((ex: any, i: number) => (
              <div key={i} style={{ marginBottom: 10 }}>
                <strong style={{ color: '#fff' }}>{ex.role || '—'}</strong> <span style={{ color: '#aeb8ff' }}>@ {ex.company || '—'}</span>
                <div style={{ color: '#9aa6ff' }}>{ex.startDate || ''} — {ex.endDate || ''}</div>
                {ex.description && <div style={{ marginTop: 6 }}>{ex.description}</div>}
              </div>
            ))
          )}
        </div>

        {/* Projects, Achievements, Certifications */}
        <div style={{ display: 'grid', gap: 12 }}>
          <div style={{ padding: 16, borderRadius: 12, background: 'rgba(255,255,255,0.02)' }}>
            <h2 style={{ marginBottom: 8 }}>Projects</h2>
            {(profile.projects || []).length === 0 ? (
              <div style={{ color: '#9aa6ff' }}>No projects listed</div>
            ) : (
              (profile.projects || []).map((p: any, i: number) => (
                <div key={i} style={{ marginBottom: 10 }}>
                  <strong style={{ color: '#fff' }}>{p.title || '—'}</strong>
                  <div style={{ color: '#aeb8ff' }}>{p.tech || ''}</div>
                  {p.description && <div style={{ marginTop: 6 }}>{p.description}</div>}
                </div>
              ))
            )}
          </div>

          <div style={{ padding: 16, borderRadius: 12, background: 'rgba(255,255,255,0.02)' }}>
            <h2 style={{ marginBottom: 8 }}>Achievements</h2>
            {(profile.achievements || []).length === 0 ? (
              <div style={{ color: '#9aa6ff' }}>No achievements listed</div>
            ) : (
              (profile.achievements || []).map((a: any, i: number) => (
                <div key={i} style={{ marginBottom: 10 }}>
                  <strong style={{ color: '#fff' }}>{a.title || '—'}</strong>
                  <div style={{ color: '#9aa6ff' }}>{a.year || ''}</div>
                  {a.description && <div style={{ marginTop: 6 }}>{a.description}</div>}
                </div>
              ))
            )}
          </div>

          <div style={{ padding: 16, borderRadius: 12, background: 'rgba(255,255,255,0.02)' }}>
            <h2 style={{ marginBottom: 8 }}>Certifications</h2>
            {(profile.certifications || []).length === 0 ? (
              <div style={{ color: '#9aa6ff' }}>No certifications listed</div>
            ) : (
              (profile.certifications || []).map((c: any, i: number) => (
                <div key={i} style={{ marginBottom: 10 }}>
                  <strong style={{ color: '#fff' }}>{c.name || '—'}</strong>
                  <div style={{ color: '#aeb8ff' }}>{c.platform || ''} {c.year ? `• ${c.year}` : ''}</div>
                </div>
              ))
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
