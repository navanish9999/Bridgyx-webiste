import React from 'react';
import { Building } from 'lucide-react';
import type { MiceEcosystemTranslations } from '../../utils/miceEcosystemTranslations';
import './MiceCohortsAndReachSection.css';

interface MiceCohortsAndReachSectionProps {
  copy: MiceEcosystemTranslations;
}

export default function MiceCohortsAndReachSection({
  copy,
}: MiceCohortsAndReachSectionProps) {
  return (
    <div className="mice-cohorts-grid">
      {/* Target Industries */}
      <div className="mice-cohorts-card">
        <span className="uppercase tracking-[2px] text-[9px] font-bold text-slate-400 block mb-1">
          {copy.targetCohortsLabel}
        </span>
        <h2 className="font-serif text-xl text-navy-900 mb-6">{copy.miceScope}</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {copy.industries.map((ind, i) => (
            <div
              key={i}
              className="bg-white rounded-xl p-4 border border-slate-200/50 flex items-center gap-x-3 shadow-xs"
            >
              <div className="w-8 h-8 bg-gold-50 rounded-lg flex items-center justify-center text-gold-500 flex-shrink-0">
                <Building className="w-4 h-4" />
              </div>
              <span className="text-xs font-semibold text-navy-900">{ind.name}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Countries We Connect */}
      <div className="mice-cohorts-card">
        <span className="uppercase tracking-[2px] text-[9px] font-bold text-slate-400 block mb-1">
          {copy.globalReachLabel}
        </span>
        <h2 className="font-serif text-xl text-navy-900 mb-6">{copy.miceCountryLabel}</h2>

        <div className="space-y-4">
          {copy.countries.map((country, i) => (
            <div
              key={i}
              className="bg-white rounded-xl p-4 border border-slate-200/50 flex flex-col sm:flex-row sm:items-center justify-between gap-2 shadow-xs"
            >
              <div>
                <h3 className="font-sans font-bold text-xs text-navy-900">{country.name}</h3>
                <p className="text-[11px] text-slate-500 font-light mt-0.5">{country.desc}</p>
              </div>
              <span className="px-2 py-0.5 bg-gold-50 text-gold-700 text-[9px] font-mono tracking-wider font-bold rounded uppercase self-start sm:self-auto flex-shrink-0">
                {country.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
