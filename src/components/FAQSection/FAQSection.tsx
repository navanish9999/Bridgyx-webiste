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
        <div className="faq-header">
          <span className="faq-eyebrow">{copy.faqLabel}</span>
          <h1 className="faq-title">{copy.faqTitle}</h1>
          <p className="faq-description">{copy.faqDesc}</p>
        </div>

        {/* Category Filters */}
        <div className="faq-filters">
          {FAQ_CATEGORIES.map((catId) => (
            <button
              key={catId}
              onClick={() => {
                setActiveCategory(catId);
                setExpandedId(null);
              }}
              className={`faq-filter-btn ${
                activeCategory === catId ? 'faq-filter-btn--active' : ''
              }`}
            >
              {copy.categories[catId]}
            </button>
          ))}
        </div>

        {/* Accordion Layout with Side Desk Promo */}
        <div className="faq-layout">
          {/* FAQ Accordions */}
          <div className="faq-list">
            {filteredFAQs.map((item) => {
              const isOpen = expandedId === item.id;
              return (
                <div
                  key={item.id}
                  className={`faq-item ${isOpen ? 'faq-item--open' : ''}`}
                >
                  <button
                    onClick={() => toggleAccordion(item.id)}
                    className="faq-trigger"
                  >
                    <h2 className="faq-question">{item.question}</h2>
                    <span
                      className={`faq-chevron-wrap ${
                        language === 'ar' ? 'faq-chevron-wrap--rtl' : ''
                      }`}
                    >
                      <ChevronDown
                        className={`faq-chevron ${isOpen ? 'faq-chevron--open' : ''}`}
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
                        className="faq-answer-wrap"
                      >
                        <div className="faq-answer">{item.answer}</div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {/* Quick Contact Promo Desk */}
          <div className="faq-promo-card">
            <div className="faq-promo-glow" />

            <span className="faq-promo-eyebrow">{copy.promoEyebrow}</span>
            <h2 className="faq-promo-title">{copy.promoTitle}</h2>
            <p className="faq-promo-desc">{copy.promoDesc}</p>

            <div className="faq-promo-bullets">
              <div className="faq-promo-bullet">
                <span className="faq-promo-dot" />
                <span>{copy.promoBullet1}</span>
              </div>
              <div className="faq-promo-bullet">
                <span className="faq-promo-dot" />
                <span>{copy.promoBullet2}</span>
              </div>
            </div>

            <button onClick={onContactClick} className="faq-promo-btn">
              <MessageSquare className="faq-promo-btn-icon" />
              <span>{copy.btnContact}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
