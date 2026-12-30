import React, { useState } from 'react';
import type {
  JourneyPhase,
  JourneyPhaseDetail,
  RepresentationMattersLabels,
} from '../../utils/representationMattersTranslations';
import './TwelveMonthJourneySection.css';

interface TwelveMonthJourneySectionProps {
  copy: RepresentationMattersLabels;
  journeyDetails: Record<JourneyPhase, JourneyPhaseDetail>;
}

const JOURNEY_PHASES: JourneyPhase[] = ['foundation', 'development', 'growth', 'expansion'];

export default function TwelveMonthJourneySection({
  copy,
  journeyDetails,
}: TwelveMonthJourneySectionProps) {
  const [journeyPhase, setJourneyPhase] = useState<JourneyPhase>('foundation');

  return (
    <div className="rep-journey-panel shadow-xl shadow-navy-950/30">
      <div className="absolute top-0 right-0 w-64 h-64 bg-gold-500/5 rounded-full blur-3xl" />

      <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-8 pb-8 border-b border-slate-800">
        <div className="max-w-xl text-left">
          <span className="uppercase tracking-[2px] text-[10px] font-bold text-gold-500 block mb-2">
            {copy.journeyLabel}
          </span>
          <h2 className="heading-serif text-3xl text-white tracking-tight">
            {copy.journeyTitle}
          </h2>
          <p className="text-slate-400 text-xs mt-3 font-light leading-relaxed">
            {copy.journeyDesc}
          </p>
        </div>

        <div className="flex flex-wrap gap-2 self-start lg:self-center">
          {JOURNEY_PHASES.map((phase) => (
            <button
              key={phase}
              onClick={() => setJourneyPhase(phase)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold uppercase tracking-wider border cursor-pointer transition-colors ${
                journeyPhase === phase
                  ? 'bg-gold-500 border-gold-500 text-navy-900 font-bold shadow'
                  : 'bg-navy-800 border-slate-800 hover:border-slate-700 text-slate-300'
              }`}
            >
              {copy.phaseLabels[phase]}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 text-left">
        <div className="lg:col-span-5 flex flex-col justify-between">
          <div>
            <span className="font-mono text-sm font-bold text-gold-500 block mb-1">
              {journeyDetails[journeyPhase].months}
            </span>
            <h3 className="heading-serif text-2xl text-white">
              {journeyDetails[journeyPhase].title}
            </h3>
            <p className="text-slate-400 text-xs mt-3 font-light leading-relaxed">
              {journeyDetails[journeyPhase].actions}
            </p>
          </div>

          <div className="mt-8 pt-4 border-t border-slate-800 text-[11px] text-slate-500 font-mono">
            {copy.journeyFooter}
          </div>
        </div>

        <div className="lg:col-span-7 bg-navy-800/40 rounded-2xl p-6 border border-slate-800">
          <h4 className="font-sans font-bold text-xs text-gold-500 uppercase tracking-widest mb-4">
            {copy.journeyObjHeader}
          </h4>
          <div className="space-y-4">
            {journeyDetails[journeyPhase].objectives.map((obj, idx) => (
              <div key={idx} className="flex gap-x-3 items-start">
                <div className="w-5 h-5 bg-gold-500/10 rounded-lg flex items-center justify-center flex-shrink-0 text-gold-500 mt-0.5">
                  <span className="font-mono text-[10px] font-bold">{idx + 1}</span>
                </div>
                <span className="text-xs text-slate-300 leading-relaxed font-light">{obj}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
