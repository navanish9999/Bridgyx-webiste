import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import type { LanguageCode } from '../../../translations';
import {
  formatMiceCategoryDesc,
  type LocalizedMiceCategory,
  type MiceEcosystemTranslations,
} from '../../utils/miceEcosystemTranslations';
import './MiceBentoGridSection.css';

interface MiceBentoGridSectionProps {
  copy: MiceEcosystemTranslations;
  categories: LocalizedMiceCategory[];
  activeCategory: string;
  language: LanguageCode;
  onSelectCategory: (id: string) => void;
}

export default function MiceBentoGridSection({
  copy,
  categories,
  activeCategory,
  language,
  onSelectCategory,
}: MiceBentoGridSectionProps) {
  const currentCategoryData =
    categories.find((cat) => cat.id === activeCategory) || categories[0];

  const categoryDescription =
    activeCategory === 'beyond'
      ? copy.beyondDesc
      : formatMiceCategoryDesc(copy.categoryDescTemplate, currentCategoryData.title, language);

  return (
    <div className="mice-bento-grid">
      {/* Left panel: Category buttons */}
      <div className="mice-bento-categories">
        {categories.map((cat, index) => {
          const isActive = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => onSelectCategory(cat.id)}
              className={`mice-category-btn ${isActive ? 'mice-category-btn--active' : ''}`}
            >
              <div className="mice-category-top">
                <span
                  className={`mice-category-badge ${
                    isActive ? 'mice-category-badge--active' : ''
                  }`}
                >
                  {cat.id === 'beyond' ? copy.categoryBadgeStrategic : copy.categoryBadgeMice}
                </span>
                <span className="mice-category-index">0{index + 1}</span>
              </div>

              <div className="mice-category-body">
                <div className="mice-category-title">{cat.title}</div>
                <p
                  className={`mice-category-subtitle ${
                    isActive ? 'mice-category-subtitle--active' : ''
                  }`}
                >
                  {cat.subtitle}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Right panel: Detail Display */}
      <div className="mice-detail-panel">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="mice-detail-motion"
          >
            <div className="mice-detail-header">
              <div>
                <span className="mice-detail-eyebrow">{copy.miceElem}</span>
                <h2 className="mice-detail-title">{currentCategoryData.title}</h2>
              </div>
              <span className="mice-detail-pill">{currentCategoryData.subtitle}</span>
            </div>

            <p className="mice-detail-desc">{categoryDescription}</p>

            <div className="mice-detail-channels-wrap">
              <span className="mice-detail-channels-label">{copy.keyChannelsLabel}</span>
              <div className="mice-detail-channels-grid">
                {currentCategoryData.items.map((item, idx) => (
                  <div key={idx} className="mice-channel-card">
                    <span className="mice-channel-dot" />
                    <span className="mice-channel-text">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="mice-detail-footer">
          <span>{copy.footerLeft}</span>
          <span>{copy.footerRight}</span>
        </div>
      </div>
    </div>
  );
}
