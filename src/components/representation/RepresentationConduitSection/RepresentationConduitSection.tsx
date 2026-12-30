import React from 'react';
import { ChevronRight } from 'lucide-react';
import type { RepresentationMattersLabels } from '../../utils/representationMattersTranslations';
import './RepresentationConduitSection.css';

interface RepresentationConduitSectionProps {
  copy: RepresentationMattersLabels;
}

export default function RepresentationConduitSection({
  copy,
}: RepresentationConduitSectionProps) {
  return (
    <div className="rep-conduit-box">
      <span className="uppercase tracking-[2px] text-[9px] font-bold text-slate-400">
        {copy.flowLabel}
      </span>
      <h2 className="font-serif text-xl text-navy-900 mt-2 mb-8">{copy.flowTitle}</h2>

      <div className="rep-conduit-flow">
        <div className="bg-white rounded-xl px-6 py-4 shadow-xs border border-slate-100 w-full md:w-56 text-center">
          <span className="text-[10px] font-mono text-slate-400 uppercase">
            {copy.flowCompany}
          </span>
          <div className="font-sans font-bold text-navy-900 mt-1">{copy.flowPrincipal}</div>
        </div>

        <ChevronRight className="w-5 h-5 text-gold-500 rotate-90 md:rotate-0" />

        <div className="bg-navy-900 rounded-xl px-6 py-5 border border-gold-500/30 w-full md:w-64 text-center shadow-lg relative">
          <span className="text-[10px] font-mono text-gold-500 uppercase tracking-widest">
            {copy.flowConductor}
          </span>
          <div className="font-serif text-lg font-bold text-white mt-1">{copy.flowTeam}</div>
          <p className="text-[9px] text-slate-400 mt-1">{copy.flowDesc}</p>
        </div>

        <ChevronRight className="w-5 h-5 text-gold-500 rotate-90 md:rotate-0" />

        <div className="bg-white rounded-xl px-6 py-4 shadow-xs border border-slate-100 w-full md:w-56 text-center">
          <span className="text-[10px] font-mono text-slate-400 uppercase">
            {copy.flowEcosystem}
          </span>
          <div className="font-sans font-bold text-navy-900 mt-1">
            {copy.flowMarketSpace}
          </div>
        </div>
      </div>

      <p className="text-xs text-slate-500 mt-8 max-w-md mx-auto font-light leading-relaxed">
        {copy.flowBottomText}
      </p>
    </div>
  );
}
