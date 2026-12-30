import React from 'react';
import { Building } from 'lucide-react';
import type { MiceEcosystemTranslations } from '../../utils/miceEcosystemTranslations';
import './MiceCohortsAndReachSection.css';

interface MiceCohortsAndReachSectionProps {
  copy: MiceEcosystemTranslations;
}

export default function MiceCohortsAndReachSection({
  copy,
}: MiceCohortsAndReachSectionProps) {
  return (
    <div className="mice-cohorts-grid">
      {/* Target Industries */}
      <div className="mice-cohorts-card">
        <span className="mice-cohorts-eyebrow">{copy.targetCohortsLabel}</span>
        <h2 className="mice-cohorts-title">{copy.miceScope}</h2>

        <div className="mice-industries-grid">
          {copy.industries.map((ind, i) => (
            <div key={i} className="mice-industry-card">
              <div className="mice-industry-icon-wrap">
                <Building className="mice-industry-icon" />
              </div>
              <span className="mice-industry-name">{ind.name}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Countries We Connect */}
      <div className="mice-cohorts-card">
        <span className="mice-cohorts-eyebrow">{copy.globalReachLabel}</span>
        <h2 className="mice-cohorts-title">{copy.miceCountryLabel}</h2>

        <div className="mice-countries-list">
          {copy.countries.map((country, i) => (
            <div key={i} className="mice-country-card">
              <div>
                <h3 className="mice-country-name">{country.name}</h3>
                <p className="mice-country-desc">{country.desc}</p>
              </div>
              <span className="mice-country-status">{country.status}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
