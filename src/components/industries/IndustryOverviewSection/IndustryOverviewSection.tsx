import React from 'react';
import {
  CheckCircle2,
  AlertTriangle,
  TrendingUp,
  Briefcase,
} from 'lucide-react';
import type { IndustryPageData } from '../../../data/industriesData';
import './IndustryOverviewSection.css';

interface IndustryOverviewSectionProps {
  industry: IndustryPageData;
}

export default function IndustryOverviewSection({
  industry,
}: IndustryOverviewSectionProps) {
  return (
    <>
      {/* Overview + Target Profiles */}
      <section className="industry-overview-grid" aria-labelledby="overview-heading">
        <div className="industry-overview-body">
          <span className="industry-overview-eyebrow">INDUSTRY OVERVIEW</span>
          <h2 id="overview-heading" className="industry-overview-heading">
            Entering the Indian {industry.shortTitle} Market
          </h2>
          {industry.overview.map((paragraph, idx) => (
            <p key={idx} className="industry-overview-paragraph">
              {paragraph}
            </p>
          ))}
        </div>

        <div className="industry-profiles-card">
          <div className="industry-profiles-meta">
            <Briefcase className="industry-profiles-meta-icon" />
            <span className="industry-profiles-meta-label">WHO WE REPRESENT</span>
          </div>
          <h3 className="industry-profiles-title">Target International Company Profiles</h3>
          <ul className="industry-profiles-list">
            {industry.targetProfiles.map((profile) => (
              <li key={profile} className="industry-profiles-item">
                <CheckCircle2 className="industry-profiles-check" />
                <span>{profile}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Challenges & Opportunities Split */}
      <section className="industry-split-grid">
        <div className="industry-challenges-card">
          <div className="industry-challenges-header">
            <AlertTriangle className="industry-challenges-icon" />
            <h2 className="industry-challenges-title">India Market Entry Challenges</h2>
          </div>
          <div className="industry-split-list">
            {industry.challenges.map((item) => (
              <div key={item.title} className="industry-challenge-item">
                <h3 className="industry-challenge-item-title">{item.title}</h3>
                <p className="industry-challenge-item-desc">{item.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="industry-opportunities-card">
          <div className="industry-opportunities-header">
            <TrendingUp className="industry-opportunities-icon" />
            <h2 className="industry-opportunities-title">
              Distribution &amp; Partnership Opportunities
            </h2>
          </div>
          <div className="industry-split-list">
            {industry.opportunities.map((item) => (
              <div key={item.title} className="industry-opportunity-item">
                <h3 className="industry-opportunity-item-title">{item.title}</h3>
                <p className="industry-opportunity-item-desc">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
