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
      <nav aria-label="Breadcrumb" className="mb-8">
        <ol className="flex flex-wrap items-center gap-x-2 text-[11px] font-medium text-slate-400">
          <li>
            <a
              href="/"
              onClick={(e) => onLinkClick(e, 'overview')}
              className="hover:text-gold-600 transition-colors"
            >
              Home
            </a>
          </li>
          <li>
            <ChevronRight className="w-3 h-3 text-slate-300" />
          </li>
          <li>
            <a
              href="/industries"
              onClick={(e) => onLinkClick(e, 'industries')}
              className="hover:text-gold-600 transition-colors"
            >
              Industries
            </a>
          </li>
          <li>
            <ChevronRight className="w-3 h-3 text-slate-300" />
          </li>
          <li className="text-navy-900 font-semibold" aria-current="page">
            {industry.shortTitle}
          </li>
        </ol>
      </nav>

      {/* Hero Header */}
      <header className="industry-hero-header">
        <span className="industry-hero-eyebrow">{industry.badge}</span>
        <h1 className="industry-hero-title">{industry.h1}</h1>
        <p className="text-slate-600 text-base md:text-lg font-light leading-relaxed mt-5 max-w-3xl">
          {industry.subtitle}
        </p>
        <div className="mt-8 flex flex-col sm:flex-row gap-4">
          <button
            onClick={onContactClick}
            className="px-7 py-3.5 bg-navy-900 hover:bg-black text-white text-xs tracking-widest uppercase font-bold rounded-xl border border-gold-500/20 flex items-center justify-center gap-x-2 cursor-pointer transition-colors"
          >
            <span>{industry.ctaLabel}</span>
            <ArrowRight className="w-4 h-4 text-gold-500" />
          </button>
          <a
            href="/programs"
            onClick={(e) => onLinkClick(e, 'programs')}
            className="px-7 py-3.5 border border-slate-200 hover:border-navy-900 text-navy-900 text-xs tracking-widest uppercase font-bold rounded-xl flex items-center justify-center gap-x-2 transition-colors"
          >
            <span>Explore Market Entry Programs</span>
          </a>
        </div>
      </header>
    </>
  );
}
