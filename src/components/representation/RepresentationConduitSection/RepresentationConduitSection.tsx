import React from 'react';
import { ChevronRight } from 'lucide-react';
import type { RepresentationMattersLabels } from '../../utils/representationMattersTranslations';
import './RepresentationConduitSection.css';

interface RepresentationConduitSectionProps {
  copy: RepresentationMattersLabels;
}

export default function RepresentationConduitSection({
  copy,
}: RepresentationConduitSectionProps) {
  return (
    <div className="rep-conduit-box">
      <span className="rep-conduit-label">{copy.flowLabel}</span>
      <h2 className="rep-conduit-title">{copy.flowTitle}</h2>

      <div className="rep-conduit-flow">
        <div className="rep-conduit-node">
          <span className="rep-conduit-node-eyebrow">{copy.flowCompany}</span>
          <div className="rep-conduit-node-title">{copy.flowPrincipal}</div>
        </div>

        <ChevronRight className="rep-conduit-arrow" />

        <div className="rep-conduit-hub">
          <span className="rep-conduit-hub-eyebrow">{copy.flowConductor}</span>
          <div className="rep-conduit-hub-title">{copy.flowTeam}</div>
          <p className="rep-conduit-hub-desc">{copy.flowDesc}</p>
        </div>

        <ChevronRight className="rep-conduit-arrow" />

        <div className="rep-conduit-node">
          <span className="rep-conduit-node-eyebrow">{copy.flowEcosystem}</span>
          <div className="rep-conduit-node-title">{copy.flowMarketSpace}</div>
        </div>
      </div>

      <p className="rep-conduit-bottom">{copy.flowBottomText}</p>
    </div>
  );
}
