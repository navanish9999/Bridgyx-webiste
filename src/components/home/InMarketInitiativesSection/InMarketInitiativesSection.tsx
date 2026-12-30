import React from 'react';
import { ArrowRight } from 'lucide-react';
import { initiatives } from '../../../data/blueprintData';
import type { LanguageCode } from '../../../translations';
import {
  getInitiativeTranslation,
  type HomeHubTranslations,
} from '../../utils/homeHubTranslations';
import './InMarketInitiativesSection.css';

interface InMarketInitiativesSectionProps {
  copy: HomeHubTranslations;
  language: LanguageCode;
  onLearnMore: (tabId: string) => void;
}

export default function InMarketInitiativesSection({
  copy,
  language,
  onLearnMore,
}: InMarketInitiativesSectionProps) {
  return (
    <section className="initiatives-section">
      <div className="initiatives-header">
        <div className="initiatives-header-copy">
          <span className="initiatives-eyebrow">{copy.pipelineLabel}</span>
          <h2 className="initiatives-title">{copy.pipelineTitle}</h2>
          <p className="initiatives-desc">{copy.pipelineDesc}</p>
        </div>
        <button
          onClick={() => onLearnMore('why-representation')}
          className="initiatives-action-btn"
        >
          <span>{copy.btnRepCase}</span>
          <ArrowRight className="initiatives-btn-icon" />
        </button>
      </div>

      <div className="initiatives-grid">
        {initiatives.map((init) => {
          const localized = getInitiativeTranslation(init.id, language);
          return (
            <div key={init.id} className="initiative-card">
              <div>
                <div className="initiative-card-top">
                  <span className="initiative-badge">
                    {localized.industry.split(' ')[0]}
                  </span>
                  <span className="initiative-progress-num">{init.progress}%</span>
                </div>

                <h3 className="initiative-title">{localized.subType}</h3>
                <p className="initiative-desc">{localized.description}</p>
              </div>

              <div>
                <div className="initiative-progress-track">
                  <div
                    className="initiative-progress-fill"
                    style={{ width: `${init.progress}%` }}
                  />
                </div>
                <div className="initiative-phase">{localized.phase}</div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
