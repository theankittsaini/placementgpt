'use client';

import { useState } from 'react';
import dynamic from 'next/dynamic';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import Link from 'next/link';


const Spline = dynamic(() => import('@splinetool/react-spline'), { ssr: false });

export default function Home() {
  const [linkedin, setLinkedin] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    setLoading(true);
    try {
      await fetch('/api/import-linkedin', {
        method: 'POST',
        body: JSON.stringify({ url: linkedin }),
      });
      window.location.href = '/dashboard';
    } catch (err) {
      console.error(err);
      setLoading(false);
    }
  };

  return (
    <div>
      {/* Background layers (keep these in page or layout as you prefer) */}
      <img className="image-gradient" src="/gradient.png" alt="gradient" />
      <div className="layer-blur" />
      <main>
        <div className="content-wrapper">
          {/* LEFT: content column */}
          <div className="content">
            <p className="content-subtitle">
              From LinkedIn to Offer
              <br />
              Letter in 7 Days
            </p>

            <div className="linkedin-form">
              <Card className="linkedin-card">
                <Input
                  placeholder="Paste your LinkedIn URL"
                  value={linkedin}
                  onChange={(e) => setLinkedin(e.target.value)}
                  className="linkedin-input"
                />
              </Card>

              <button
  onClick={handleSubmit}
  disabled={loading}
  className="linkedin-submit-btn"
  type="button"
>
  {loading ? 'Importing...' : 'Get Started →'}
</button>
            </div>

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
