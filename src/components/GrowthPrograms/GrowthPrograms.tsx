import React from 'react';
import { useLanguage } from '../../LanguageContext';
import {
  getGrowthProgramsLabels,
  getLocalizedPrograms,
} from '../utils/growthProgramsTranslations';
import ProgramCardsGrid from '../programs/ProgramCardsGrid/ProgramCardsGrid';
import ProgramComparisonTable from '../programs/ProgramComparisonTable/ProgramComparisonTable';
import FeasibilityEstimatorSection from '../programs/FeasibilityEstimatorSection/FeasibilityEstimatorSection';
import './GrowthPrograms.css';

interface GrowthProgramsProps {
  onContactClick: () => void;
}

export default function GrowthPrograms({ onContactClick }: GrowthProgramsProps) {
  const { language } = useLanguage();
  const copy = getGrowthProgramsLabels(language);
  const programs = getLocalizedPrograms(language);

  return (
    <div id="growth-programs-view" className="growth-programs-page">
      <div className="growth-programs-container">
        <div id="growth-programs-header" className="max-w-3xl text-left mb-16">
          <span
            id="growth-programs-badge"
            className="uppercase tracking-[2.5px] text-[10px] font-bold text-slate-400 block mb-2"
          >
            {copy.progLabel}
          </span>
          <h1 id="growth-programs-title" className="growth-programs-title">
            {copy.progTitle}
          </h1>
          <p
            id="growth-programs-description"
            className="text-slate-500 text-sm mt-4 font-light leading-relaxed max-w-2xl"
          >
            {copy.progDesc}
          </p>
        </div>

        <ProgramCardsGrid copy={copy} programs={programs} onContactClick={onContactClick} />

        <ProgramComparisonTable language={language} />

        <FeasibilityEstimatorSection
          copy={copy}
          language={language}
          onContactClick={onContactClick}
        />
      </div>
    </div>
  );
}
