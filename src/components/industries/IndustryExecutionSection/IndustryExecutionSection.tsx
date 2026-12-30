import React from 'react';
import { ArrowRight, Compass } from 'lucide-react';
import type { IndustryPageData } from '../../../data/industriesData';
import './IndustryExecutionSection.css';

interface IndustryExecutionSectionProps {
  industry: IndustryPageData;
  onLinkClick: (e: React.MouseEvent<HTMLAnchorElement>, route: string) => void;
}

export default function IndustryExecutionSection({
  industry,
  onLinkClick,
}: IndustryExecutionSectionProps) {
  return (
    <>
      {/* Relevant BRIDGYX Services */}
      <section className="industry-services-section" aria-labelledby="services-heading">
        <div className="industry-services-header">
          <span className="industry-services-eyebrow">RELEVANT SERVICES</span>
          <h2 id="services-heading" className="industry-services-heading">
            BRIDGYX Commercial Services for {industry.shortTitle}
          </h2>
        </div>

        <div className="industry-services-grid">
          {industry.services.map((service, idx) => (
            <div key={service.title} className="industry-service-card">
              <span className="industry-service-index">0{idx + 1}</span>
              <h3 className="industry-service-title">{service.title}</h3>
              <p className="industry-service-desc">{service.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How BRIDGYX Executes */}
      <section className="industry-execution-panel" aria-labelledby="execution-heading">
        <div className="industry-execution-layout">
          <div className="industry-execution-intro">
            <div className="industry-execution-meta">
              <Compass className="industry-execution-meta-icon" />
              <span className="industry-execution-meta-label">ON-GROUND MODEL</span>
            </div>
            <h2 id="execution-heading" className="industry-execution-heading">
              How BRIDGYX Executes in India
            </h2>
            <p className="industry-execution-desc">
              We operate under your brand banner as an accountable India business development team —
              converting strategy into qualified commercial partnerships.
            </p>
            <a
              href="/why-representation"
              onClick={(e) => onLinkClick(e, 'why-representation')}
              className="industry-execution-link"
            >
              <span>View Our 5-Step Methodology</span>
              <ArrowRight className="industry-execution-link-arrow" />
            </a>
          </div>
          <div className="industry-execution-steps">
            {industry.howBridgyxExecutes.map((step, idx) => (
              <div key={idx} className="industry-execution-step">
                <span className="industry-execution-step-num">{idx + 1}</span>
                <p className="industry-execution-step-text">{step}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
