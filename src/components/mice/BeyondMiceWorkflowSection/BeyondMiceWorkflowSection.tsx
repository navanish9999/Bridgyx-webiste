import React from 'react';
import {
  formatMiceStageLabel,
  type MiceEcosystemTranslations,
} from '../../utils/miceEcosystemTranslations';
import './BeyondMiceWorkflowSection.css';

interface BeyondMiceWorkflowSectionProps {
  copy: MiceEcosystemTranslations;
}

export default function BeyondMiceWorkflowSection({
  copy,
}: BeyondMiceWorkflowSectionProps) {
  return (
    <div className="beyond-mice-panel">
      <div className="beyond-mice-glow" />

      <div className="beyond-mice-header">
        <span className="beyond-mice-eyebrow">{copy.workflowEyebrow}</span>
        <h2 className="beyond-mice-title">{copy.workflowTitle}</h2>
        <p className="beyond-mice-desc">{copy.workflowDesc}</p>
      </div>

      <div className="beyond-mice-steps-grid">
        {copy.workflowSteps.map((step) => (
          <div key={step.num} className="beyond-mice-step-card">
            <div>
              <span className="beyond-mice-step-badge">
                {formatMiceStageLabel(copy.stagePrefix, step.num)}
              </span>
              <h3 className="beyond-mice-step-title">{step.title}</h3>
              <p className="beyond-mice-step-desc">{step.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
