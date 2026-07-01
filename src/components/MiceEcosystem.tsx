import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, Handshake, Plane, Video, Compass, HelpCircle, Eye, Globe2, Network, Sparkles, Building } from 'lucide-react';
import { miceCategories } from '../data/blueprintData';

interface MiceEcosystemProps {
  onContactClick: () => void;
}

export default function MiceEcosystem({ onContactClick }: MiceEcosystemProps) {
  const [activeCategory, setActiveCategory] = useState<string>('meetings');

  const industries = [
    { name: 'Healthcare & Lifesciences', icon: 'hospital' },
    { name: 'Beauty & Cosmetics', icon: 'sparkles' },
    { name: 'Advanced Manufacturing', icon: 'factory' },
    { name: 'Industrial Products', icon: 'cpu' },
    { name: 'Technology & Enterprise SaaS', icon: 'code' },
    { name: 'Consumer Packaged Goods', icon: 'shopping-bag' }
  ];

  const countries = [
    { name: 'South Korea', status: 'Established pipeline', desc: 'Core operational trade missions & corporate delegations' },
    { name: 'India', status: 'Domestic Hub', desc: 'Headquarters, regulatory conduits & regional network distribution' },
    { name: 'Future Expansion Markets', status: 'Strategic scoping', desc: 'Active trade desk scoping for Japan, UAE & Western Europe' }
  ];

  const currentCategoryData = miceCategories.find(cat => cat.id === activeCategory) || miceCategories[0];

  return (
    <div className="bg-white min-h-screen py-12 md:py-16 text-left">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header Section */}
        <div className="max-w-3xl mb-16">
          <span className="uppercase tracking-[2.5px] text-[10px] font-bold text-gold-500 block mb-2">COMMERCIAL ACCELERATION ENGINE</span>
          <h1 className="heading-serif text-4xl md:text-5xl text-navy-900 tracking-tight leading-none">
            The BRIDGYX MICE Ecosystem
          </h1>
          <p className="text-slate-600 mt-4 text-base font-light leading-relaxed">
            MICE (Meetings, Incentives, Conferences, Exhibitions) is not just about organizing event logistics. At BRIDGYX, we deploy MICE as a high-conversion sales vehicle to initiate, nurture, and secure massive long-term contracts.
          </p>
        </div>

        {/* SECTION 1: INTERACTIVE MICE ECOSYSTEM BENTO GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-20 items-start">
          
          {/* Left panel: Category buttons (Bento Grid Style) */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {miceCategories.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`p-6 rounded-2xl text-left border cursor-pointer transition-all duration-300 relative overflow-hidden flex flex-col justify-between min-h-[140px] group ${
                    isActive 
                      ? 'bg-navy-900 border-gold-500 text-white shadow shadow-navy-900/10' 
                      : 'bg-slate-50 border-slate-100 hover:border-slate-300 text-slate-800'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className={`text-[10px] font-bold uppercase tracking-widest ${isActive ? 'text-gold-500' : 'text-slate-400'}`}>
                      {cat.id === 'beyond' ? 'STRATEGIC' : 'MICE CATEGORY'}
                    </span>
                    <span className="text-xs opacity-30 font-mono">0{cat.id === 'meetings' ? 1 : cat.id === 'incentives' ? 2 : cat.id === 'conferences' ? 3 : cat.id === 'exhibitions' ? 4 : 5}</span>
                  </div>

                  <div className="mt-4">
                    <h3 className="font-serif text-lg font-bold leading-tight">{cat.title}</h3>
                    <p className={`text-[10.5px] font-light mt-1 leading-snug ${isActive ? 'text-slate-300' : 'text-slate-500'}`}>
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
                    <span className="font-mono text-xs font-bold text-gold-500 uppercase tracking-widest">ECOSYSTEM ELEMENT</span>
                    <h3 className="font-serif text-2xl font-bold text-navy-900 mt-1">{currentCategoryData.title}</h3>
                  </div>
                  <span className="px-2 py-0.5 bg-navy-900 text-white text-[9px] font-mono tracking-widest rounded uppercase">
                    {currentCategoryData.subtitle}
                  </span>
                </div>

                <p className="text-xs text-slate-500 leading-relaxed font-light mb-6">
                  {activeCategory === 'beyond' 
                    ? 'What happens after the event determines the entire investment ROI. BRIDGYX ensures that the connections made during summits, trade missions, or incentive trips are systematically matured on-ground.'
                    : `We orchestrate structured ${currentCategoryData.title.toLowerCase()} events across India, ensuring your technology, products, or services are showcased directly to active purchasing heads.`}
                </p>

                <div className="space-y-3">
                  <span className="text-[9px] font-bold uppercase tracking-widest text-slate-400 block">KEY CHANNELS &amp; TOUCHPOINTS</span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    {currentCategoryData.items.map((item, idx) => (
                      <div key={idx} className="bg-white rounded-xl p-3.5 border border-slate-200/50 flex items-start gap-x-2.5">
                        <span className="w-1.5 h-1.5 bg-gold-500 rounded-full mt-1.5 flex-shrink-0"></span>
                        <span className="text-slate-700 leading-normal font-light">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="mt-8 pt-4 border-t border-slate-200/60 text-xs text-slate-400 flex items-center justify-between">
              <span>MICE as a pipeline engine</span>
              <span>100% focused on business traction</span>
            </div>
          </div>

        </div>

        {/* SECTION 2: BEYOND MICE - WHAT HAPPENS AFTER THE EVENT */}
        <div className="bg-navy-900 text-white rounded-3xl p-8 md:p-12 border border-gold-500/20 relative overflow-hidden mb-20 shadow-xl shadow-navy-950/20">
          <div className="absolute top-0 right-0 w-64 h-64 bg-gold-500/5 rounded-full blur-3xl"></div>
          
          <div className="text-left border-b border-slate-800 pb-8 mb-10">
            <span className="uppercase tracking-[2px] text-[10px] font-bold text-gold-500 block mb-2">BEYOND MICE WORKFLOW</span>
            <h2 className="heading-serif text-3xl text-white tracking-tight">Systematic Post-Event Conversion Pipeline</h2>
            <p className="text-slate-400 text-xs mt-3 font-light leading-relaxed max-w-2xl">
              Most delegations return home with business cards but zero execution. We stay in the market, following up relentlessly on every lead generated during the event to secure final agreements.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 text-left">
            {[
              { num: '01', title: 'On-Ground Representation', desc: 'We act as your immediate domestic liaison, managing early communications and coordinating requirements.' },
              { num: '02', title: 'Sustained local Follow-up', desc: 'We deliver customized product samples, resolve technical queries, and keep negotiations active.' },
              { num: '03', title: 'Partner Development', desc: 'We audit potential local candidate partners, reviewing warehouse capacities and sales networks.' },
              { num: '04', title: 'Commercial Negotiation', desc: 'We structure local pricing agreements, regional margins, and finalize draft contracts.' },
              { num: '05', title: 'Market Expansion', desc: 'We scale your operations from the initial test regions to a nationwide business stream.' }
            ].map((step) => (
              <div key={step.num} className="bg-navy-850/50 p-5 rounded-xl border border-slate-800 flex flex-col justify-between">
                <div>
                  <span className="font-mono text-xs font-bold text-gold-500 bg-gold-500/10 px-2 py-0.5 rounded">
                    STAGE {step.num}
                  </span>
                  <h4 className="font-sans font-bold text-white text-sm mt-4 mb-2">{step.title}</h4>
                  <p className="text-[11px] text-slate-400 leading-relaxed font-light">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* SECTION 3: TARGET INDUSTRIES & COUNTRIES WE CONNECT */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          
          {/* Target Industries */}
          <div className="bg-slate-50 rounded-2xl p-8 border border-slate-100 text-left">
            <span className="uppercase tracking-[2px] text-[9px] font-bold text-slate-400 block mb-1">TARGET COHORTS</span>
            <h3 className="font-serif text-xl text-navy-900 mb-6">Target Industries</h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {industries.map((ind, i) => (
                <div key={i} className="bg-white rounded-xl p-4 border border-slate-200/50 flex items-center gap-x-3 shadow-xs">
                  <div className="w-8 h-8 bg-gold-50 rounded-lg flex items-center justify-center text-gold-500 flex-shrink-0">
                    <Building className="w-4 h-4" />
                  </div>
                  <span className="text-xs font-semibold text-navy-900">{ind.name}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Countries We Connect */}
          <div className="bg-slate-50 rounded-2xl p-8 border border-slate-100 text-left">
            <span className="uppercase tracking-[2px] text-[9px] font-bold text-slate-400 block mb-1">GLOBAL REACH</span>
            <h3 className="font-serif text-xl text-navy-900 mb-6">Countries We Connect</h3>
            
            <div className="space-y-4">
              {countries.map((country, i) => (
                <div key={i} className="bg-white rounded-xl p-4 border border-slate-200/50 flex flex-col sm:flex-row sm:items-center justify-between gap-2 shadow-xs">
                  <div>
                    <h4 className="font-sans font-bold text-xs text-navy-900">{country.name}</h4>
                    <p className="text-[11px] text-slate-500 font-light mt-0.5">{country.desc}</p>
                  </div>
                  <span className="px-2 py-0.5 bg-gold-50 text-gold-700 text-[9px] font-mono tracking-wider font-bold rounded uppercase self-start sm:self-auto flex-shrink-0">
                    {country.status}
                  </span>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
