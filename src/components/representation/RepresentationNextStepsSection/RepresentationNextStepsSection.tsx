import React from 'react';
import { ArrowRight } from 'lucide-react';
import type { RepresentationMattersLabels } from '../../utils/representationMattersTranslations';
import './RepresentationNextStepsSection.css';

interface RepresentationNextStepsSectionProps {
  copy: RepresentationMattersLabels;
  onContactClick: () => void;
  onLinkClick: (e: React.MouseEvent<HTMLAnchorElement>, route: string) => void;
}

export default function RepresentationNextStepsSection({
  copy,
  onContactClick,
  onLinkClick,
}: RepresentationNextStepsSectionProps) {
  const internalLinks = [
    { route: 'programs', href: '/programs', label: copy.navProg },
    { route: 'industries', href: '/industries', label: copy.navIndustries },
    { route: 'mice', href: '/mice', label: copy.navMice },
    { route: 'faq', href: '/faq', label: copy.navFaq },
  ];

  return (
    <div className="rep-next-steps">
      <div className="max-w-xl">
        <span className="uppercase tracking-[2px] text-[10px] font-bold text-gold-600 block mb-2">
          {copy.footDesk}
        </span>
        <h2 className="heading-serif text-2xl md:text-3xl text-navy-900 leading-tight">
          {copy.ctaTitle}
        </h2>
        <p className="text-xs md:text-sm text-slate-600 font-light leading-relaxed mt-3">
          {copy.ctaDesc}
        </p>
        <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-xs font-semibold text-navy-900">
          {internalLinks.map((link) => (
            <a
              key={link.route}
              href={link.href}
              onClick={(e) => onLinkClick(e, link.route)}
              className="inline-flex items-center gap-x-1.5 hover:text-gold-600 transition-colors"
            >
              <span>{link.label}</span>
              <ArrowRight className="w-3.5 h-3.5 text-gold-500" />
            </a>
          ))}
        </div>
      </div>

      <button
        onClick={onContactClick}
        className="w-full lg:w-auto px-8 py-4 bg-navy-900 hover:bg-black text-white text-xs tracking-widest uppercase font-bold rounded-xl border border-gold-500/20 flex items-center justify-center gap-x-2 cursor-pointer transition-colors flex-shrink-0"
      >
        <span>{copy.btnContactOurDesk}</span>
        <ArrowRight className="w-4 h-4 text-gold-500" />
      </button>
    </div>
  );
}
