import React from 'react';
import { Shield, Lock, Eye, ArrowRight } from 'lucide-react';
import './PrivacyPolicy.css';

export default function PrivacyPolicy() {
  return (
    <div id="privacy-policy-view" className="privacy-page">
      <div className="privacy-container">
        {/* HEADER SECTION */}
        <div className="privacy-header">
          <span className="privacy-eyebrow">LEGAL ARCHITECTURE</span>
          <h1 className="privacy-title">Privacy Policy</h1>
          <p className="privacy-subtitle">
            This document outlines how BRIDGYX governs, protects, and handles commercial data,
            intellectual property, and institutional credentials. Effective July 2026.
          </p>
        </div>

        {/* CONTENT */}
        <div className="privacy-body">
          <div className="privacy-highlights-grid">
            <div className="privacy-highlight-card">
              <Lock className="privacy-highlight-icon" />
              <div className="privacy-highlight-title">Strict NDA Integration</div>
              <p className="privacy-highlight-desc">
                All client portfolios, pricing structures, and product formulations are protected
                under immediate Non-Disclosure Agreements.
              </p>
            </div>
            <div className="privacy-highlight-card">
              <Shield className="privacy-highlight-icon" />
              <div className="privacy-highlight-title">Regulatory Compliant</div>
              <p className="privacy-highlight-desc">
                We execute all commercial development activities in full alignment with local
                regulatory and security standards in India.
              </p>
            </div>
            <div className="privacy-highlight-card">
              <Eye className="privacy-highlight-icon" />
              <div className="privacy-highlight-title">Zero-Exposure Policy</div>
              <p className="privacy-highlight-desc">
                Your proprietary trade secrets and corporate intellectual assets are never shared
                with unauthorized market distributors or buyers.
              </p>
            </div>
          </div>

          <section className="privacy-section">
            <h2 className="privacy-section-title">1. Corporate Information &amp; Data Collection</h2>
            <p>
              BRIDGYX collects necessary organizational and commercial data to execute corporate
              expansion and market representation campaigns. We do not gather generic consumer
              tracker files. The institutional data we process includes:
            </p>
            <ul className="privacy-list">
              <li className="privacy-list-item">
                <ArrowRight className="privacy-list-icon" />
                <span>Corporate identification, tax registry details, and regulatory certificates.</span>
              </li>
              <li className="privacy-list-item">
                <ArrowRight className="privacy-list-icon" />
                <span>
                  Product portfolios, pricing models, supply chain specifications, and technical
                  formulations.
                </span>
              </li>
              <li className="privacy-list-item">
                <ArrowRight className="privacy-list-icon" />
                <span>Executive contact data, professional emails, and correspondence.</span>
              </li>
            </ul>
          </section>

          <section className="privacy-section">
            <h2 className="privacy-section-title">
              2. Data Utilization &amp; Commercial Representation
            </h2>
            <p>
              We utilize collected commercial information to design, propose, and execute localized
              business development strategies. Specifically, BRIDGYX utilizes your data to:
            </p>
            <ul className="privacy-list">
              <li className="privacy-list-item">
                <ArrowRight className="privacy-list-icon" />
                <span>
                  Establish direct business development pipelines with premium corporate accounts and
                  authorized distributors.
                </span>
              </li>
              <li className="privacy-list-item">
                <ArrowRight className="privacy-list-icon" />
                <span>
                  Represent and present your corporate solutions to pre-vetted buyers.
                </span>
              </li>
              <li className="privacy-list-item">
                <ArrowRight className="privacy-list-icon" />
                <span>Compile rigorous market fit assessments and regulatory checks.</span>
              </li>
            </ul>
          </section>

          <section className="privacy-section">
            <h2 className="privacy-section-title">3. Security &amp; Safeguards</h2>
            <p>
              BRIDGYX implements robust security protocols to protect sensitive enterprise
              parameters against loss, unauthorized access, or leakage. Your documentation is stored
              on secured, sandboxed corporate environments with restricted role-based permissions.
            </p>
          </section>

          <section className="privacy-section">
            <h2 className="privacy-section-title">4. Client Rights &amp; Direct Contact</h2>
            <p>
              Clients retain full ownership of their proprietary commercial data. You have the right
              to inspect, edit, or command the absolute deletion of your records from our systems at
              any stage of our relationship.
            </p>
            <p>
              For immediate assistance regarding data clearance or information security, contact our
              direct representation desk at{' '}
              <a href="mailto:business@bridgyx.in" className="privacy-email-link">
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
