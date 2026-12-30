import React, { useState } from 'react';
import { useLanguage } from '../../LanguageContext';
import {
  getLocalizedMiceCategories,
  getMiceEcosystemTranslations,
} from '../utils/miceEcosystemTranslations';
import MiceBentoGridSection from '../mice/MiceBentoGridSection/MiceBentoGridSection';
import BeyondMiceWorkflowSection from '../mice/BeyondMiceWorkflowSection/BeyondMiceWorkflowSection';
import MiceCohortsAndReachSection from '../mice/MiceCohortsAndReachSection/MiceCohortsAndReachSection';
import './MiceEcosystem.css';

export default function MiceEcosystem() {
  const [activeCategory, setActiveCategory] = useState<string>('meetings');
  const { language } = useLanguage();

  const copy = getMiceEcosystemTranslations(language);
  const localizedMiceCategories = getLocalizedMiceCategories(language);

  return (
    <div className="mice-page" dir={language === 'ar' ? 'rtl' : 'ltr'}>
      <div className="mice-container">
        <div className="max-w-3xl mb-16">
          <span className="mice-eyebrow">{copy.miceLabel}</span>
          <h1 className="mice-title">{copy.miceTitle}</h1>
          <p className="text-slate-600 mt-4 text-base font-light leading-relaxed">
            {copy.miceDesc}
          </p>
        </div>

        <MiceBentoGridSection
          copy={copy}
          categories={localizedMiceCategories}
          activeCategory={activeCategory}
          language={language}
          onSelectCategory={setActiveCategory}
        />

        <BeyondMiceWorkflowSection copy={copy} />

        <MiceCohortsAndReachSection copy={copy} />
      </div>
    </div>
  );
}
