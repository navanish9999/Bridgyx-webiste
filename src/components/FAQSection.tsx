import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { HelpCircle, ChevronDown, ChevronUp, MessageSquare, ArrowRight, Sparkles } from 'lucide-react';
import { faqItems } from '../data/blueprintData';

interface FAQSectionProps {
  onContactClick: () => void;
}

export default function FAQSection({ onContactClick }: FAQSectionProps) {
  const [expandedId, setExpandedId] = useState<string | null>('faq-1');
  const [activeCategory, setActiveCategory] = useState<'all' | 'general' | 'programs' | 'mice'>('all');

  const filteredFAQs = faqItems.filter(item => {
    if (activeCategory === 'all') return true;
    return item.category === activeCategory;
  });

  const toggleAccordion = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <div className="bg-white min-h-screen py-12 md:py-16 text-left">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header Section */}
        <div className="max-w-3xl mb-12">
          <span className="uppercase tracking-[2.5px] text-[10px] font-bold text-gold-500 block mb-2">COMMON OBJECTIONS</span>
          <h1 className="heading-serif text-4xl md:text-5xl text-navy-900 tracking-tight leading-none">
            Objections &amp; Frequently Asked Questions
          </h1>
          <p className="text-slate-600 mt-4 text-base font-light leading-relaxed">
            We operate with absolute transparency. Here are detailed responses to the most common objections and questions raised by international corporate principals considering the Indian market.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap gap-2 mb-10 border-b border-slate-100 pb-6">
          {[
            { id: 'all', label: 'All Questions' },
            { id: 'general', label: 'General & Objections' },
            { id: 'programs', label: 'Commercial Programs' },
            { id: 'mice', label: 'MICE Ecosystem' }
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => {
                setActiveCategory(cat.id as any);
                setExpandedId(null);
              }}
              className={`px-4.5 py-2 rounded-xl text-xs font-semibold uppercase tracking-wider border cursor-pointer transition-colors ${
                activeCategory === cat.id 
                  ? 'bg-navy-900 border-navy-900 text-white font-bold' 
                  : 'bg-white border-slate-250 text-slate-500 hover:border-slate-350 hover:text-slate-700'
              }`}
            >
              {cat.label}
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
                    <span className="font-sans font-bold text-navy-900 text-sm md:text-base pr-4">
                      {item.question}
                    </span>
                    <span className="flex-shrink-0 text-slate-400">
                      {isOpen ? <ChevronUp className="w-5 h-5 text-gold-500" /> : <ChevronDown className="w-5 h-5" />}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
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
            <div className="absolute top-0 right-0 w-32 h-32 bg-gold-500/5 rounded-full blur-2xl"></div>
            
            <span className="uppercase tracking-[2px] text-[9px] font-bold text-gold-500 block mb-1">DIRECT ASSISTANCE</span>
            <h3 className="font-serif text-xl font-bold text-white mb-3">Still have questions?</h3>
            <p className="text-slate-400 text-xs font-light leading-relaxed mb-6">
              Our business development professionals are ready to assist. Contact our representation desk directly for a confidential review of your corporate strategy in India.
            </p>

            <div className="space-y-4 border-t border-slate-800 pt-6">
              <div className="flex gap-x-3 items-center text-xs text-slate-300">
                <span className="w-1.5 h-1.5 rounded-full bg-gold-500 flex-shrink-0"></span>
                <span>Response committed in 1 business day</span>
              </div>
              <div className="flex gap-x-3 items-center text-xs text-slate-300">
                <span className="w-1.5 h-1.5 rounded-full bg-gold-500 flex-shrink-0"></span>
                <span>Direct senior executive contact desk</span>
              </div>
            </div>

            <button
              onClick={onContactClick}
              className="w-full mt-8 py-3.5 bg-gold-500 hover:bg-gold-600 text-navy-900 font-extrabold text-xs tracking-widest uppercase rounded-xl transition-colors flex items-center justify-center gap-x-2 cursor-pointer shadow shadow-gold-500/10"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Connect with us</span>
            </button>
          </div>

        </div>

      </div>
    </div>
  );
}
