import React, { useState } from 'react';
import { Check, ArrowUpRight } from 'lucide-react';
import type { LanguageCode } from '../../../translations';
import {
  getEstimatesData,
  getExtraTranslation,
  getSectorName,
  getStageLabel,
  type GrowthProgramsLabels,
} from '../../utils/growthProgramsTranslations';
import './FeasibilityEstimatorSection.css';

interface FeasibilityEstimatorSectionProps {
  copy: GrowthProgramsLabels;
  language: LanguageCode;
  onContactClick: () => void;
}

const SECTORS = ['healthcare', 'beauty', 'manufacturing', 'tech'] as const;
const STAGES = ['early', 'mid', 'expansion'] as const;

export default function FeasibilityEstimatorSection({
  copy,
  language,
  onContactClick,
}: FeasibilityEstimatorSectionProps) {
  const [industry, setIndustry] = useState<string>('healthcare');
  const [stage, setStage] = useState<string>('early');

  const currentEstimates = getEstimatesData(language, industry, stage);

  return (
    <div id="roi-estimator-container" className="feasibility-estimator-panel">
      <div className="estimator-glow" />

      <div className="estimator-header">
        <span id="estimator-badge" className="estimator-badge">
          {copy.calcLabel}
        </span>
        <h2 id="estimator-title" className="estimator-title">
          {copy.calcTitle}
        </h2>
        <p id="estimator-description" className="estimator-description">
          {copy.calcDesc}
        </p>
      </div>

      <div className="estimator-layout">
        {/* Controls panel */}
        <div className="estimator-controls-card">
          <div>
            <label className="estimator-field-label">{copy.calcSector}</label>
            <div id="industry-selector-grid" className="estimator-sector-grid">
              {SECTORS.map((ind) => (
                <button
                  key={ind}
                  id={`industry-btn-${ind}`}
                  onClick={() => setIndustry(ind)}
                  className={`estimator-sector-btn ${
                    industry === ind ? 'estimator-sector-btn--active' : ''
                  }`}
                >
                  {getSectorName(language, ind)}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="estimator-field-label">{copy.calcStage}</label>
            <div id="stage-selector-container" className="estimator-stage-list">
              {STAGES.map((stId) => (
                <button
                  key={stId}
                  id={`stage-btn-${stId}`}
                  onClick={() => setStage(stId)}
                  className={`estimator-stage-btn ${
                    stage === stId ? 'estimator-stage-btn--active' : ''
                  }`}
                >
                  <span>{getStageLabel(language, stId)}</span>
                  {stage === stId && <Check className="estimator-stage-check" />}
                </button>
              ))}
            </div>
          </div>

          <div id="estimator-footnote" className="estimator-footnote">
            {getExtraTranslation(language, 'configFootnote')}
          </div>
        </div>

        {/* Estimates Display panel */}
        <div id="estimates-display-panel" className="estimator-display-card">
          <div>
            <div className="estimator-display-header">
              <div>
                <span id="rec-label" className="estimator-rec-label">
                  {copy.calcRec}
                </span>
                <h3 id="rec-value" className="estimator-rec-value">
                  {currentEstimates.recommended}
                </h3>
              </div>
              <div className="estimator-timeline-box">
                <span id="timeline-label" className="estimator-timeline-label">
                  {copy.calcTimeline}
                </span>
                <span id="timeline-value" className="estimator-timeline-value">
                  {currentEstimates.timeline}
                </span>
              </div>
            </div>

            <div className="estimator-details">
              <div>
                <span id="deliverables-label" className="estimator-section-label">
                  {copy.calcDelLabel}
                </span>
                <ul id="estimates-deliverables-list" className="estimator-list">
                  {currentEstimates.deliverables.map((del, i) => (
                    <li key={i} className="estimator-list-item">
                      <Check className="estimator-list-check" />
                      <span>{del}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <span id="outcomes-label" className="estimator-section-label">
                  {copy.calcOutcomeLabel}
                </span>
                <ul
                  id="estimates-outcomes-list"
                  className="estimator-list estimator-list--outcomes"
                >
                  {currentEstimates.outcomes.map((out, i) => (
                    <li key={i} className="estimator-list-item">
                      <span className="estimator-list-dot" />
                      <span>{out}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div id="estimates-footer" className="estimator-footer">
            <span id="client-side-label" className="estimator-client-side">
              {getExtraTranslation(language, 'configClientSide')}
            </span>
            <button
              id="lock-scope-button"
              onClick={onContactClick}
              className="estimator-lock-btn"
            >
              <span>{getExtraTranslation(language, 'configLockScope')}</span>
              <ArrowUpRight className="estimator-lock-icon" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
