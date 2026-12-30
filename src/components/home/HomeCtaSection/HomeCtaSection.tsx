import React from 'react';
import { Zap } from 'lucide-react';
import type { HomeHubTranslations } from '../../utils/homeHubTranslations';
import './HomeCtaSection.css';

interface HomeCtaSectionProps {
  copy: HomeHubTranslations;
  onContactClick: () => void;
  onNavigate: (e: React.MouseEvent<HTMLAnchorElement>, route: string) => void;
}

export default function HomeCtaSection({
  copy,
  onContactClick,
  onNavigate,
}: HomeCtaSectionProps) {
  return (
    <section className="home-cta-section">
      <div className="home-cta-container">
        <h2 className="home-cta-title">{copy.ctaTitle}</h2>
        <p className="home-cta-desc">{copy.ctaDesc}</p>
        <div className="home-cta-actions">
          <button onClick={onContactClick} className="home-cta-primary-btn">
            <Zap className="home-cta-btn-icon" />
            <span>{copy.btnContactOurDesk}</span>
          </button>
          <a
            href="/why-representation"
            onClick={(e) => onNavigate(e, 'why-representation')}
            className="home-cta-secondary-btn"
          >
            <span>{copy.btnWhyRep}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
