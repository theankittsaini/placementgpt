'use client';
import './ai-career-tools.css';
import Link from 'next/link';

export default function ProductsPage() {
  return (
    <main className="products-container">
      <section className="products-wrapper">
        {/* HERO */}
        <div className="products-hero-grid">
          <div>
            <h1 className="products-title">AI Career Tools</h1>
            <p className="products-subtitle">
              All the AI tools a fresher needs to land their first role — resume generator,
              auto-apply engine, company-specific mocks, and our Offer Guarantee program.
              Try the free tools or pick a plan to fast-track your placement.
            </p>

            <div className="products-cta">
              <Link href="/products/ai-resume" className="btn-primary">
                Try AI Resume
              </Link>
              <Link href="#plans" className="btn-secondary">
                View Plans
              </Link>
            </div>
          </div>

          <div className="products-hero-card">
            <div className="products-card-inner">
              <div className="products-card-title">Placement Suite</div>
              <div className="products-card-desc">
                Power tools to turn your profile into offers.
              </div>
            </div>
          </div>
        </div>

        {/* PRODUCT CARDS */}
        <div className="products-grid">
          {[
            {
              title: 'AI Resume Generator',
              desc: 'Paste your LinkedIn or upload a resume. Get an ATS-optimized PDF with role-specific keywords.',
              link: '/products/ai-resume',
              label: 'Try it — free →',
            },
            {
              title: 'Auto-Apply Engine',
              desc: 'Connect your accounts and let PlacementGPT apply to matched jobs automatically with tailored resumes and cover letters.',
              link: '/products/auto-apply',
              label: 'Learn more →',
            },
            {
              title: 'Mock Test Engine',
              desc: 'Company-specific question banks, auto-grading and improvement tips. Practice like the company expects you to.',
              link: '/products/mocks',
              label: 'Start mocks →',
            },
            {
              title: 'Offer Guarantee Program',
              desc: 'Elite plan: Offer in 30 days or full refund. Includes curated applications, mocks and 1:1 coaching.',
              link: '#plans',
              label: 'See plans →',
            },
            {
              title: 'Profile Enhancer',
              desc: 'LinkedIn suggestions, headline & summary rewrites, project descriptions that recruiters love.',
              link: '/products/profile-enhancer',
              label: 'Improve profile →',
            },
            {
              title: 'Add-ons & Integrations',
              desc: 'Cover letter writer, referral bot, interview coach, and integrations with HackerRank/LeetCode for automatic score import.',
              link: '/products/addons',
              label: 'Explore add-ons →',
            },
          ].map((item) => (
            <article key={item.title} className="products-card">
              <h3 className="products-card-heading">{item.title}</h3>
              <p className="products-card-text">{item.desc}</p>
              <div className="products-card-link">
                <Link href={item.link} className="text-amber-400 font-medium">
                  {item.label}
                </Link>
              </div>
            </article>
          ))}
        </div>

        {/* PLANS */}
        <section id="plans" className="products-plans">
          <h2 className="plans-title">Plans</h2>
          <p className="plans-desc">
            Choose a plan that fits your needs — from free tools to the full Offer Guarantee program.
          </p>

          <div className="plans-grid">
            <div className="plan-card">
              <div className="plan-name">Free</div>
              <div className="plan-info">Basic AI resume + limited mocks</div>
              <Link href="/signup" className="plan-link-outline">
                Get started
              </Link>
            </div>

            <div className="plan-card">
              <div className="plan-name">Pro</div>
              <div className="plan-info">Auto-apply + 200 mocks</div>
              <Link href="/checkout?plan=pro" className="plan-link-filled">
                Buy Pro
              </Link>
            </div>

            <div className="plan-card">
              <div className="plan-name">Elite</div>
              <div className="plan-info">
                Offer in 30 days or refund. Full suite + 1:1 coaching
              </div>
              <Link href="/checkout?plan=elite" className="plan-link-filled">
                Buy Elite
              </Link>
            </div>
          </div>
        </section>

        {/* FOOTER CTA */}
        <footer className="products-footer">
          <div className="footer-content">
            <div>
              <div className="footer-title">Ready to accelerate your placement?</div>
              <div className="footer-subtitle">
                Start with a free resume or choose a plan to go all-in.
              </div>
            </div>
            <Link href="/signup" className="btn-primary">
              Sign up
            </Link>
          </div>

          <div className="footer-copy">
            © {new Date().getFullYear()} PlacementGPT — All rights reserved.
          </div>
        </footer>
      </section>
    </main>
  );
}
