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
      <section className="mb-20" aria-labelledby="industry-faq-heading">
        <div className="max-w-2xl mb-8">
          <span className="uppercase tracking-[2px] text-[10px] font-bold text-gold-500 block mb-2">
            FREQUENTLY ASKED QUESTIONS
          </span>
          <h2 id="industry-faq-heading" className="heading-serif text-3xl text-navy-900">
            {industry.shortTitle} India Entry FAQs
          </h2>
        </div>

        <div className="space-y-3 max-w-4xl">
          {industry.faqs.map((faq, idx) => {
            const isOpen = openFaqIdx === idx;
            return (
              <div
                key={faq.question}
                className={`border rounded-2xl overflow-hidden transition-colors ${
                  isOpen ? 'bg-slate-50 border-gold-500/40' : 'bg-white border-slate-200/70'
                }`}
              >
                <button
                  onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                  className="w-full py-5 px-6 flex items-center justify-between text-left gap-x-4 cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <h3 className="font-sans font-bold text-navy-900 text-sm md:text-base">
                    {faq.question}
                  </h3>
                  <ChevronDown
                    className={`w-5 h-5 flex-shrink-0 text-slate-400 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-gold-500' : ''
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
                      className="border-t border-slate-200/60 bg-white"
                    >
                      <div className="p-6 text-xs md:text-sm text-slate-600 font-light leading-relaxed">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </section>

      {/* Related Industries & Internal Links */}
      <section
        className="mb-16 pt-12 border-t border-slate-100"
        aria-labelledby="related-industries-heading"
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <h2 id="related-industries-heading" className="heading-serif text-2xl text-navy-900">
            Related India Market Entry Sectors
          </h2>
          <a
            href="/industries"
            onClick={(e) => onLinkClick(e, 'industries')}
            className="text-xs font-bold text-gold-600 hover:text-navy-900 transition-colors inline-flex items-center gap-x-1"
          >
            <span>View All Industries</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {relatedIndustries.map((rel) => (
            <a
              key={rel.slug}
              href={rel.path}
              onClick={(e) => onLinkClick(e, rel.path.slice(1))}
              className="group bg-slate-50 hover:bg-white border border-slate-100 hover:border-gold-500/50 rounded-2xl p-6 transition-all"
            >
              <span className="text-[9px] font-bold uppercase tracking-[2px] text-gold-600 block mb-2">
                {rel.badge}
              </span>
              <h3 className="font-serif text-lg font-bold text-navy-900 group-hover:text-gold-700 transition-colors">
                {rel.shortTitle}
              </h3>
              <p className="text-xs text-slate-500 font-light mt-2 leading-relaxed">
                {rel.subtitle}
              </p>
            </a>
          ))}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="industry-cta-panel">
        <h2 className="heading-serif text-3xl text-white">{industry.ctaHeadline}</h2>
        <p className="text-slate-300 text-xs md:text-sm font-light max-w-xl mx-auto mt-3 leading-relaxed">
          Connect directly with our Bengaluru business development desk to align your target distributor profile, regulatory timeline, and India market-entry roadmap.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={onContactClick}
            className="px-8 py-3.5 bg-gold-500 hover:bg-gold-600 text-navy-900 text-xs font-extrabold tracking-widest uppercase rounded-xl cursor-pointer transition-colors"
          >
            {industry.ctaLabel}
          </button>
          <a
            href="/faq"
            onClick={(e) => onLinkClick(e, 'faq')}
            className="px-8 py-3.5 bg-white/10 hover:bg-white/15 border border-white/15 text-white text-xs font-bold tracking-widest uppercase rounded-xl transition-colors"
          >
            Read India Market Entry FAQ
          </a>
        </div>
      </section>
    </>
  );
}
