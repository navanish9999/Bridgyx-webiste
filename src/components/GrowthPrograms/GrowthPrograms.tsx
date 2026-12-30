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
        <div id="growth-programs-header" className="growth-programs-header">
          <span id="growth-programs-badge" className="growth-programs-badge">
            {copy.progLabel}
          </span>
          <h1 id="growth-programs-title" className="growth-programs-title">
            {copy.progTitle}
          </h1>
          <p id="growth-programs-description" className="growth-programs-description">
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
