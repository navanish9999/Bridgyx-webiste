import React from 'react';
import { Check, ArrowUpRight } from 'lucide-react';
import type {
  GrowthProgramsLabels,
  LocalizedProgram,
} from '../../utils/growthProgramsTranslations';
import './ProgramCardsGrid.css';

interface ProgramCardsGridProps {
  copy: GrowthProgramsLabels;
  programs: LocalizedProgram[];
  onContactClick: () => void;
}

export default function ProgramCardsGrid({
  copy,
  programs,
  onContactClick,
}: ProgramCardsGridProps) {
  return (
    <div id="programs-cards-grid" className="program-cards-grid">
      {programs.map((prog) => {
        const isGrowthPartner = prog.id === 'growth-partner';
        return (
          <div
            key={prog.id}
            id={`program-card-${prog.id}`}
            className={`program-card ${
              isGrowthPartner ? 'program-card--featured' : 'program-card--standard'
            }`}
          >
            {isGrowthPartner && <div className="program-card-glow" />}

            <div>
              <div className="program-card-badge-row">
                <span
                  className={`program-card-badge ${
                    isGrowthPartner
                      ? 'program-card-badge--featured'
                      : 'program-card-badge--standard'
                  }`}
                >
                  {prog.badge}
                </span>
              </div>

              <h2 className="program-card-title">{prog.name}</h2>
              <p
                className={`program-card-tagline ${
                  isGrowthPartner ? 'program-card-tagline--featured' : ''
                }`}
              >
                {prog.tagline}
              </p>

              <div
                className={`program-card-divider ${
                  isGrowthPartner ? 'program-card-divider--featured' : ''
                }`}
              />

              <div className="program-card-section">
                <span className="program-card-section-label">{copy.progObjective}</span>
                <p
                  className={`program-card-section-text ${
                    isGrowthPartner ? 'program-card-section-text--featured' : ''
                  }`}
                >
                  {prog.objective}
                </p>
              </div>

              <div className="program-card-section">
                <span className="program-card-section-label">{copy.progBestSuited}</span>
                <p
                  className={`program-card-section-text ${
                    isGrowthPartner ? 'program-card-section-text--featured' : ''
                  }`}
                >
                  {prog.bestSuitedFor}
                </p>
              </div>

              <div className="program-card-section--deliverables">
                <span className="program-card-section-label program-card-section-label--deliverables">
                  {copy.progDeliverables}
                </span>
                <ul className="program-card-deliverables">
                  {prog.deliverables.map((del, dIdx) => (
                    <li key={dIdx} className="program-card-deliverable-item">
                      <Check
                        className={`program-card-deliverable-icon ${
                          isGrowthPartner ? 'program-card-deliverable-icon--featured' : ''
                        }`}
                      />
                      <span
                        className={`program-card-section-text ${
                          isGrowthPartner ? 'program-card-section-text--featured' : ''
                        }`}
                      >
                        {del}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div
              className={`program-card-footer ${
                isGrowthPartner ? 'program-card-footer--featured' : ''
              }`}
            >
              <div className="program-card-footer-inner">
                <div>
                  <span className="program-card-timeline-label">{copy.progTimeline}</span>
                  <span
                    className={`program-card-timeline-value ${
                      isGrowthPartner ? 'program-card-timeline-value--featured' : ''
                    }`}
                  >
                    {prog.timeline}
                  </span>
                </div>

                <button
                  id={`btn-enquire-${prog.id}`}
                  onClick={onContactClick}
                  className={`program-card-cta ${
                    isGrowthPartner ? 'program-card-cta--featured' : 'program-card-cta--standard'
                  }`}
                >
                  <span>{isGrowthPartner ? copy.btnPartnerProgram : copy.btnAccessProgram}</span>
                  <ArrowUpRight className="program-card-cta-icon" />
                </button>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
