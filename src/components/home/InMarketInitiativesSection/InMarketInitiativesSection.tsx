import React from 'react';
import { ArrowRight } from 'lucide-react';
import { initiatives } from '../../../data/blueprintData';
import type { LanguageCode } from '../../../translations';
import {
  getInitiativeTranslation,
  type HomeHubTranslations,
} from '../../utils/homeHubTranslations';
import './InMarketInitiativesSection.css';

interface InMarketInitiativesSectionProps {
  copy: HomeHubTranslations;
  language: LanguageCode;
  onLearnMore: (tabId: string) => void;
}

export default function InMarketInitiativesSection({
  copy,
  language,
  onLearnMore,
}: InMarketInitiativesSectionProps) {
  return (
    <section className="initiatives-section">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-y-4">
        <div className="text-left">
          <span className="initiatives-eyebrow">{copy.pipelineLabel}</span>
          <h2 className="initiatives-title">
            {copy.pipelineTitle}
          </h2>
          <p className="text-slate-500 text-sm mt-2 font-light max-w-md">
            {copy.pipelineDesc}
          </p>
        </div>
        <button
          onClick={() => onLearnMore('why-representation')}
          className="px-5 py-2.5 border border-slate-200 hover:border-navy-900 rounded-xl text-xs font-semibold uppercase tracking-wider text-navy-900 transition-colors flex items-center gap-x-2 cursor-pointer self-start md:self-auto"
        >
          <span>{copy.btnRepCase}</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 text-left">
        {initiatives.map((init) => {
          const localized = getInitiativeTranslation(init.id, language);
          return (
            <div
              key={init.id}
              className="bg-white border border-slate-100 rounded-2xl p-6 shadow-xs hover:border-gold-500/50 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-gold-500 bg-gold-50 px-2 py-0.5 rounded">
                    {localized.industry.split(' ')[0]}
                  </span>
                  <span className="font-mono text-xs text-slate-400 font-bold">
                    {init.progress}%
                  </span>
                </div>

                <h3 className="font-sans font-bold text-navy-900 text-sm mb-1">
                  {localized.subType}
                </h3>
                <p className="text-slate-500 text-[10.5px] leading-relaxed mb-4 font-light">
                  {localized.description}
                </p>
              </div>

              <div>
                <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden mb-2">
                  <div
                    className="bg-gold-500 h-full rounded-full transition-all duration-1000"
                    style={{ width: `${init.progress}%` }}
                  />
                </div>
                <div className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">
                  {localized.phase}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
