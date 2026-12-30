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
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-y-4">
          <div className="text-left">
            <span className="home-industries-eyebrow">{copy.industriesSectionLabel}</span>
            <h2
              id="home-industries-heading"
              className="home-industries-title"
            >
              {copy.industriesSectionTitle}
            </h2>
            <p className="text-slate-500 text-sm mt-2 font-light max-w-xl">
              {copy.industriesSectionDesc}
            </p>
          </div>
          <a
            href="/industries"
            onClick={(e) => onNavigate(e, 'industries')}
            className="px-5 py-2.5 border border-slate-200 hover:border-navy-900 rounded-xl text-xs font-semibold uppercase tracking-wider text-navy-900 transition-colors flex items-center gap-x-2 cursor-pointer self-start md:self-auto"
          >
            <span>{copy.btnViewAllIndustries}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 text-left">
          {PRIMARY_INDUSTRIES.map((industry) => (
            <a
              key={industry.slug}
              href={industry.path}
              onClick={(e) => onNavigate(e, industry.path.slice(1))}
              className="group bg-slate-50 hover:bg-white border border-slate-100 hover:border-gold-500/50 rounded-2xl p-6 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <span className="text-[9px] font-bold uppercase tracking-[2px] text-gold-600 block mb-2">
                  {industry.badge}
                </span>
                <h3 className="font-serif text-lg font-bold text-navy-900 group-hover:text-gold-700 transition-colors">
                  {industry.shortTitle}
                </h3>
                <p className="text-xs text-slate-500 font-light mt-2 leading-relaxed">
                  {industry.subtitle}
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-200/60 flex items-center justify-between text-[11px] font-semibold text-navy-900">
                <span>{copy.industryGuideLabel}</span>
                <ArrowRight className="w-3.5 h-3.5 text-gold-500 group-hover:translate-x-1 transition-transform" />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
