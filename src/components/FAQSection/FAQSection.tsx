import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, MessageSquare } from 'lucide-react';
import { useLanguage } from '../../LanguageContext';
import {
  getFAQLabels,
  getLocalizedFAQs,
  type FAQCategory,
} from '../utils/faqTranslations';
import './FAQSection.css';

interface FAQSectionProps {
  onContactClick: () => void;
}

const FAQ_CATEGORIES: FAQCategory[] = ['all', 'general', 'programs', 'mice'];

export default function FAQSection({ onContactClick }: FAQSectionProps) {
  const [expandedId, setExpandedId] = useState<string | null>('faq-1');
  const [activeCategory, setActiveCategory] = useState<FAQCategory>('all');
  const { language } = useLanguage();

  const copy = getFAQLabels(language);
  const localizedFAQs = getLocalizedFAQs(language);

  const filteredFAQs = localizedFAQs.filter(
    (item) => activeCategory === 'all' || item.category === activeCategory
  );

  const toggleAccordion = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <div className="faq-page" dir={language === 'ar' ? 'rtl' : 'ltr'}>
      <div className="faq-container">
        {/* Header Section */}
        <div className="max-w-3xl mb-12">
          <span className="faq-eyebrow">{copy.faqLabel}</span>
          <h1 className="faq-title">{copy.faqTitle}</h1>
          <p className="text-slate-600 mt-4 text-base font-light leading-relaxed">
            {copy.faqDesc}
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap gap-2 mb-10 border-b border-slate-100 pb-6">
          {FAQ_CATEGORIES.map((catId) => (
            <button
              key={catId}
              onClick={() => {
                setActiveCategory(catId);
                setExpandedId(null);
              }}
              className={`px-4.5 py-2 rounded-xl text-xs font-semibold uppercase tracking-wider border cursor-pointer transition-colors ${
                activeCategory === catId
                  ? 'bg-navy-900 border-navy-900 text-white font-bold'
                  : 'bg-white border-slate-250 text-slate-500 hover:border-slate-350 hover:text-slate-700'
              }`}
            >
              {copy.categories[catId]}
            </button>
          ))}
        </div>

        {/* Accordion Layout with Side Desk Promo */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* FAQ Accordions */}
          <div className="lg:col-span-8 space-y-4">
            {filteredFAQs.map((item) => {
              const isOpen = expandedId === item.id;
              return (
                <div
                  key={item.id}
                  className={`border rounded-2xl transition-all duration-300 overflow-hidden ${
                    isOpen
                      ? 'bg-slate-50 border-gold-500/40'
                      : 'bg-white border-slate-200/60 hover:border-slate-300'
                  }`}
                >
                  <button
                    onClick={() => toggleAccordion(item.id)}
                    className="w-full py-5 px-6 flex items-center justify-between text-left gap-x-4 cursor-pointer"
                  >
                    <h2 className="font-sans font-bold text-navy-900 text-sm md:text-base pr-4">
                      {item.question}
                    </h2>
                    <span
                      className={`flex-shrink-0 text-slate-400 ${
                        language === 'ar' ? 'mr-auto ml-0' : 'ml-auto mr-0'
                      }`}
                    >
                      <ChevronDown
                        className={`w-5 h-5 transition-transform duration-200 ${
                          isOpen ? 'text-gold-500 rotate-180' : ''
                        }`}
                      />
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="border-t border-slate-200/60 bg-white"
                      >
                        <div className="p-6 text-slate-600 font-light text-xs md:text-sm leading-relaxed">
                          {item.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {/* Quick Contact Promo Desk */}
          <div className="lg:col-span-4 bg-navy-900 text-white rounded-2xl p-6 border border-gold-500/20 relative overflow-hidden shadow-lg shadow-navy-950/20 sticky top-28">
            <div className="absolute top-0 right-0 w-32 h-32 bg-gold-500/5 rounded-full blur-2xl" />

            <span className="uppercase tracking-[2px] text-[9px] font-bold text-gold-500 block mb-1">
              {copy.promoEyebrow}
            </span>
            <h2 className="font-serif text-xl font-bold text-white mb-3">
              {copy.promoTitle}
            </h2>
            <p className="text-slate-400 text-xs font-light leading-relaxed mb-6">
              {copy.promoDesc}
            </p>

            <div className="space-y-4 border-t border-slate-800 pt-6">
              <div className="flex gap-x-3 items-center text-xs text-slate-300">
                <span className="w-1.5 h-1.5 rounded-full bg-gold-500 flex-shrink-0" />
                <span>{copy.promoBullet1}</span>
              </div>
              <div className="flex gap-x-3 items-center text-xs text-slate-300">
                <span className="w-1.5 h-1.5 rounded-full bg-gold-500 flex-shrink-0" />
                <span>{copy.promoBullet2}</span>
              </div>
            </div>

            <button
              onClick={onContactClick}
              className="w-full mt-8 py-3.5 bg-gold-500 hover:bg-gold-600 text-navy-900 font-extrabold text-xs tracking-widest uppercase rounded-xl transition-colors flex items-center justify-center gap-x-2 cursor-pointer shadow shadow-gold-500/10"
            >
              <MessageSquare className="w-4 h-4" />
              <span>{copy.btnContact}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
