
import './about-page.css'

export default function AboutPage() {
  return (
    <main className="about-container">
      <section className="about-wrapper">
        <div className="about-hero-grid">
          <div>
            <h1 className="about-title">About PlacementGPT</h1>
            <p className="about-subtitle">
              PlacementGPT gives B.Tech CSE & IT freshers a data-driven, AI-first path to real job offers.
              We combine intelligent resume optimization, company-specific mock tests and an automated
              application engine so students get placed faster — and with confidence.
            </p>

            <div className="about-cta">
              <a href="/launch" className="btn-primary">Get started</a>
              <a href="#team" className="btn-secondary">Meet the team</a>
            </div>
          </div>

          <div className="about-hero-card">
            <div className="about-card-inner">
              <div className="about-card-title">PLACEMENTGPT</div>
              <div className="about-card-desc">Turning profiles into offers — fast.</div>
            </div>
          </div>
        </div>

        <div className="about-mission-grid">
          <div className="about-mission-card">
            <h3>Our Mission</h3>
            <p>Make high-quality tech placements accessible to every CSE & IT fresher in India.</p>
          </div>
          <div className="about-mission-card">
            <h3>Our Vision</h3>
            <p>Become the single most trusted platform for entry-level tech hiring — delivering measurable outcomes.</p>
          </div>
          <div className="about-mission-card">
            <h3>Our Promise</h3>
            <p>Offer in 30 days or your money back — backed by data, automation and personalized coaching.</p>
          </div>
        </div>

        <div className="about-how">
          <h2>How PlacementGPT works</h2>
          <div className="about-how-grid">
            <div className="about-step">
              <div className="step-title">1. Import</div>
              <p>Connect your LinkedIn (or paste URL). We extract skills, education and projects.</p>
            </div>
            <div className="about-step">
              <div className="step-title">2. Optimize</div>
              <p>AI-tailored resume + ATS score improvement and role-specific cover letters.</p>
            </div>
            <div className="about-step">
              <div className="step-title">3. Apply & Practice</div>
              <p>Auto-apply to matched jobs while you practice company-specific mocks and interviews.</p>
            </div>
          </div>
        </div>

        <div className="about-metrics-grid">
          <div className="metric-card">
            <div className="metric-value">10K+</div>
            <div className="metric-label">Students placed</div>
          </div>
          <div className="metric-card">
            <div className="metric-value">92%</div>
            <div className="metric-label">Success rate</div>
          </div>
          <div className="metric-card">
            <div className="metric-value">₹0</div>
            <div className="metric-label">Setup cost for colleges</div>
          </div>
        </div>

        <div id="team" className="about-team">
          <h2>Meet the team</h2>
          <p>A small group of engineers, ex-recruiters and growth folks obsessed with making placements happen.</p>

          <div className="about-team-grid">
            <div className="team-member">
              <div className="avatar">AR</div>
              <div className="name">Ankit Saini</div>
              <div className="role">Founder • Product & AI</div>
            </div>
            <div className="team-member">
              <div className="avatar">RV</div>
              <div className="name">Ravi Lambe</div>
              <div className="role">CTO • Platform</div>
            </div>
            <div className="team-member">
              <div className="avatar">SM</div>
              <div className="name">Simran Mehta</div>
              <div className="role">Head of Growth</div>
            </div>
            <div className="team-member">
              <div className="avatar">AK</div>
              <div className="name">Akash Kumar</div>
              <div className="role">Head of Partnerships</div>
            </div>
          </div>
        </div>

        <div className="about-faq">
          <h2>Frequently asked questions</h2>
          <div className="faq-item">
            <details>
              <summary>How does the 30-day guarantee work?</summary>
              <p>We run a tailored campaign of applications, mocks and interviewer coaching. If no offer within 30 days on the Elite plan, you’re eligible for a full refund — terms apply.</p>
            </details>
          </div>
          <div className="faq-item">
            <details>
              <summary>Is scraping LinkedIn legal?</summary>
              <p>We prefer using official APIs and explicit user consent. For scraping, we recommend you provide your LinkedIn export or connect via OAuth to stay compliant.</p>
            </details>
          </div>
          <div className="faq-item">
            <details>
              <summary>Which colleges do you work with?</summary>
              <p>We partner with a growing list of colleges across India — from Tier-1 NITs to private engineering colleges. Contact our partnerships team to get started.</p>
            </details>
          </div>
        </div>

        <footer className="about-footer">
          <div className="footer-content">
            <div>
              <div className="footer-title">Ready to get your offer?</div>
              <div className="footer-subtitle">Sign up, import your LinkedIn and we’ll handle the rest.</div>
            </div>
            <a href="/signup" className="btn-primary">Sign up</a>
          </div>
          <div className="footer-copy">© {new Date().getFullYear()} PlacementGPT — All rights reserved.</div>
        </footer>
      </section>
    </main>
  )
}

