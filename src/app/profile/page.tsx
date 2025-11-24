// src/app/profile/page.tsx
'use client';

import React, { useState, ChangeEvent, FormEvent } from 'react';

type PersonalDetails = {
  fullName: string;
  fatherName: string;
  motherName: string;
  gender: string;
  community: string;
  disability: string;
  dob: string;
  placeOfBirth: string;
  stateOfBirth: string;
  nationality: string;
  mobile: string;
  email: string;
};

export default function ProfilePage() {
  // 1. Personal details
  const [personal, setPersonal] = useState<PersonalDetails>({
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

  // 2–7 other sections
  const [education, setEducation] = useState('');
  const [skills, setSkills] = useState('');
  const [experience, setExperience] = useState('');
  const [projects, setProjects] = useState('');
  const [achievements, setAchievements] = useState('');
  const [certifications, setCertifications] = useState('');

  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState('');

  // ---------- helpers ----------

  // only alphabets and spaces
  const handleAlphaChange = (field: keyof PersonalDetails) => (
    e: ChangeEvent<HTMLInputElement>
  ) => {
    const cleaned = e.target.value.replace(/[^A-Za-z\s]/g, '');
    setPersonal((prev) => ({ ...prev, [field]: cleaned }));
  };

  // generic change (no special filter)
  const handlePersonalChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setPersonal((prev) => ({ ...prev, [name]: value }));
  };

  // mobile: only digits, max 10
  const handleMobileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const digits = e.target.value.replace(/\D/g, '').slice(0, 10);
    setPersonal((prev) => ({ ...prev, mobile: digits }));
  };

  const handleEmailChange = (e: ChangeEvent<HTMLInputElement>) => {
    setPersonal((prev) => ({ ...prev, email: e.target.value.toLowerCase() }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    setSaving(true);
    setStatus('Saving profile...');

    try {
      const payload = {
        personal_details: personal,
        education_qualification: education,
        skills: skills
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean),
        experience,
        projects,
        achievements,
        certifications,
      };

      // Adjust this endpoint to match your backend if needed
      const res = await fetch('/api/upsert-profile', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const msg = await res.text();
        throw new Error(msg || 'Failed to save profile');
      }

      setStatus('Profile saved successfully.');
    } catch (err) {
      console.error(err);
      setStatus('Error saving profile.');
    } finally {
      setSaving(false);
    }
  };

  const handleReset = () => {
    setPersonal({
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
    setEducation('');
    setSkills('');
    setExperience('');
    setProjects('');
    setAchievements('');
    setCertifications('');
    setStatus('');
  };

  return (
    <main className="profile-page">
      <h1 className="profile-title">Profile / Registration</h1>
      <p className="profile-subtitle">(All fields marked * are mandatory)</p>

      <form className="profile-form" onSubmit={handleSubmit} onReset={handleReset}>
        {/* 1. PERSONAL DETAILS */}
        <section className="profile-section">
          <h2>1. Personal Details</h2>

          <div className="field-row">
            <label>
              Name *
              <span className="field-note">
                [Note: Please do not use any prefix such as Shri/ Mr./ Ms./ Dr./ Mrs. Etc.]
              </span>
            </label>
            <div className="field-inputs">
              <input
                name="fullName"
                value={personal.fullName}
                onChange={handleAlphaChange('fullName')}
                pattern="[A-Za-z\s]+"
                placeholder="Enter your full name"
                required
              />
            </div>
          </div>

          <div className="field-row">
            <label>Father&apos;s Name *</label>
            <div className="field-inputs">
              <input
                name="fatherName"
                value={personal.fatherName}
                onChange={handleAlphaChange('fatherName')}
                pattern="[A-Za-z\s]+"
                placeholder="Enter father&apos;s name"
                required
              />
            </div>
          </div>

          <div className="field-row">
            <label>Mother&apos;s Name *</label>
            <div className="field-inputs">
              <input
                name="motherName"
                value={personal.motherName}
                onChange={handleAlphaChange('motherName')}
                pattern="[A-Za-z\s]+"
                placeholder="Enter mother&apos;s name"
                required
              />
            </div>
          </div>

          <div className="field-row">
            <label>Gender *</label>
            <div className="field-inputs">
              <select
                name="gender"
                value={personal.gender}
                onChange={handlePersonalChange}
                required
              >
                <option value="">-- Select --</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            </div>
          </div>

          <div className="field-row">
            <label>Community *</label>
            <div className="field-inputs">
              <select
                name="community"
                value={personal.community}
                onChange={handlePersonalChange}
                required
              >
                <option value="">-- Select --</option>
                <option value="GEN">GEN</option>
                <option value="OBC">OBC</option>
                <option value="SC">SC</option>
                <option value="ST">ST</option>
              </select>
            </div>
          </div>

          <div className="field-row">
            <label>Benchmark Disability 40% or above *</label>
            <div className="field-inputs">
              <select
                name="disability"
                value={personal.disability}
                onChange={handlePersonalChange}
                required
              >
                <option value="NO">NO</option>
                <option value="YES">YES</option>
              </select>
            </div>
          </div>

          <div className="field-row">
            <label>Date of Birth *</label>
            <div className="field-inputs">
              <input
                type="date"
                name="dob"
                value={personal.dob}
                onChange={handlePersonalChange}
                required
              />
            </div>
          </div>

          <div className="field-row">
            <label>Place of Birth *</label>
            <div className="field-inputs">
              <input
                name="placeOfBirth"
                value={personal.placeOfBirth}
                onChange={handleAlphaChange('placeOfBirth')}
                pattern="[A-Za-z\s]+"
                placeholder="Village / City / Town"
                required
              />
            </div>
          </div>

          <div className="field-row">
            <label>State where you were born *</label>
            <div className="field-inputs">
              <input
                name="stateOfBirth"
                value={personal.stateOfBirth}
                onChange={handleAlphaChange('stateOfBirth')}
                pattern="[A-Za-z\s]+"
                placeholder="e.g. Karnataka"
                required
              />
            </div>
          </div>

          <div className="field-row">
            <label>Nationality *</label>
            <div className="field-inputs">
              <input
                name="nationality"
                value={personal.nationality}
                onChange={handleAlphaChange('nationality')}
                pattern="[A-Za-z\s]+"
                placeholder="e.g. Citizen of India"
                required
              />
            </div>
          </div>

          <div className="field-row">
            <label>Mobile Number *</label>
            <div className="field-inputs">
              <input
                type="tel"
                name="mobile"
                value={personal.mobile}
                onChange={handleMobileChange}
                pattern="\d{10}"
                placeholder="10 digit mobile number"
                required
              />
            </div>
          </div>

          <div className="field-row">
            <label>Email Address *</label>
            <div className="field-inputs">
              <input
                type="email"
                name="email"
                value={personal.email}
                onChange={handleEmailChange}
                placeholder="Enter active email id"
                required
              />
            </div>
          </div>
        </section>

        {/* 2. EDUCATIONAL QUALIFICATION */}
        <section className="profile-section">
          <h2>2. Educational Qualification</h2>
          <textarea
            rows={4}
            value={education}
            onChange={(e) => setEducation(e.target.value)}
            placeholder={`B.Tech in CSE, XYZ University, 2021–2025, CGPA 8.5/10
12th, ABC School, 2021, 92%`}
          />
        </section>

        {/* 3. SKILLS */}
        <section className="profile-section">
          <h2>3. Skills</h2>
          <p className="section-note">
            Enter skills as a comma-separated list (e.g., React, Node.js, SQL, C++).
          </p>
          <input
            value={skills}
            onChange={(e) => setSkills(e.target.value)}
            placeholder="React, Node.js, SQL, C++"
          />
        </section>

        {/* 4. EXPERIENCE */}
        <section className="profile-section">
          <h2>4. Experience</h2>
          <textarea
            rows={4}
            value={experience}
            onChange={(e) => setExperience(e.target.value)}
            placeholder={`SDE Intern, Company ABC, June 2024 – Aug 2024
• Built ...
• Worked on ...`}
          />
        </section>

        {/* 5. PROJECTS */}
        <section className="profile-section">
          <h2>5. Projects</h2>
          <textarea
            rows={4}
            value={projects}
            onChange={(e) => setProjects(e.target.value)}
            placeholder={`PlacementGPT – AI-based career assistant
• Tech: Next.js, Supabase, OpenAI
• Built features like ...`}
          />
        </section>

        {/* 6. ACHIEVEMENTS */}
        <section className="profile-section">
          <h2>6. Achievements</h2>
          <textarea
            rows={3}
            value={achievements}
            onChange={(e) => setAchievements(e.target.value)}
            placeholder={`• Winner, XYZ Hackathon 2024
• 5-star in Problem Solving on HackerRank
• Top 1% in ...`}
          />
        </section>

        {/* 7. CERTIFICATIONS */}
        <section className="profile-section">
          <h2>7. Certifications</h2>
          <textarea
            rows={3}
            value={certifications}
            onChange={(e) => setCertifications(e.target.value)}
            placeholder={`• AWS Cloud Practitioner – 2024
• NPTEL Data Structures – 2023
• Coursera: Machine Learning – 2023`}
          />
        </section>

        <div className="profile-actions">
          <button type="reset" className="btn-secondary">
            Reset
          </button>
          <button type="submit" className="btn-primary" disabled={saving}>
            {saving ? 'Saving…' : 'Save & Continue'}
          </button>
        </div>

        {status && <p className="profile-status">{status}</p>}
      </form>
    </main>
  );
}
