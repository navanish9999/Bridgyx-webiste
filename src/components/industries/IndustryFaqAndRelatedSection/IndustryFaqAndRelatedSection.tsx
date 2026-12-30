import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import type { IndustryPageData } from '../../../data/industriesData';
import './IndustryFaqAndRelatedSection.css';

interface IndustryFaqAndRelatedSectionProps {
  industry: IndustryPageData;
  relatedIndustries: IndustryPageData[];
  onContactClick: () => void;
  onLinkClick: (e: React.MouseEvent<HTMLAnchorElement>, route: string) => void;
}

export default function IndustryFaqAndRelatedSection({
  industry,
  relatedIndustries,
  onContactClick,
  onLinkClick,
}: IndustryFaqAndRelatedSectionProps) {
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  return (
    <>
      {/* Industry FAQs */}
      <section className="industry-faq-section" aria-labelledby="industry-faq-heading">
        <div className="industry-faq-header">
          <span className="industry-faq-eyebrow">FREQUENTLY ASKED QUESTIONS</span>
          <h2 id="industry-faq-heading" className="industry-faq-heading">
            {industry.shortTitle} India Entry FAQs
          </h2>
        </div>

        <div className="industry-faq-list">
          {industry.faqs.map((faq, idx) => {
            const isOpen = openFaqIdx === idx;
            return (
              <div
                key={faq.question}
                className={`industry-faq-item ${isOpen ? 'industry-faq-item--open' : ''}`}
              >
                <button
                  onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                  className="industry-faq-trigger"
                  aria-expanded={isOpen}
                >
                  <h3 className="industry-faq-question">{faq.question}</h3>
                  <ChevronDown
                    className={`industry-faq-chevron ${
                      isOpen ? 'industry-faq-chevron--open' : ''
                    }`}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.22 }}
                      className="industry-faq-answer-wrap"
                    >
                      <div className="industry-faq-answer">{faq.answer}</div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </section>

      {/* Related Industries & Internal Links */}
      <section className="industry-related-section" aria-labelledby="related-industries-heading">
        <div className="industry-related-header">
          <h2 id="related-industries-heading" className="industry-related-heading">
            Related India Market Entry Sectors
          </h2>
          <a
            href="/industries"
            onClick={(e) => onLinkClick(e, 'industries')}
            className="industry-related-view-all"
          >
            <span>View All Industries</span>
            <ArrowRight className="industry-related-view-all-icon" />
          </a>
        </div>
        <div className="industry-related-grid">
          {relatedIndustries.map((rel) => (
            <a
              key={rel.slug}
              href={rel.path}
              onClick={(e) => onLinkClick(e, rel.path.slice(1))}
              className="industry-related-card"
            >
              <span className="industry-related-card-badge">{rel.badge}</span>
              <h3 className="industry-related-card-title">{rel.shortTitle}</h3>
              <p className="industry-related-card-subtitle">{rel.subtitle}</p>
            </a>
          ))}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="industry-cta-panel">
        <h2 className="industry-cta-heading">{industry.ctaHeadline}</h2>
        <p className="industry-cta-desc">
          Connect directly with our Bengaluru business development desk to align your target
          distributor profile, regulatory timeline, and India market-entry roadmap.
        </p>
        <div className="industry-cta-actions">
          <button onClick={onContactClick} className="industry-cta-primary-btn">
            {industry.ctaLabel}
          </button>
          <a
            href="/faq"
            onClick={(e) => onLinkClick(e, 'faq')}
            className="industry-cta-secondary-btn"
          >
            Read India Market Entry FAQ
          </a>
        </div>
      </section>
    </>
  );
}
