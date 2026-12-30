import React from 'react';
import { ArrowRight } from 'lucide-react';
import { PRIMARY_INDUSTRIES } from '../../../data/industriesData';
import type { HomeHubTranslations } from '../../utils/homeHubTranslations';
import './HomeIndustriesSection.css';

interface HomeIndustriesSectionProps {
  copy: HomeHubTranslations;
  onNavigate: (e: React.MouseEvent<HTMLAnchorElement>, route: string) => void;
}

export default function HomeIndustriesSection({
  copy,
  onNavigate,
}: HomeIndustriesSectionProps) {
  return (
    <section
      className="home-industries-section"
      aria-labelledby="home-industries-heading"
    >
      <div className="home-industries-container">
        <div className="home-industries-header">
          <div className="home-industries-header-copy">
            <span className="home-industries-eyebrow">{copy.industriesSectionLabel}</span>
            <h2 id="home-industries-heading" className="home-industries-title">
              {copy.industriesSectionTitle}
            </h2>
            <p className="home-industries-desc">{copy.industriesSectionDesc}</p>
          </div>
          <a
            href="/industries"
            onClick={(e) => onNavigate(e, 'industries')}
            className="home-industries-view-all"
          >
            <span>{copy.btnViewAllIndustries}</span>
            <ArrowRight className="home-industries-btn-icon" />
          </a>
        </div>

        <div className="home-industries-grid">
          {PRIMARY_INDUSTRIES.map((industry) => (
            <a
              key={industry.slug}
              href={industry.path}
              onClick={(e) => onNavigate(e, industry.path.slice(1))}
              className="home-industry-card"
            >
              <div>
                <span className="home-industry-badge">{industry.badge}</span>
                <h3 className="home-industry-title">{industry.shortTitle}</h3>
                <p className="home-industry-subtitle">{industry.subtitle}</p>
              </div>
              <div className="home-industry-footer">
                <span>{copy.industryGuideLabel}</span>
                <ArrowRight className="home-industry-arrow" />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
