import React from 'react';
import { ArrowRight, Building2, ChevronRight, Globe2, ShieldCheck, Layers } from 'lucide-react';
import { ADJACENT_SECTORS, PRIMARY_INDUSTRIES } from '../../data/industriesData';
import './IndustriesHub.css';

interface IndustriesHubProps {
  onNavigate: (route: string) => void;
  onContactClick: () => void;
}

export default function IndustriesHub({ onNavigate, onContactClick }: IndustriesHubProps) {
  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, route: string) => {
    e.preventDefault();
    onNavigate(route);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="industries-hub-page">
      <div className="industries-hub-container">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="industries-breadcrumb">
          <ol className="industries-breadcrumb-list">
            <li>
              <a
                href="/"
                onClick={(e) => handleLinkClick(e, 'overview')}
                className="industries-breadcrumb-link"
              >
                Home
              </a>
            </li>
            <li>
              <ChevronRight className="industries-breadcrumb-sep" />
            </li>
            <li className="industries-breadcrumb-current" aria-current="page">
              Industries
            </li>
          </ol>
        </nav>

        {/* Page Header */}
        <div className="industries-hub-header">
          <span className="industries-hub-eyebrow">SECTOR-SPECIFIC EXECUTION</span>
          <h1 className="industries-hub-title">Industries We Serve for India Market Entry</h1>
          <p className="industries-hub-subtitle">
            Every sector in India runs on distinct distributor structures, buyer procurement cycles,
            and compliance prerequisites. BRIDGYX executes targeted B2B business development,
            importer identification, and local representation across priority international export
            industries.
          </p>
        </div>

        {/* 6 Priority Industry Landing Pages */}
        <section className="industries-priority-section" aria-labelledby="priority-sectors-heading">
          <div className="industries-section-header">
            <div>
              <span className="industries-section-eyebrow">PRIORITY ENTRY CLUSTERS</span>
              <h2 id="priority-sectors-heading" className="industries-section-title">
                Dedicated India Market Entry Pathways
              </h2>
            </div>
            <p className="industries-section-note">
              Explore sector-specific challenges, distribution opportunities, and execution
              frameworks tailored to international B2B suppliers and brands.
            </p>
          </div>

          <div className="industries-priority-grid">
            {PRIMARY_INDUSTRIES.map((industry, idx) => (
              <a
                key={industry.slug}
                href={industry.path}
                onClick={(e) => handleLinkClick(e, industry.path.slice(1))}
                className="industries-priority-card"
              >
                <div>
                  <div className="industries-priority-card-top">
                    <span className="industries-priority-card-badge">{industry.badge}</span>
                    <span className="industries-priority-card-index">0{idx + 1}</span>
                  </div>
                  <h3 className="industries-priority-card-title">{industry.shortTitle}</h3>
                  <p className="industries-priority-card-desc">{industry.subtitle}</p>
                </div>

                <div className="industries-priority-card-footer">
                  <span>Explore India Entry Strategy</span>
                  <ArrowRight className="industries-priority-card-arrow" />
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* Additional B2B Sectors Covered */}
        <section className="industries-adjacent-section" aria-labelledby="adjacent-sectors-heading">
          <div className="industries-adjacent-header">
            <span className="industries-adjacent-eyebrow">BROADER B2B COVERAGE</span>
            <h2 id="adjacent-sectors-heading" className="industries-adjacent-title">
              Additional Industrial &amp; Export Sectors
            </h2>
            <p className="industries-adjacent-desc">
              Beyond our six core clusters, our India business development desk structures custom
              distributor searches, buyer identification, and market validation mandates across
              these international B2B industries.
            </p>
          </div>

          <div className="industries-adjacent-grid">
            {ADJACENT_SECTORS.map((sector) => (
              <div key={sector.title} className="industries-adjacent-card">
                <div>
                  <div className="industries-adjacent-focus">
                    <Layers className="industries-adjacent-focus-icon" />
                    <span className="industries-adjacent-focus-text">{sector.entryFocus}</span>
                  </div>
                  <h3 className="industries-adjacent-card-title">{sector.title}</h3>
                  <p className="industries-adjacent-card-desc">{sector.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Target Markets & Positioning Strip */}
        <section className="industries-bottom-grid">
          <div className="industries-markets-card">
            <div className="industries-meta-row">
              <Globe2 className="industries-meta-icon" />
              <span className="industries-meta-label">INTERNATIONAL SOURCE MARKETS</span>
            </div>
            <h2 className="industries-markets-title">Representing Global Companies Entering India</h2>
            <p className="industries-markets-desc">
              BRIDGYX partners with international manufacturers, export-oriented SMEs, mid-sized
              enterprises, and B2B suppliers from the United States, South Korea, Japan, Germany,
              the United Kingdom, France, Italy, the Netherlands, Sweden, Switzerland, Singapore,
              and other global trade hubs.
            </p>
            <div className="industries-links-row">
              <a
                href="/why-representation"
                onClick={(e) => handleLinkClick(e, 'why-representation')}
                className="industries-inline-link"
              >
                <span>Why Local Representation Matters</span>
                <ArrowRight className="industries-inline-link-arrow" />
              </a>
              <a
                href="/programs"
                onClick={(e) => handleLinkClick(e, 'programs')}
                className="industries-inline-link"
              >
                <span>Compare India Market Entry Programs</span>
                <ArrowRight className="industries-inline-link-arrow" />
              </a>
              <a
                href="/mice"
                onClick={(e) => handleLinkClick(e, 'mice')}
                className="industries-inline-link"
              >
                <span>B2B Trade Missions &amp; MICE</span>
                <ArrowRight className="industries-inline-link-arrow" />
              </a>
            </div>
          </div>

          <div className="industries-partner-card">
            <div>
              <div className="industries-meta-row">
                <ShieldCheck className="industries-meta-icon" />
                <span className="industries-meta-label">EXECUTION PARTNER</span>
              </div>
              <h2 className="industries-partner-title">Discuss Your India Market Entry</h2>
              <p className="industries-partner-desc">
                We operate strictly as your on-ground India market-entry and business development
                execution partner — not a digital marketing agency, recruitment firm, or general
                trading company.
              </p>
            </div>
            <button onClick={onContactClick} className="industries-cta-btn">
              <Building2 className="industries-cta-icon" />
              <span>Schedule a Consultation</span>
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}
