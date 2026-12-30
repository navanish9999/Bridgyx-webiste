import React from 'react';
import { ArrowRight } from 'lucide-react';
import NetworkGlobe from '../../NetworkGlobe';
import type { HomeHubTranslations } from '../../utils/homeHubTranslations';
import './HomeHeroSection.css';

interface HomeHeroSectionProps {
  copy: HomeHubTranslations;
  onContactClick: () => void;
  onNavigate: (e: React.MouseEvent<HTMLAnchorElement>, route: string) => void;
}

const QUICK_TRUST_REGIONS = ['KR', 'JP', 'DE', 'US'];

export default function HomeHeroSection({
  copy,
  onContactClick,
  onNavigate,
}: HomeHeroSectionProps) {
  return (
    <section className="home-hero">
      <div className="home-hero-container">
        <div className="home-hero-grid">
          <div className="home-hero-copy">
            <div className="home-hero-badge">
              <span className="home-hero-pulse" />
              <span className="home-hero-badge-text">{copy.heroBadge}</span>
            </div>

            <h1 className="home-hero-title">
              {copy.heroTitle1}
              <br />
              <span className="home-hero-title-accent">{copy.heroTitle2}</span>
            </h1>

            <p className="home-hero-desc">{copy.heroDesc}</p>

            <div className="home-hero-actions">
              <button onClick={onContactClick} className="home-hero-primary-btn">
                <span>{copy.btnStartConversation}</span>
                <ArrowRight className="home-hero-btn-icon" />
              </button>
              <a
                href="/programs"
                onClick={(e) => onNavigate(e, 'programs')}
                className="home-hero-secondary-btn"
              >
                <span>{copy.btnExplorePrograms}</span>
              </a>
            </div>

            <div className="home-hero-trust">
              <div className="home-hero-avatars">
                {QUICK_TRUST_REGIONS.map((region) => (
                  <div key={region} className="home-hero-avatar">
                    {region}
                  </div>
                ))}
              </div>
              <p className="home-hero-trust-text">{copy.quickTrustText}</p>
            </div>
          </div>

          <div className="home-hero-globe-col">
            <NetworkGlobe />
          </div>
        </div>
      </div>
    </section>
  );
}
