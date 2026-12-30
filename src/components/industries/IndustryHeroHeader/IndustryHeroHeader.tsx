import React from 'react';
import { ArrowRight, ChevronRight } from 'lucide-react';
import type { IndustryPageData } from '../../../data/industriesData';
import './IndustryHeroHeader.css';

interface IndustryHeroHeaderProps {
  industry: IndustryPageData;
  onContactClick: () => void;
  onLinkClick: (e: React.MouseEvent<HTMLAnchorElement>, route: string) => void;
}

export default function IndustryHeroHeader({
  industry,
  onContactClick,
  onLinkClick,
}: IndustryHeroHeaderProps) {
  return (
    <>
      {/* Breadcrumbs */}
      <nav aria-label="Breadcrumb" className="industry-hero-breadcrumb">
        <ol className="industry-hero-breadcrumb-list">
          <li>
            <a
              href="/"
              onClick={(e) => onLinkClick(e, 'overview')}
              className="industry-hero-breadcrumb-link"
            >
              Home
            </a>
          </li>
          <li>
            <ChevronRight className="industry-hero-breadcrumb-sep" />
          </li>
          <li>
            <a
              href="/industries"
              onClick={(e) => onLinkClick(e, 'industries')}
              className="industry-hero-breadcrumb-link"
            >
              Industries
            </a>
          </li>
          <li>
            <ChevronRight className="industry-hero-breadcrumb-sep" />
          </li>
          <li className="industry-hero-breadcrumb-current" aria-current="page">
            {industry.shortTitle}
          </li>
        </ol>
      </nav>

      {/* Hero Header */}
      <header className="industry-hero-header">
        <span className="industry-hero-eyebrow">{industry.badge}</span>
        <h1 className="industry-hero-title">{industry.h1}</h1>
        <p className="industry-hero-subtitle">{industry.subtitle}</p>
        <div className="industry-hero-actions">
          <button onClick={onContactClick} className="industry-hero-primary-btn">
            <span>{industry.ctaLabel}</span>
            <ArrowRight className="industry-hero-primary-icon" />
          </button>
          <a
            href="/programs"
            onClick={(e) => onLinkClick(e, 'programs')}
            className="industry-hero-secondary-btn"
          >
            <span>Explore Market Entry Programs</span>
          </a>
        </div>
      </header>
    </>
  );
}
