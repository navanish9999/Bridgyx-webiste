import React from 'react';
import type { HomeHubTranslations } from '../../utils/homeHubTranslations';
import './CorePillarsSection.css';

interface CorePillarsSectionProps {
  copy: HomeHubTranslations;
}

export default function CorePillarsSection({ copy }: CorePillarsSectionProps) {
  return (
    <section className="core-pillars-section">
      <div className="core-pillars-container">
        <div className="core-pillars-header">
          <span className="core-pillars-eyebrow">{copy.pillarsLabel}</span>
          <h2 className="core-pillars-title">{copy.pillarsTitle}</h2>
          <p className="core-pillars-desc">{copy.pillarsDesc}</p>
        </div>

        <div className="core-pillars-grid">
          {copy.pillars.map((pillar) => (
            <div key={pillar.number} className="core-pillar-card">
              <div>
                <span className="core-pillar-num">{pillar.number}</span>
                <h3 className="core-pillar-title">{pillar.title}</h3>
                <p className="core-pillar-desc">{pillar.desc}</p>
              </div>
              <div className="core-pillar-footer">
                <span className="core-pillar-tag">{pillar.tag}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
