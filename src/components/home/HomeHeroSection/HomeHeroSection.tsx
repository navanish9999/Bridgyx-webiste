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
          {/* Left Column: Hero Copy */}
          <div className="lg:col-span-6 flex flex-col text-left">
            <div className="inline-flex items-center gap-x-2 bg-gold-50/80 px-4 py-1.5 rounded-3xl mb-6 border border-gold-200/50 self-start">
              <span className="w-1.5 h-1.5 bg-gold-500 rounded-full animate-pulse" />
              <span className="font-mono text-[10px] font-bold tracking-[2px] text-gold-700 uppercase">
                {copy.heroBadge}
              </span>
            </div>

            <h1 className="home-hero-title">
              {copy.heroTitle1}
              <br />
              <span className="text-gold-500">{copy.heroTitle2}</span>
            </h1>

            <p className="text-lg md:text-xl text-slate-600 max-w-xl mb-8 leading-relaxed font-sans font-light">
              {copy.heroDesc}
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={onContactClick}
                className="px-8 py-4 bg-navy-900 hover:bg-black text-white text-sm font-semibold rounded-2xl flex items-center justify-center gap-x-3 shadow-lg shadow-navy-900/10 hover:shadow-xl hover:shadow-navy-900/25 transition-all border border-gold-500/20 cursor-pointer"
              >
                <span>{copy.btnStartConversation}</span>
                <ArrowRight className="w-4 h-4 text-gold-500" />
              </button>
              <a
                href="/programs"
                onClick={(e) => onNavigate(e, 'programs')}
                className="px-8 py-4 border border-navy-900/30 hover:bg-slate-50 text-navy-900 text-sm font-semibold rounded-2xl transition-all flex items-center justify-center cursor-pointer"
              >
                <span>{copy.btnExplorePrograms}</span>
              </a>
            </div>

            {/* Quick Trust Line */}
            <div className="mt-8 pt-8 border-t border-slate-100 flex items-center gap-x-6">
              <div className="flex -space-x-3 shrink-0">
                {QUICK_TRUST_REGIONS.map((region) => (
                  <div
                    key={region}
                    className="w-8 h-8 rounded-full border-2 border-white bg-slate-200 flex items-center justify-center text-[10px] font-bold text-navy-900 uppercase"
                  >
                    {region}
                  </div>
                ))}
              </div>
              <p className="text-xs text-slate-500 leading-relaxed font-medium">
                {copy.quickTrustText}
              </p>
            </div>
          </div>

          {/* Right Column: Interactive 3D Globe */}
          <div className="lg:col-span-6 w-full flex justify-center">
            <NetworkGlobe />
          </div>
        </div>
      </div>
    </section>
  );
}
