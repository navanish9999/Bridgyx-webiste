import React from 'react';
import { CheckCircle, AlertTriangle } from 'lucide-react';
import type {
  RepresentationMattersLabels,
  RepresentationProblem,
} from '../../utils/representationMattersTranslations';
import './RepresentationComparisonSection.css';

interface RepresentationComparisonSectionProps {
  copy: RepresentationMattersLabels;
  traditionalProblems: RepresentationProblem[];
  representationPillars: RepresentationProblem[];
}

export default function RepresentationComparisonSection({
  copy,
  traditionalProblems,
  representationPillars,
}: RepresentationComparisonSectionProps) {
  return (
    <div className="rep-comparison-grid">
      {/* Traditional Card */}
      <div className="rep-traditional-card">
        <div className="flex items-center gap-x-3 text-red-600 mb-6">
          <AlertTriangle className="w-5 h-5 flex-shrink-0" />
          <h2 className="font-sans font-bold text-lg text-navy-900 uppercase tracking-wider">
            {copy.tradTitle}
          </h2>
        </div>

        <div className="space-y-6">
          {traditionalProblems.map((prob) => (
            <div
              key={prob.id}
              className="border-b border-slate-200/60 pb-5 last:border-0 last:pb-0"
            >
              <h3 className="font-sans font-bold text-navy-900 text-sm flex items-center gap-x-2">
                <span className="w-1.5 h-1.5 rounded-full bg-red-400" />
                {prob.title}
              </h3>
              <p className="text-xs text-slate-500 leading-relaxed font-light mt-1.5">
                {prob.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* BRIDGYX Representation Card */}
      <div className="rep-bridgyx-card shadow-lg shadow-navy-950/25">
        <div className="absolute top-0 right-0 w-32 h-32 bg-gold-500/5 rounded-full blur-2xl" />

        <div className="flex items-center gap-x-3 text-gold-500 mb-6">
          <CheckCircle className="w-5 h-5 flex-shrink-0" />
          <h2 className="font-sans font-bold text-lg uppercase tracking-wider">
            {copy.bridTitle}
          </h2>
        </div>

        <div className="space-y-6">
          {representationPillars.map((pillar) => (
            <div
              key={pillar.id}
              className="border-b border-slate-800 pb-5 last:border-0 last:pb-0"
            >
              <h3 className="font-sans font-bold text-gold-500 text-sm flex items-center gap-x-2">
                <span className="w-1.5 h-1.5 rounded-full bg-gold-500" />
                {pillar.title}
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed font-light mt-1.5">
                {pillar.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
