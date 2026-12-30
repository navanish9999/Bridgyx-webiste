import React from 'react';
import { Check, ArrowUpRight } from 'lucide-react';
import type {
  GrowthProgramsLabels,
  LocalizedProgram,
} from '../../utils/growthProgramsTranslations';
import './ProgramCardsGrid.css';

interface ProgramCardsGridProps {
  copy: GrowthProgramsLabels;
  programs: LocalizedProgram[];
  onContactClick: () => void;
}

export default function ProgramCardsGrid({
  copy,
  programs,
  onContactClick,
}: ProgramCardsGridProps) {
  return (
    <div id="programs-cards-grid" className="program-cards-grid">
      {programs.map((prog) => {
        const isGrowthPartner = prog.id === 'growth-partner';
        return (
          <div
            key={prog.id}
            id={`program-card-${prog.id}`}
            className={`rounded-3xl p-8 border flex flex-col justify-between h-full relative overflow-hidden transition-all duration-300 ${
              isGrowthPartner
                ? 'bg-navy-900 text-white border-navy-800 shadow-xl shadow-navy-950/10'
                : 'bg-white text-slate-800 border-slate-100 hover:border-slate-200 shadow-sm'
            }`}
          >
            {isGrowthPartner && (
              <div className="absolute top-0 right-0 w-48 h-48 bg-gold-500/5 rounded-full blur-2xl" />
            )}

            <div>
              <div className="flex items-center justify-between mb-6">
                <span
                  className={`px-3.5 py-1.5 rounded-full text-[9px] font-bold tracking-wider uppercase ${
                    isGrowthPartner
                      ? 'bg-gold-500/10 text-gold-500 border border-gold-500/20'
                      : 'bg-slate-100 text-slate-500 border border-slate-200/50'
                  }`}
                >
                  {prog.badge}
                </span>
              </div>

              <h2 className="font-serif text-2xl font-bold tracking-tight mb-2">{prog.name}</h2>
              <p
                className={`text-xs font-light mb-6 ${
                  isGrowthPartner ? 'text-gold-500' : 'text-slate-500'
                }`}
              >
                {prog.tagline}
              </p>

              <div
                className={`h-px w-full mb-6 ${
                  isGrowthPartner ? 'bg-slate-800' : 'bg-slate-100'
                }`}
              />

              <div className="mb-6">
                <span className="text-[9px] font-bold tracking-widest uppercase block mb-1.5 text-slate-400">
                  {copy.progObjective}
                </span>
                <p
                  className={`text-xs leading-relaxed font-light ${
                    isGrowthPartner ? 'text-slate-300' : 'text-slate-600'
                  }`}
                >
                  {prog.objective}
                </p>
              </div>

              <div className="mb-6">
                <span className="text-[9px] font-bold tracking-widest uppercase block mb-1.5 text-slate-400">
                  {copy.progBestSuited}
                </span>
                <p
                  className={`text-xs leading-relaxed font-light ${
                    isGrowthPartner ? 'text-slate-300' : 'text-slate-600'
                  }`}
                >
                  {prog.bestSuitedFor}
                </p>
              </div>

              <div className="mb-8">
                <span className="text-[9px] font-bold tracking-widest uppercase block mb-3.5 text-slate-400">
                  {copy.progDeliverables}
                </span>
                <ul className="space-y-3 text-xs font-light">
                  {prog.deliverables.map((del, dIdx) => (
                    <li key={dIdx} className="flex gap-x-2.5 items-start">
                      <Check
                        className={`w-4 h-4 flex-shrink-0 mt-0.5 ${
                          isGrowthPartner ? 'text-gold-500' : 'text-slate-400'
                        }`}
                      />
                      <span className={isGrowthPartner ? 'text-slate-300' : 'text-slate-600'}>
                        {del}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div
              className={`mt-auto pt-6 border-t ${
                isGrowthPartner ? 'border-slate-850' : 'border-slate-100'
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-y-4">
                <div>
                  <span className="text-[8.5px] font-bold uppercase tracking-widest block mb-0.5 text-slate-400">
                    {copy.progTimeline}
                  </span>
                  <span
                    className={`text-xs font-semibold ${
                      isGrowthPartner ? 'text-white' : 'text-slate-800'
                    }`}
                  >
                    {prog.timeline}
                  </span>
                </div>

                <button
                  id={`btn-enquire-${prog.id}`}
                  onClick={onContactClick}
                  className={`px-5 py-2.5 text-xs font-bold uppercase tracking-wider rounded-lg flex items-center justify-center gap-x-1 cursor-pointer transition-colors ${
                    isGrowthPartner
                      ? 'bg-gold-500 hover:bg-gold-600 text-navy-900'
                      : 'bg-navy-900 hover:bg-navy-800 text-white'
                  }`}
                >
                  <span>{isGrowthPartner ? copy.btnPartnerProgram : copy.btnAccessProgram}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
