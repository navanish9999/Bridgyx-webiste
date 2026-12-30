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
      <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
        {categories.map((cat, index) => {
          const isActive = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => onSelectCategory(cat.id)}
              className={`p-6 rounded-2xl text-left border cursor-pointer transition-all duration-300 relative overflow-hidden flex flex-col justify-between min-h-[140px] group ${
                isActive
                  ? 'bg-navy-900 border-gold-500 text-white shadow shadow-navy-900/10'
                  : 'bg-slate-50 border-slate-100 hover:border-slate-300 text-slate-800'
              }`}
            >
              <div className="flex items-center justify-between">
                <span
                  className={`text-[10px] font-bold uppercase tracking-widest ${
                    isActive ? 'text-gold-500' : 'text-slate-400'
                  }`}
                >
                  {cat.id === 'beyond' ? copy.categoryBadgeStrategic : copy.categoryBadgeMice}
                </span>
                <span className="text-xs opacity-30 font-mono">0{index + 1}</span>
              </div>

              <div className="mt-4">
                <div className="font-serif text-lg font-bold leading-tight">{cat.title}</div>
                <p
                  className={`text-[10.5px] font-light mt-1 leading-snug ${
                    isActive ? 'text-slate-300' : 'text-slate-500'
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
      <div className="lg:col-span-7 bg-slate-50 rounded-2xl p-8 border border-slate-200/40 relative min-h-[300px] flex flex-col justify-between">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="text-left"
          >
            <div className="flex items-center justify-between border-b border-slate-200 pb-4 mb-6">
              <div>
                <span className="font-mono text-xs font-bold text-gold-500 uppercase tracking-widest">
                  {copy.miceElem}
                </span>
                <h2 className="font-serif text-2xl font-bold text-navy-900 mt-1">
                  {currentCategoryData.title}
                </h2>
              </div>
              <span className="px-2 py-0.5 bg-navy-900 text-white text-[9px] font-mono tracking-widest rounded uppercase">
                {currentCategoryData.subtitle}
              </span>
            </div>

            <p className="text-xs text-slate-500 leading-relaxed font-light mb-6">
              {categoryDescription}
            </p>

            <div className="space-y-3">
              <span className="text-[9px] font-bold uppercase tracking-widest text-slate-400 block">
                {copy.keyChannelsLabel}
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                {currentCategoryData.items.map((item, idx) => (
                  <div
                    key={idx}
                    className="bg-white rounded-xl p-3.5 border border-slate-200/50 flex items-start gap-x-2.5"
                  >
                    <span className="w-1.5 h-1.5 bg-gold-500 rounded-full mt-1.5 flex-shrink-0" />
                    <span className="text-slate-700 leading-normal font-light">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="mt-8 pt-4 border-t border-slate-200/60 text-xs text-slate-400 flex items-center justify-between">
          <span>{copy.footerLeft}</span>
          <span>{copy.footerRight}</span>
        </div>
      </div>
    </div>
  );
}
