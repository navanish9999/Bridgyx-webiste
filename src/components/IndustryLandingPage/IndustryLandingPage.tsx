import React from 'react';
import {
  PRIMARY_INDUSTRIES,
  type IndustryPageData,
} from '../../data/industriesData';
import IndustryHeroHeader from '../industries/IndustryHeroHeader/IndustryHeroHeader';
import IndustryOverviewSection from '../industries/IndustryOverviewSection/IndustryOverviewSection';
import IndustryExecutionSection from '../industries/IndustryExecutionSection/IndustryExecutionSection';
import IndustryFaqAndRelatedSection from '../industries/IndustryFaqAndRelatedSection/IndustryFaqAndRelatedSection';
import './IndustryLandingPage.css';

interface IndustryLandingPageProps {
  industry: IndustryPageData;
  onNavigate: (route: string) => void;
  onContactClick: () => void;
}

export default function IndustryLandingPage({
  industry,
  onNavigate,
  onContactClick,
}: IndustryLandingPageProps) {
  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, route: string) => {
    e.preventDefault();
    onNavigate(route);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const relatedIndustries = industry.relatedSlugs
    .map((slug) => PRIMARY_INDUSTRIES.find((item) => item.slug === slug))
    .filter((item): item is IndustryPageData => Boolean(item));

  return (
    <div className="industry-landing-page">
      <div className="industry-landing-container">
        <IndustryHeroHeader
          industry={industry}
          onContactClick={onContactClick}
          onLinkClick={handleLinkClick}
        />

        <IndustryOverviewSection industry={industry} />

        <IndustryExecutionSection industry={industry} onLinkClick={handleLinkClick} />

        <IndustryFaqAndRelatedSection
          industry={industry}
          relatedIndustries={relatedIndustries}
          onContactClick={onContactClick}
          onLinkClick={handleLinkClick}
        />
      </div>
    </div>
  );
}
