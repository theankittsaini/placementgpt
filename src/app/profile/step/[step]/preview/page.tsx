'use client';

import React, { useEffect, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { createClientComponentClient } from '@supabase/auth-helpers-nextjs';
import { normalizePersonalKeys } from '@/lib/normalize';

const supabase = createClientComponentClient();

export default function StepPreview() {
  const router = useRouter();
  const params = useParams();
  const step = Number(params?.step || '1');

  const [loading, setLoading] = useState(true);
  const [draft, setDraft] = useState<any>(null);
  const [fullProfile, setFullProfile] = useState<any>({});
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState('');

  const stepTitles: Record<number, string> = {
    1: 'Personal Details',
    2: 'Education',
    3: 'Skills',
    4: 'Experience',
    5: 'Projects',
    6: 'Achievements',
    7: 'Certifications',
  };

  // Load draft + full profile
  useEffect(() => {
    let mounted = true;

    (async () => {
      try {
        setLoading(true);
        const draftRaw = sessionStorage.getItem(`profile-step-${step}`);
        if (draftRaw) {
          try {
            setDraft(JSON.parse(draftRaw));
          } catch (err) {
            console.warn('Failed to parse draft JSON', err);
            setDraft(null);
          }
        } else {
          setDraft(null);
        }

        // Use getSession to be consistent with cookie-based auth
        const { data: sessionData, error: sessionErr } = await supabase.auth.getSession();
        if (sessionErr) {
          console.warn('Error fetching session:', sessionErr);
        }

        const user = sessionData?.session?.user;
        if (!user) {
          setStatus('Please log in to continue.');
          if (mounted) setLoading(false);
          return;
        }

        const res = await fetch(`/api/get-profile?user_id=${encodeURIComponent(user.id)}`);
        if (res.ok) {
          const json = await res.json();
          if (mounted) setFullProfile(json.profile || {});
        } else {
          // no profile exists — keep fullProfile as {}
          if (mounted) setFullProfile({});
        }
      } catch (err) {
        console.error(err);
        setStatus('Failed to load preview data.');
      } finally {
        if (mounted) setLoading(false);
      }
    })();

    return () => {
      mounted = false;
    };
  }, [step]);

  const goBack = () => {
    router.push(`/profile/step/${step}`);
  };

  const saveStep = async () => {
    setSaving(true);
    setStatus('Saving…');

    try {
      // 1) Ensure we have a valid session before attempting to save
      const { data: sessionData, error: sessionErr } = await supabase.auth.getSession();
      if (sessionErr) console.warn('Session fetch error:', sessionErr);

      const user = sessionData?.session?.user;
      const accessToken = sessionData?.session?.access_token;
      if (!user || !accessToken) {
        setStatus('Not signed in');
        // Optionally redirect user to sign-in
        router.push('/auth/signin'); // adjust if your auth page differs
        setSaving(false);
        return;
      }

      // Merge full profile with new step data
      const merged = { ...(fullProfile || {}) };

      if (step === 1) merged.personal_details = draft || {};
      if (step === 2) merged.education = draft || [];
      if (step === 3) merged.skills = draft || [];
      if (step === 4) merged.experience = draft || [];
      if (step === 5) merged.projects = draft || [];
      if (step === 6) merged.achievements = draft || [];
      if (step === 7) merged.certifications = draft || [];

      // Ensure the server cannot be spoofed by client: set/override user_id
      merged.user_id = user.id;

      // Send the access token in Authorization header to avoid cookie incompatibilities
      const res = await fetch('/api/upsert-profile', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${accessToken}`,
        },
        // credentials not strictly necessary when using Authorization header,
        // but leaving same-origin is fine for same-site requests
        credentials: 'same-origin',
        body: JSON.stringify(merged),
      });

      if (!res.ok) {
        const text = await res.text().catch(() => 'Save failed');
        throw new Error(text);
      }

      // Clean draft
      sessionStorage.removeItem(`profile-step-${step}`);

      // Go to next step or finish
      if (step < 7) {
        router.push(`/profile/step/${step + 1}`);
      } else {
        router.push('/profile/done');
      }
    } catch (err: any) {
      console.error('saveStep error', err);
      setStatus(err?.message || 'Saving failed.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <div style={{ padding: 24 }}>Loading preview…</div>;
  }

  // Helper to safely render a value
  const renderValue = (v: any) => {
    if (v === null || v === undefined) return '—';
    if (typeof v === 'string' || typeof v === 'number' || typeof v === 'boolean') return String(v);
    try {
      return JSON.stringify(v, null, 2);
    } catch {
      return String(v);
    }
  };

  return (
    <main style={{ padding: 24 }}>
      <h1 style={{ color: '#fff' }}>Review – {stepTitles[step]}</h1>

      {status && <p style={{ color: '#ffaaaa' }}>{status}</p>}

      <div
        style={{
          background: 'rgba(255,255,255,0.05)',
          padding: 20,
          borderRadius: 12,
          marginTop: 20,
        }}
      >
        {/* Render section preview */}
        {step === 1 && (
          <ul style={{ lineHeight: '1.9em', margin: 0, paddingLeft: 18 }}>
            {draft && typeof draft === 'object' && Object.entries(draft).length > 0 ? (
              Object.entries(draft).map(([k, v]) => (
                <li key={k}>
                  <strong>{k}:</strong> {renderValue(v)}
                </li>
              ))
            ) : (
              <li style={{ color: '#9aa6ff' }}>No details provided</li>
            )}
          </ul>
        )}

        {step === 2 && (
          <div>
            {(draft || []).length === 0 ? (
              <div style={{ color: '#9aa6ff' }}>No education entries</div>
            ) : (
              (draft || []).map((ed: any, i: number) => (
                <div key={i} style={{ marginBottom: 12 }}>
                  <strong>{ed.degree || '—'}</strong> – {ed.institution || '—'}
                  <br />
                  Year: {ed.year || '—'} | Score: {ed.score || '—'}
                </div>
              ))
            )}
          </div>
        )}

        {step === 3 && (
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {(draft || []).length === 0 ? (
              <div style={{ color: '#9aa6ff' }}>No skills added</div>
            ) : (
              (draft || []).map((skill: string, i: number) => (
                <span
                  key={i}
                  style={{
                    padding: '6px 12px',
                    background: '#4a63e7',
                    borderRadius: 8,
                    color: '#fff',
                    display: 'inline-block',
                  }}
                >
                  {skill}
                </span>
              ))
            )}
          </div>
        )}

        {step === 4 && (
          <div>
            {(draft || []).length === 0 ? (
              <div style={{ color: '#9aa6ff' }}>No experience entries</div>
            ) : (
              (draft || []).map((exp: any, i: number) => (
                <div key={i} style={{ marginBottom: 14 }}>
                  <strong>{exp.role || '—'}</strong> – {exp.company || '—'}
                  <br />
                  {exp.startDate || '—'} → {exp.endDate || '—'}
                  <br />
                  {exp.description || ''}
                </div>
              ))
            )}
          </div>
        )}

        {step === 5 && (
          <div>
            {(draft || []).length === 0 ? (
              <div style={{ color: '#9aa6ff' }}>No projects listed</div>
            ) : (
              (draft || []).map((p: any, i: number) => (
                <div key={i} style={{ marginBottom: 14 }}>
                  <strong>{p.title || '—'}</strong>
                  <br />
                  <em>{p.tech || ''}</em>
                  <br />
                  {p.description || ''}
                </div>
              ))
            )}
          </div>
        )}

        {step === 6 && (
          <div>
            {(draft || []).length === 0 ? (
              <div style={{ color: '#9aa6ff' }}>No achievements listed</div>
            ) : (
              (draft || []).map((a: any, i: number) => (
                <div key={i} style={{ marginBottom: 14 }}>
                  <strong>{a.title || '—'}</strong> ({a.year || ''})
                  <br />
                  {a.description || ''}
                </div>
              ))
            )}
          </div>
        )}

        {step === 7 && (
          <div>
            {(draft || []).length === 0 ? (
              <div style={{ color: '#9aa6ff' }}>No certifications listed</div>
            ) : (
              (draft || []).map((c: any, i: number) => (
                <div key={i} style={{ marginBottom: 14 }}>
                  <strong>{c.name || '—'}</strong> – {c.platform || '—'} ({c.year || ''})
                </div>
              ))
            )}
          </div>
        )}
      </div>

      {/* Navigation */}
      <div style={{ marginTop: 20, display: 'flex', justifyContent: 'space-between' }}>
        <button className="btn-secondary" onClick={goBack}>
          ← Back to Edit
        </button>

        <button className="btn-primary" disabled={saving} onClick={saveStep}>
          {saving ? 'Saving…' : 'Save & Continue →'}
        </button>
      </div>
    </main>
  );
}
