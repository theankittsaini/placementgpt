'use client';

import React, { useEffect, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import SkillsChips from '@/components/profile/SkillsChips';
import MultiEntryList from '@/components/profile/MultiEntryList';
import { createClientComponentClient } from '@supabase/auth-helpers-nextjs';
import { normalizePersonalKeys } from '@/lib/normalize';

const supabase = createClientComponentClient();

export default function StepPage() {
  const router = useRouter();
  const params = useParams();
  const step = Number(params?.step ?? '1');

  // loading & status
  const [loading, setLoading] = useState<boolean>(true);
  const [status, setStatus] = useState<string>('');

  // step state
  const [personal, setPersonal] = useState({
    fullName: '',
    fatherName: '',
    motherName: '',
    gender: '',
    community: '',
    disability: 'NO',
    dob: '',
    placeOfBirth: '',
    stateOfBirth: '',
    nationality: '',
    mobile: '',
    email: '',
  });

  const [education, setEducation] = useState<Array<Record<string, any>>>([]);
  const [skills, setSkills] = useState<string[]>([]);
  const [experience, setExperience] = useState<Array<Record<string, any>>>([]);
  const [projects, setProjects] = useState<Array<Record<string, any>>>([]);
  const [achievements, setAchievements] = useState<Array<Record<string, any>>>([]);
  const [certifications, setCertifications] = useState<Array<Record<string, any>>>([]);

  // load existing profile and any draft
  useEffect(() => {
    let mounted = true;

    (async () => {
      setLoading(true);
      try {
        const { data: authData } = await supabase.auth.getUser();
        const user = authData.user;
        if (!user) {
          setStatus('Please sign in to continue.');
          setLoading(false);
          return;
        }

        // fetch saved profile (if any)
        try {
          const res = await fetch(`/api/get-profile?user_id=${encodeURIComponent(user.id)}`);
          if (res.ok) {
            const json = await res.json();
            const p = json.profile || {};

            if (step === 1) {
              const pd = p.personal_details || {};
              setPersonal((prev) => ({ ...prev, ...pd, email: prev.email || user.email || '' }));
            } else if (step === 2) {
              setEducation(p.education || []);
            } else if (step === 3) {
              setSkills(Array.isArray(p.skills) ? p.skills : (p.skills || []));
            } else if (step === 4) {
              setExperience(p.experience || []);
            } else if (step === 5) {
              setProjects(p.projects || []);
            } else if (step === 6) {
              setAchievements(p.achievements || []);
            } else if (step === 7) {
              setCertifications(p.certifications || []);
            }
          } else {
            // no profile yet; keep defaults
          }
        } catch (err) {
          console.error('fetch profile failed', err);
        }

        // load in-progress draft from sessionStorage (if present)
        try {
          const draftRaw = typeof window !== 'undefined' ? sessionStorage.getItem(`profile-step-${step}`) : null;
          if (draftRaw) {
            const draft = JSON.parse(draftRaw);
            if (step === 1 && typeof draft === 'object') setPersonal((prev) => ({ ...prev, ...draft }));
            if (step === 2 && Array.isArray(draft)) setEducation(draft);
            if (step === 3 && Array.isArray(draft)) setSkills(draft);
            if (step === 4 && Array.isArray(draft)) setExperience(draft);
            if (step === 5 && Array.isArray(draft)) setProjects(draft);
            if (step === 6 && Array.isArray(draft)) setAchievements(draft);
            if (step === 7 && Array.isArray(draft)) setCertifications(draft);
          }
        } catch (err) {
          console.warn('failed to load draft', err);
        }

        if (mounted) setStatus('');
      } catch (err) {
        console.error(err);
        setStatus('Failed loading profile.');
      } finally {
        if (mounted) setLoading(false);
      }
    })();

    return () => {
      mounted = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [step]);

  // save draft to sessionStorage and go to preview
  const saveDraftAndPreview = () => {
    try {
      let payload: any = null;
      if (step === 1) payload = personal;
      if (step === 2) payload = education;
      if (step === 3) payload = skills;
      if (step === 4) payload = experience;
      if (step === 5) payload = projects;
      if (step === 6) payload = achievements;
      if (step === 7) payload = certifications;

      sessionStorage.setItem(`profile-step-${step}`, JSON.stringify(payload));
      router.push(`/profile/step/${step}/preview`);
    } catch (err) {
      console.error('saveDraftAndPreview error', err);
      setStatus('Could not save draft locally.');
    }
  };

  const skipStep = () => {
    try {
      sessionStorage.removeItem(`profile-step-${step}`);
    } catch { /* ignore */ }
    const next = Math.min(7, step + 1);
    router.push(`/profile/step/${next}`);
  };

  // navigation back
  const goBack = () => {
    const prev = Math.max(1, step - 1);
    router.push(`/profile/step/${prev}`);
  };

  if (loading) {
    return <div style={{ padding: 24 }}>Loading…</div>;
  }

  return (
    <main style={{ padding: 24 }}>
      <h1 style={{ color: '#fff' }}>Step {step}</h1>
      {status && <div style={{ color: '#ffbaba', marginBottom: 12 }}>{status}</div>}

      {/* Step 1: Personal */}
      {step === 1 && (
        <section className="profile-section" style={{ marginTop: 12 }}>
          <h2>Personal Details</h2>
          <div style={{ display: 'grid', gap: 12 }}>
            <label>
              Full name *
              <input
                value={personal.fullName}
                onChange={(e) => setPersonal((p) => ({ ...p, fullName: e.target.value.replace(/[^A-Za-z\s]/g, '') }))}
              />
            </label>

            <label>
              Father's name *
              <input
                value={personal.fatherName}
                onChange={(e) => setPersonal((p) => ({ ...p, fatherName: e.target.value.replace(/[^A-Za-z\s]/g, '') }))}
              />
            </label>

            <label>
              Mother's name *
              <input
                value={personal.motherName}
                onChange={(e) => setPersonal((p) => ({ ...p, motherName: e.target.value.replace(/[^A-Za-z\s]/g, '') }))}
              />
            </label>

            <div style={{ display: 'flex', gap: 12 }}>
              <label style={{ flex: 1 }}>
                Gender *
                <select value={personal.gender} onChange={(e) => setPersonal((p) => ({ ...p, gender: e.target.value }))}>
                  <option value="">-- Select --</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </label>

              <label style={{ flex: 1 }}>
                Community *
                <select value={personal.community} onChange={(e) => setPersonal((p) => ({ ...p, community: e.target.value }))}>
                  <option value="">-- Select --</option>
                  <option value="GEN">GEN</option>
                  <option value="OBC">OBC</option>
                  <option value="SC">SC</option>
                  <option value="ST">ST</option>
                </select>
              </label>
            </div>

            <div style={{ display: 'flex', gap: 12 }}>
              <label style={{ flex: 1 }}>
                Disability *
                <select value={personal.disability} onChange={(e) => setPersonal((p) => ({ ...p, disability: e.target.value }))}>
                  <option value="NO">NO</option>
                  <option value="YES">YES</option>
                </select>
              </label>

              <label style={{ flex: 1 }}>
                DOB *
                <input type="date" value={personal.dob} onChange={(e) => setPersonal((p) => ({ ...p, dob: e.target.value }))} />
              </label>
            </div>

            <label>
              Place of birth *
              <input
                value={personal.placeOfBirth}
                onChange={(e) => setPersonal((p) => ({ ...p, placeOfBirth: e.target.value.replace(/[^A-Za-z\s]/g, '') }))}
              />
            </label>

            <div style={{ display: 'flex', gap: 12 }}>
              <label style={{ flex: 1 }}>
                State of birth *
                <input
                  value={personal.stateOfBirth}
                  onChange={(e) => setPersonal((p) => ({ ...p, stateOfBirth: e.target.value.replace(/[^A-Za-z\s]/g, '') }))}
                />
              </label>

              <label style={{ flex: 1 }}>
                Nationality *
                <input
                  value={personal.nationality}
                  onChange={(e) => setPersonal((p) => ({ ...p, nationality: e.target.value.replace(/[^A-Za-z\s]/g, '') }))}
                />
              </label>
            </div>

            <div style={{ display: 'flex', gap: 12 }}>
              <label style={{ flex: 1 }}>
                Mobile *
                <input
                  value={personal.mobile}
                  onChange={(e) => setPersonal((p) => ({ ...p, mobile: e.target.value.replace(/\D/g, '').slice(0, 10) }))}
                />
              </label>

              <label style={{ flex: 1 }}>
                Email *
                <input value={personal.email} onChange={(e) => setPersonal((p) => ({ ...p, email: e.target.value.toLowerCase() }))} />
              </label>
            </div>
          </div>
        </section>
      )}

      {/* Step 2: Education */}
      {step === 2 && (
        <section className="profile-section" style={{ marginTop: 12 }}>
          <h2>Education</h2>
          <MultiEntryList
            value={education}
            onChange={setEducation}
            fields={[
              { name: 'degree', label: 'Degree' },
              { name: 'institution', label: 'Institution' },
              { name: 'year', label: 'Year' },
              { name: 'score', label: 'Score/CGPA' },
            ]}
            placeholder={{ degree: 'B.Tech', institution: 'XYZ University', year: '2021', score: '8.6' }}
          />
        </section>
      )}

      {/* Step 3: Skills */}
      {step === 3 && (
        <section className="profile-section" style={{ marginTop: 12 }}>
          <h2>Skills</h2>
          <SkillsChips value={skills} onChange={setSkills} />
        </section>
      )}

      {/* Step 4: Experience */}
      {step === 4 && (
        <section className="profile-section" style={{ marginTop: 12 }}>
          <h2>Experience</h2>
          <MultiEntryList
            value={experience}
            onChange={setExperience}
            fields={[
              { name: 'role', label: 'Role' },
              { name: 'company', label: 'Company' },
              { name: 'startDate', label: 'Start Date' },
              { name: 'endDate', label: 'End Date' },
              { name: 'description', label: 'Description', type: 'textarea' },
            ]}
            placeholder={{ role: 'SDE Intern', company: 'ABC', startDate: '', endDate: '', description: '' }}
          />
        </section>
      )}

      {/* Step 5: Projects */}
      {step === 5 && (
        <section className="profile-section" style={{ marginTop: 12 }}>
          <h2>Projects</h2>
          <MultiEntryList
            value={projects}
            onChange={setProjects}
            fields={[
              { name: 'title', label: 'Title' },
              { name: 'tech', label: 'Tech Stack' },
              { name: 'description', label: 'Description', type: 'textarea' },
            ]}
            placeholder={{ title: 'PlacementGPT', tech: 'Next.js, Supabase', description: '' }}
          />
        </section>
      )}

      {/* Step 6: Achievements */}
      {step === 6 && (
        <section className="profile-section" style={{ marginTop: 12 }}>
          <h2>Achievements</h2>
          <MultiEntryList
            value={achievements}
            onChange={setAchievements}
            fields={[
              { name: 'title', label: 'Title' },
              { name: 'year', label: 'Year' },
              { name: 'description', label: 'Description', type: 'textarea' },
            ]}
            placeholder={{ title: 'Winner XYZ', year: '2024', description: '' }}
          />
        </section>
      )}

      {/* Step 7: Certifications */}
      {step === 7 && (
        <section className="profile-section" style={{ marginTop: 12 }}>
          <h2>Certifications</h2>
          <MultiEntryList
            value={certifications}
            onChange={setCertifications}
            fields={[
              { name: 'name', label: 'Name' },
              { name: 'platform', label: 'Platform' },
              { name: 'year', label: 'Year' },
            ]}
            placeholder={{ name: 'AWS Cloud', platform: 'Coursera', year: '2024' }}
          />
        </section>
      )}

      {/* Navigation */}
      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 18 }}>
        <div>
          {step > 1 && (
            <button className="btn-secondary" onClick={() => router.push(`/profile/step/${Math.max(1, step - 1)}`)}>
              Back
            </button>
          )}
        </div>

        <div style={{ display: 'flex', gap: 10 }}>
          <button
            className="btn-secondary"
            onClick={() => {
              skipStep();
            }}
          >
            Skip
          </button>

          <button
            className="btn-primary"
            onClick={() => {
              saveDraftAndPreview();
            }}
          >
            Review Details →
          </button>
        </div>
      </div>
    </main>
  );
}
