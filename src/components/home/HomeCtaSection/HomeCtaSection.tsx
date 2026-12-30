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
        <p className="text-slate-500 text-sm mt-4 max-w-lg mx-auto font-light leading-relaxed">
          {copy.ctaDesc}
        </p>
        <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button
            onClick={onContactClick}
            className="w-full sm:w-auto px-8 py-3.5 bg-navy-900 hover:bg-black text-white text-xs tracking-widest uppercase font-bold rounded-xl border border-gold-500/20 flex items-center justify-center gap-x-2 cursor-pointer shadow"
          >
            <Zap className="w-4 h-4 text-gold-500" />
            <span>{copy.btnContactOurDesk}</span>
          </button>
          <a
            href="/why-representation"
            onClick={(e) => onNavigate(e, 'why-representation')}
            className="w-full sm:w-auto px-8 py-3.5 bg-white border border-slate-200 hover:border-navy-900 text-slate-700 text-xs tracking-widest uppercase font-bold rounded-xl transition-all cursor-pointer inline-flex items-center justify-center"
          >
            <span>{copy.btnWhyRep}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
