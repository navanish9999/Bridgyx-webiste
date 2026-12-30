import React from 'react';
import { CheckCircle, AlertTriangle } from 'lucide-react';
import type {
  RepresentationMattersLabels,
  RepresentationProblem,
} from '../../utils/representationMattersTranslations';
import './RepresentationComparisonSection.css';

interface RepresentationComparisonSectionProps {
  copy: RepresentationMattersLabels;
  traditionalProblems: RepresentationProblem[];
  representationPillars: RepresentationProblem[];
}

export default function RepresentationComparisonSection({
  copy,
  traditionalProblems,
  representationPillars,
}: RepresentationComparisonSectionProps) {
  return (
    <div className="rep-comparison-grid">
      <div className="rep-traditional-card">
        <div className="rep-traditional-head">
          <AlertTriangle className="rep-head-icon" />
          <h2 className="rep-traditional-heading">{copy.tradTitle}</h2>
        </div>

        <div className="rep-list">
          {traditionalProblems.map((prob) => (
            <div key={prob.id} className="rep-traditional-item">
              <h3 className="rep-traditional-item-title">
                <span className="rep-dot-red" />
                {prob.title}
              </h3>
              <p className="rep-traditional-item-desc">{prob.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="rep-bridgyx-card">
        <div className="rep-bridgyx-glow" />

        <div className="rep-bridgyx-head">
          <CheckCircle className="rep-head-icon" />
          <h2 className="rep-bridgyx-heading">{copy.bridTitle}</h2>
        </div>

        <div className="rep-list">
          {representationPillars.map((pillar) => (
            <div key={pillar.id} className="rep-bridgyx-item">
              <h3 className="rep-bridgyx-item-title">
                <span className="rep-dot-gold" />
                {pillar.title}
              </h3>
              <p className="rep-bridgyx-item-desc">{pillar.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
