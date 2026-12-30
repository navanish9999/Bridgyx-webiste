import React from 'react';
import { CheckCircle, Scale, Clock } from 'lucide-react';
import './TermsOfEngagement.css';

export default function TermsOfEngagement() {
  return (
    <div id="terms-of-engagement-view" className="terms-page">
      <div className="terms-container">
        {/* HEADER SECTION */}
        <div className="terms-header">
          <span className="terms-eyebrow">OPERATIONAL FRAMES</span>
          <h1 className="terms-title">Terms of Engagement</h1>
          <p className="terms-subtitle">
            The legal and operational guidelines governing active corporate representation and
            commercial growth programs managed by BRIDGYX in India.
          </p>
        </div>

        {/* CONTENT */}
        <div className="terms-body">
          <div className="terms-highlights-grid">
            <div className="terms-highlight-card">
              <Clock className="terms-highlight-icon" />
              <div className="terms-highlight-title">12-Month Cycles</div>
              <p className="terms-highlight-desc">
                Strategic campaigns require a structured, 12-month horizon to establish brand trust
                and lock in recurring distributors.
              </p>
            </div>
            <div className="terms-highlight-card">
              <CheckCircle className="terms-highlight-icon" />
              <div className="terms-highlight-title">Execution Guarantee</div>
              <p className="terms-highlight-desc">
                We define measurable commercial outcomes, monthly progress logs, and complete
                dedicated executive deployment.
              </p>
            </div>
            <div className="terms-highlight-card">
              <Scale className="terms-highlight-icon" />
              <div className="terms-highlight-title">Absolute Compliance</div>
              <p className="terms-highlight-desc">
                All client relationships operate in complete conformity with corporate tax laws,
                customs, and CDSCO rules.
              </p>
            </div>
          </div>

          <section className="terms-section">
            <h2 className="terms-section-title">
              1. Professional Scope &amp; Active Representation
            </h2>
            <p>
              BRIDGYX operates solely as an on-ground business development and corporate
              representation force in India. All actions are authorized and coordinated through
              direct client sign-off. We do not provide passive consultancy reports; we actively
              construct commercial networks, engage target distributors, and execute negotiation
              pipelines.
            </p>
          </section>

          <section className="terms-section">
            <h2 className="terms-section-title">2. Program Structure &amp; Engagement</h2>
            <p>Depending on the chosen structure:</p>
            <ul className="terms-list">
              <li>
                <strong>Market Access Program:</strong> Structured over a fixed 3-to-4 month span to
                establish market viability, profile initial distributor pools, and conduct
                face-to-face hosted mission meetings.
              </li>
              <li>
                <strong>Growth Partner Program:</strong> Operates on an ongoing, annual renewable
                cycle. Features a dedicated commercial director representing your brand in India to
                continuously generate and lock in sales volume.
              </li>
            </ul>
          </section>

          <section className="terms-section">
            <h2 className="terms-section-title">3. Commercial Integrity &amp; Exclusivity</h2>
            <p>
              To safeguard commercial focus, BRIDGYX commits to a strict conflict-of-interest
              exclusion framework. We will not actively represent directly competing brands within
              the exact same product segment and market tier concurrently.
            </p>
          </section>

          <section className="terms-section">
            <h2 className="terms-section-title">4. Client Commitments &amp; Input Requirements</h2>
            <p>
              Clients must supply necessary product specifications, active catalog resources, pricing
              models, and certifications required to legally navigate the Indian market. Delay in
              providing these resources may alter planned timeline estimations.
            </p>
          </section>

          <section className="terms-section">
            <h2 className="terms-section-title">5. Governing Jurisdictions</h2>
            <p>
              These Terms are governed by and construed in accordance with the laws of Bengaluru,
              Karnataka, India, under standard arbitration procedures.
            </p>
            <p>
              For corporate desk review or to customize your specific engagement terms, submit your
              draft portfolio parameters directly to{' '}
              <a href="mailto:business@bridgyx.in" className="terms-email-link">
                business@bridgyx.in
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
