'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const steps = [
  { id: 1, title: 'Personal' },
  { id: 2, title: 'Education' },
  { id: 3, title: 'Skills' },
  { id: 4, title: 'Experience' },
  { id: 5, title: 'Projects' },
  { id: 6, title: 'Achievements' },
  { id: 7, title: 'Certifications' },
];

export default function ProfileLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const match = pathname?.match(/\/profile\/step\/(\d+)/);
  const current = match ? Number(match[1]) : 1;

  return (
    <div style={{ display: 'flex', gap: 24, padding: 24 }}>
      {/* Sidebar */}
      <aside style={{ width: 220 }}>
        <h2 style={{ marginBottom: 16, color: '#fff' }}>Profile Steps</h2>

        <nav style={{ display: 'grid', gap: 10 }}>
          {steps.map((s) => (
            <Link
              key={s.id}
              href={`/profile/step/${s.id}`}
              style={{
                textDecoration: 'none',
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                padding: '8px 10px',
                borderRadius: 8,
                background: s.id === current ? 'rgba(74,99,231,0.3)' : 'rgba(255,255,255,0.03)',
                color: '#fff',
              }}
            >
              <div
                style={{
                  width: 28,
                  height: 28,
                  borderRadius: 6,
                  background: s.id === current ? '#4a63e7' : 'rgba(255,255,255,0.08)',
                  display: 'grid',
                  placeItems: 'center',
                  fontWeight: 700,
                }}
              >
                {s.id}
              </div>

              <span style={{ fontWeight: s.id === current ? 700 : 500 }}>{s.title}</span>
            </Link>
          ))}
        </nav>

        <div style={{ marginTop: 20 }}>
          <Link href="/profile/done">
            <button className="btn-secondary">Preview Full Profile</button>
          </Link>
        </div>
      </aside>

      {/* Actual Page Content */}
      <div style={{ flex: 1 }}>{children}</div>
    </div>
  );
}
