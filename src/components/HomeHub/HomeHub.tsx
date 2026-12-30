import React from 'react';
import { useLanguage } from '../../LanguageContext';
import { getHomeHubTranslations } from '../utils/homeHubTranslations';
import HomeHeroSection from '../home/HomeHeroSection/HomeHeroSection';
import WhoWeAreSection from '../home/WhoWeAreSection/WhoWeAreSection';
import CorePillarsSection from '../home/CorePillarsSection/CorePillarsSection';
import InMarketInitiativesSection from '../home/InMarketInitiativesSection/InMarketInitiativesSection';
import HomeIndustriesSection from '../home/HomeIndustriesSection/HomeIndustriesSection';
import HomeCtaSection from '../home/HomeCtaSection/HomeCtaSection';
import './HomeHub.css';

interface HomeHubProps {
  onLearnMore: (tabId: string) => void;
  onContactClick: () => void;
}

export default function HomeHub({ onLearnMore, onContactClick }: HomeHubProps) {
  const { language } = useLanguage();
  const copy = getHomeHubTranslations(language);

  const handleNavigate = (e: React.MouseEvent<HTMLAnchorElement>, route: string) => {
    e.preventDefault();
    onLearnMore(route);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="home-hub">
      <HomeHeroSection
        copy={copy}
        onContactClick={onContactClick}
        onNavigate={handleNavigate}
      />
      <WhoWeAreSection copy={copy} />
      <CorePillarsSection copy={copy} />
      <InMarketInitiativesSection
        copy={copy}
        language={language}
        onLearnMore={onLearnMore}
      />
      <HomeIndustriesSection copy={copy} onNavigate={handleNavigate} />
      <HomeCtaSection
        copy={copy}
        onContactClick={onContactClick}
        onNavigate={handleNavigate}
      />
    </div>
  );
}
