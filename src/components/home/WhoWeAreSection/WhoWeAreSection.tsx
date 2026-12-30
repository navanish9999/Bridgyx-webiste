import React from 'react';
import { ShieldCheck, Building2, TrendingUp, Handshake } from 'lucide-react';
import type { HomeHubCardItem, HomeHubTranslations } from '../../utils/homeHubTranslations';
import './WhoWeAreSection.css';

interface WhoWeAreSectionProps {
  copy: HomeHubTranslations;
}

const CORE_CARD_ICONS: Record<HomeHubCardItem['id'], React.ReactNode> = {
  whoWeAre: <Building2 className="w-5 h-5" />,
  whatWeDo: <Handshake className="w-5 h-5" />,
  whyExists: <TrendingUp className="w-5 h-5" />,
  premium: <ShieldCheck className="w-5 h-5" />,
};

export default function WhoWeAreSection({ copy }: WhoWeAreSectionProps) {
  return (
    <section className="who-we-are-section">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-12 lg:gap-x-16 items-start">
        <div className="lg:col-span-5 lg:sticky lg:top-28">
          <div className="who-we-are-eyebrow">{copy.whoWeAreLabel}</div>
          <h2 className="who-we-are-title">
            {copy.whoWeAreTitle}
          </h2>
          <p className="text-slate-600 leading-relaxed mb-6 font-light">
            {copy.whoWeAreDesc1}
          </p>
          <p className="text-slate-600 leading-relaxed mb-8 font-light">
            {copy.whoWeAreDesc2}
          </p>
          <div className="p-5 bg-gold-50 rounded-2xl border border-gold-200/40 text-left">
            <p className="font-serif italic text-sm text-gold-800 leading-relaxed">
              "{copy.whoWeAreQuote}"
            </p>
          </div>
        </div>

        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
          {copy.coreCards.map((card) => (
            <div key={card.id} className="who-we-are-card">
              <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center mb-5 border border-slate-100 shadow-sm text-gold-500">
                {CORE_CARD_ICONS[card.id]}
              </div>
              <h3 className="font-sans font-bold text-base text-navy-900 mb-2">
                {card.title}
              </h3>
              <p className="text-xs text-slate-500 leading-relaxed font-light">
                {card.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
