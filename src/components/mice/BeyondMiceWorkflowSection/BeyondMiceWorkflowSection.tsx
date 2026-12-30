import React from 'react';
import {
  formatMiceStageLabel,
  type MiceEcosystemTranslations,
} from '../../utils/miceEcosystemTranslations';
import './BeyondMiceWorkflowSection.css';

interface BeyondMiceWorkflowSectionProps {
  copy: MiceEcosystemTranslations;
}

export default function BeyondMiceWorkflowSection({
  copy,
}: BeyondMiceWorkflowSectionProps) {
  return (
    <div className="beyond-mice-panel shadow-xl shadow-navy-950/20">
      <div className="absolute top-0 right-0 w-64 h-64 bg-gold-500/5 rounded-full blur-3xl" />

      <div className="text-left border-b border-slate-800 pb-8 mb-10">
        <span className="uppercase tracking-[2px] text-[10px] font-bold text-gold-500 block mb-2">
          {copy.workflowEyebrow}
        </span>
        <h2 className="heading-serif text-3xl text-white tracking-tight">
          {copy.workflowTitle}
        </h2>
        <p className="text-slate-400 text-xs mt-3 font-light leading-relaxed max-w-2xl">
          {copy.workflowDesc}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 text-left">
        {copy.workflowSteps.map((step) => (
          <div
            key={step.num}
            className="bg-navy-850/50 p-5 rounded-xl border border-slate-800 flex flex-col justify-between"
          >
            <div>
              <span className="font-mono text-xs font-bold text-gold-500 bg-gold-500/10 px-2 py-0.5 rounded">
                {formatMiceStageLabel(copy.stagePrefix, step.num)}
              </span>
              <h3 className="font-sans font-bold text-white text-sm mt-4 mb-2">{step.title}</h3>
              <p className="text-[11px] text-slate-400 leading-relaxed font-light">{step.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
