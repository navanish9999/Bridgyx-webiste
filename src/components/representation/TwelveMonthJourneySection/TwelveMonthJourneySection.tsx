import React, { useState } from 'react';
import type {
  JourneyPhase,
  JourneyPhaseDetail,
  RepresentationMattersLabels,
} from '../../utils/representationMattersTranslations';
import './TwelveMonthJourneySection.css';

interface TwelveMonthJourneySectionProps {
  copy: RepresentationMattersLabels;
  journeyDetails: Record<JourneyPhase, JourneyPhaseDetail>;
}

const JOURNEY_PHASES: JourneyPhase[] = ['foundation', 'development', 'growth', 'expansion'];

export default function TwelveMonthJourneySection({
  copy,
  journeyDetails,
}: TwelveMonthJourneySectionProps) {
  const [journeyPhase, setJourneyPhase] = useState<JourneyPhase>('foundation');

  return (
    <div className="rep-journey-panel">
      <div className="rep-journey-glow" />

      <div className="rep-journey-header">
        <div className="rep-journey-intro">
          <span className="rep-journey-eyebrow">{copy.journeyLabel}</span>
          <h2 className="rep-journey-title">{copy.journeyTitle}</h2>
          <p className="rep-journey-desc">{copy.journeyDesc}</p>
        </div>

        <div className="rep-journey-tabs">
          {JOURNEY_PHASES.map((phase) => (
            <button
              key={phase}
              onClick={() => setJourneyPhase(phase)}
              className={`rep-journey-tab ${
                journeyPhase === phase ? 'rep-journey-tab-active' : ''
              }`}
            >
              {copy.phaseLabels[phase]}
            </button>
          ))}
        </div>
      </div>

      <div className="rep-journey-content">
        <div className="rep-journey-summary">
          <div>
            <span className="rep-journey-months">{journeyDetails[journeyPhase].months}</span>
            <h3 className="rep-journey-phase-title">
              {journeyDetails[journeyPhase].title}
            </h3>
            <p className="rep-journey-phase-actions">
              {journeyDetails[journeyPhase].actions}
            </p>
          </div>

          <div className="rep-journey-footer-note">{copy.journeyFooter}</div>
        </div>

        <div className="rep-journey-objectives-box">
          <h4 className="rep-journey-objectives-title">{copy.journeyObjHeader}</h4>
          <div className="rep-journey-objectives-list">
            {journeyDetails[journeyPhase].objectives.map((obj, idx) => (
              <div key={idx} className="rep-journey-objective-item">
                <div className="rep-journey-objective-num">{idx + 1}</div>
                <span className="rep-journey-objective-text">{obj}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
