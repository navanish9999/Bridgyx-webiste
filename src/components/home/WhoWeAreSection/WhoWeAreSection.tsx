import React from 'react';
import { ShieldCheck, Building2, TrendingUp, Handshake } from 'lucide-react';
import type { HomeHubCardItem, HomeHubTranslations } from '../../utils/homeHubTranslations';
import './WhoWeAreSection.css';

interface WhoWeAreSectionProps {
  copy: HomeHubTranslations;
}

const CORE_CARD_ICONS: Record<HomeHubCardItem['id'], React.ReactNode> = {
  whoWeAre: <Building2 className="who-we-are-card-icon" />,
  whatWeDo: <Handshake className="who-we-are-card-icon" />,
  whyExists: <TrendingUp className="who-we-are-card-icon" />,
  premium: <ShieldCheck className="who-we-are-card-icon" />,
};

export default function WhoWeAreSection({ copy }: WhoWeAreSectionProps) {
  return (
    <section className="who-we-are-section">
      <div className="who-we-are-grid">
        <div className="who-we-are-sticky">
          <div className="who-we-are-eyebrow">{copy.whoWeAreLabel}</div>
          <h2 className="who-we-are-title">{copy.whoWeAreTitle}</h2>
          <p className="who-we-are-text">{copy.whoWeAreDesc1}</p>
          <p className="who-we-are-text-last">{copy.whoWeAreDesc2}</p>
          <div className="who-we-are-quote-box">
            <p className="who-we-are-quote">"{copy.whoWeAreQuote}"</p>
          </div>
        </div>

        <div className="who-we-are-cards">
          {copy.coreCards.map((card) => (
            <div key={card.id} className="who-we-are-card">
              <div className="who-we-are-card-icon-wrap">{CORE_CARD_ICONS[card.id]}</div>
              <h3 className="who-we-are-card-title">{card.title}</h3>
              <p className="who-we-are-card-desc">{card.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
