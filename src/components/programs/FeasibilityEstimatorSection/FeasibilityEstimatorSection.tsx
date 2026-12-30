import React, { useState } from 'react';
import { Check, ArrowUpRight } from 'lucide-react';
import type { LanguageCode } from '../../../translations';
import {
  getEstimatesData,
  getExtraTranslation,
  getSectorName,
  getStageLabel,
  type GrowthProgramsLabels,
} from '../../utils/growthProgramsTranslations';
import './FeasibilityEstimatorSection.css';

interface FeasibilityEstimatorSectionProps {
  copy: GrowthProgramsLabels;
  language: LanguageCode;
  onContactClick: () => void;
}

const SECTORS = ['healthcare', 'beauty', 'manufacturing', 'tech'] as const;
const STAGES = ['early', 'mid', 'expansion'] as const;

export default function FeasibilityEstimatorSection({
  copy,
  language,
  onContactClick,
}: FeasibilityEstimatorSectionProps) {
  const [industry, setIndustry] = useState<string>('healthcare');
  const [stage, setStage] = useState<string>('early');

  const currentEstimates = getEstimatesData(language, industry, stage);

  return (
    <div id="roi-estimator-container" className="feasibility-estimator-panel shadow-xl shadow-navy-950/25">
      <div className="absolute top-0 right-0 w-64 h-64 bg-gold-500/5 rounded-full blur-3xl" />

      <div className="max-w-2xl text-left mb-10">
        <span
          id="estimator-badge"
          className="uppercase tracking-[2px] text-[10px] font-bold text-gold-500 block mb-2"
        >
          {copy.calcLabel}
        </span>
        <h2 id="estimator-title" className="heading-serif text-3xl text-white tracking-tight">
          {copy.calcTitle}
        </h2>
        <p
          id="estimator-description"
          className="text-slate-400 text-xs mt-3 font-light leading-relaxed"
        >
          {copy.calcDesc}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Controls panel */}
        <div className="lg:col-span-5 bg-navy-800/40 p-6 rounded-2xl border border-slate-800 space-y-6">
          <div>
            <label className="block text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-2">
              {copy.calcSector}
            </label>
            <div id="industry-selector-grid" className="grid grid-cols-2 gap-2">
              {SECTORS.map((ind) => (
                <button
                  key={ind}
                  id={`industry-btn-${ind}`}
                  onClick={() => setIndustry(ind)}
                  className={`py-2.5 px-3 rounded-xl text-xs font-semibold uppercase tracking-wider text-center border cursor-pointer transition-colors ${
                    industry === ind
                      ? 'bg-gold-500 border-gold-500 text-navy-900 font-bold'
                      : 'bg-navy-800/60 border-slate-800 text-slate-300 hover:border-slate-700'
                  }`}
                >
                  {getSectorName(language, ind)}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-2">
              {copy.calcStage}
            </label>
            <div id="stage-selector-container" className="flex flex-col gap-y-2">
              {STAGES.map((stId) => (
                <button
                  key={stId}
                  id={`stage-btn-${stId}`}
                  onClick={() => setStage(stId)}
                  className={`p-3.5 rounded-xl text-xs text-left border cursor-pointer transition-colors flex items-center justify-between gap-x-2 ${
                    stage === stId
                      ? 'bg-navy-800 border-gold-500 text-white font-bold'
                      : 'bg-navy-850 border-slate-850 text-slate-400 hover:border-slate-800'
                  }`}
                >
                  <span>{getStageLabel(language, stId)}</span>
                  {stage === stId && <Check className="w-4 h-4 text-gold-500 flex-shrink-0" />}
                </button>
              ))}
            </div>
          </div>

          <div
            id="estimator-footnote"
            className="text-[10.5px] text-slate-500 leading-relaxed italic border-t border-slate-800 pt-4"
          >
            {getExtraTranslation(language, 'configFootnote')}
          </div>
        </div>

        {/* Estimates Display panel */}
        <div
          id="estimates-display-panel"
          className="lg:col-span-7 bg-navy-850 p-6 md:p-8 rounded-2xl border border-slate-800 flex flex-col justify-between min-h-[350px]"
        >
          <div>
            <div className="flex items-center justify-between pb-4 border-b border-slate-800 gap-x-2">
              <div>
                <span
                  id="rec-label"
                  className="text-[9px] font-bold uppercase tracking-widest text-gold-500 block"
                >
                  {copy.calcRec}
                </span>
                <h3 id="rec-value" className="heading-serif text-2xl text-white font-bold mt-1">
                  {currentEstimates.recommended}
                </h3>
              </div>
              <div className="text-right">
                <span
                  id="timeline-label"
                  className="text-[9px] font-bold uppercase tracking-widest text-slate-400 block"
                >
                  {copy.calcTimeline}
                </span>
                <span
                  id="timeline-value"
                  className="text-xs font-semibold text-slate-200 mt-1 block whitespace-nowrap"
                >
                  {currentEstimates.timeline}
                </span>
              </div>
            </div>

            <div className="mt-6 space-y-5">
              <div>
                <span
                  id="deliverables-label"
                  className="text-[9px] font-bold uppercase tracking-widest text-slate-400 block mb-2"
                >
                  {copy.calcDelLabel}
                </span>
                <ul id="estimates-deliverables-list" className="space-y-2.5 text-xs font-light">
                  {currentEstimates.deliverables.map((del, i) => (
                    <li key={i} className="flex gap-x-2 items-start text-slate-300">
                      <Check className="w-4 h-4 text-gold-500 mt-0.5 flex-shrink-0" />
                      <span>{del}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <span
                  id="outcomes-label"
                  className="text-[9px] font-bold uppercase tracking-widest text-slate-400 block mb-2"
                >
                  {copy.calcOutcomeLabel}
                </span>
                <ul id="estimates-outcomes-list" className="space-y-2 text-xs font-light">
                  {currentEstimates.outcomes.map((out, i) => (
                    <li key={i} className="flex gap-x-2 items-start text-slate-300">
                      <span className="w-1.5 h-1.5 bg-gold-500 rounded-full mt-1.5 flex-shrink-0" />
                      <span>{out}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div
            id="estimates-footer"
            className="mt-8 pt-4 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-y-4 text-xs"
          >
            <span id="client-side-label" className="text-slate-500 font-mono">
              {getExtraTranslation(language, 'configClientSide')}
            </span>
            <button
              id="lock-scope-button"
              onClick={onContactClick}
              className="w-full sm:w-auto px-5 py-2.5 bg-gold-500 hover:bg-gold-600 text-navy-900 font-bold uppercase tracking-wider rounded-lg transition-colors flex items-center justify-center gap-x-1 cursor-pointer"
            >
              <span>{getExtraTranslation(language, 'configLockScope')}</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
