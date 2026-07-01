import React, { useState } from 'react';
import { Check, ShieldCheck, Briefcase, Zap, HelpCircle, BarChart3, Users, Clock, Award, ArrowUpRight } from 'lucide-react';
import { programs } from '../data/blueprintData';

interface GrowthProgramsProps {
  onContactClick: () => void;
}

export default function GrowthPrograms({ onContactClick }: GrowthProgramsProps) {
  // Calculator state
  const [industry, setIndustry] = useState<'healthcare' | 'beauty' | 'manufacturing' | 'tech'>('healthcare');
  const [stage, setStage] = useState<'early' | 'mid' | 'expansion'>('mid');

  const getEstimates = () => {
    switch (industry) {
      case 'healthcare':
        return {
          recommended: stage === 'early' ? 'Market Access Program' : 'Growth Partner Program',
          timeline: stage === 'early' ? '3 to 4 Months' : '12-Month Engagement',
          deliverables: [
            'Regulatory / CDSCO compliance pre-audit report',
            stage === 'early' ? '5 to 8 Pre-qualified Hospital/Distributor meetings' : 'Dedicated Healthcare BD manager in India',
            'Indian pricing & margin structure model mapping',
            stage === 'early' ? 'Senior accompaniment during meeting mission' : 'Quarterly direct medical association visits'
          ],
          outcomes: stage === 'early' ? ['Initial interest letters from tier-1 distributors', 'Verified regulatory pathway report'] : ['Nationwide CDSCO clearances & approvals', 'Recurring quarterly product shipments', 'Top-5 corporate hospital approvals']
        };
      case 'beauty':
        return {
          recommended: stage === 'early' ? 'Market Access Program' : 'Growth Partner Program',
          timeline: stage === 'early' ? '3 Months' : '12-Month Renewable',
          deliverables: [
            'Target region retail landscape & competitive mapping',
            stage === 'early' ? '6+ Multi-brand retail or department store head office meetings' : 'Full-time Beauty distribution operations manager',
            'E-commerce customs logistics model design',
            stage === 'early' ? 'Localized sample testing and consumer reviews' : 'Direct management of e-com channels (Nykaa, Amazon)'
          ],
          outcomes: stage === 'early' ? ['Retail distribution intent letters', 'Optimal localized pricing model'] : ['Active placement across 40+ retail doors', 'Stabilized localized supply chain & customs pathways', 'Established tier-1 distributor deals']
        };
      case 'manufacturing':
        return {
          recommended: stage === 'early' ? 'Market Access Program' : 'Growth Partner Program',
          timeline: stage === 'early' ? '4 Months' : '12-Month Cycle',
          deliverables: [
            'Automotive/Industrial OEM capability audit mapping',
            stage === 'early' ? '4+ Direct technical procurement meetings' : 'Dedicated OEM BD Engineer in Pune/Chennai',
            'Indian customs duty & warehousing comparison model',
            stage === 'early' ? 'Initial technical pitch support' : 'Continuous technical audits & RFQ response management'
          ],
          outcomes: stage === 'early' ? ['Initial RFQ requests from automotive OEMs', 'Verified product feasibility check'] : ['Long-term corporate supply contracts', 'Integrated local warehousing operations', 'Active regional distributor network']
        };
      case 'tech':
        return {
          recommended: stage === 'early' ? 'Market Access Program' : 'Growth Partner Program',
          timeline: stage === 'early' ? '3 Months' : '12-Month Engagement',
          deliverables: [
            'B2B Enterprise SaaS target account profiling',
            stage === 'early' ? '5 to 7 CIO/CTO level discovery sessions' : 'Dedicated Tech BD representative in Bangalore',
            'Indian cloud localization and taxation pre-audit',
            stage === 'early' ? 'In-person pitch accompaniment' : 'Managing active proofs-of-concept and pricing models'
          ],
          outcomes: stage === 'early' ? ['Initial pilot sign-ups', 'Verified enterprise localized requirements'] : ['Recurring B2B enterprise subscription accounts', 'Active pilot-to-contract conversions', 'Established corporate partner networks']
        };
    }
  };

  const currentEstimates = getEstimates();

  return (
    <div className="bg-white min-h-screen py-12 md:py-16 text-left">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header section */}
        <div className="max-w-3xl mb-16">
          <span className="uppercase tracking-[2.5px] text-[10px] font-bold text-gold-500 block mb-2">ENGAGEMENT MODELS</span>
          <h1 className="heading-serif text-4xl md:text-5xl text-navy-900 tracking-tight leading-none">
            Commercial Growth Programs
          </h1>
          <p className="text-slate-600 mt-4 text-base font-light leading-relaxed">
            BRIDGYX delivers two clean, high-stature operational programs designed to establish, safeguard, and scale your commercial operations in India.
          </p>
        </div>

        {/* SECTION 1: SIDE-BY-SIDE PROGRAM CARDS */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-20">
          {programs.map((prog, index) => {
            const isGrowth = prog.id === 'growth-partner';
            return (
              <div 
                key={prog.id}
                className={`rounded-3xl p-8 md:p-10 border flex flex-col justify-between transition-all duration-300 ${
                  isGrowth 
                    ? 'bg-navy-900 text-white border-gold-500/30 shadow-xl shadow-navy-950/20' 
                    : 'bg-slate-50 text-slate-800 border-slate-200/60'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className={`text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-2xl ${
                      isGrowth ? 'bg-gold-500/25 text-gold-500 border border-gold-500/30' : 'bg-slate-200 text-slate-700'
                    }`}>
                      {isGrowth ? 'RECOMMENDED • FULL CAPABILITY' : 'TEST & FIT CHECK'}
                    </span>
                    <span className="font-mono text-xs opacity-40">STAGE 0{index + 1}</span>
                  </div>

                  <h2 className={`font-serif text-3xl font-bold tracking-tight ${isGrowth ? 'text-white' : 'text-navy-900'}`}>
                    {prog.name}
                  </h2>
                  <p className={`text-sm mt-3 leading-relaxed font-light ${isGrowth ? 'text-slate-300' : 'text-slate-600'}`}>
                    {prog.tagline}
                  </p>

                  <div className="mt-8 pt-8 border-t border-slate-200/10 space-y-6">
                    <div>
                      <span className={`text-[9px] font-bold uppercase tracking-widest block mb-1 ${isGrowth ? 'text-gold-500' : 'text-navy-900'}`}>
                        OBJECTIVE
                      </span>
                      <p className={`text-xs leading-relaxed font-light ${isGrowth ? 'text-slate-300' : 'text-slate-600'}`}>
                        {prog.objective}
                      </p>
                    </div>

                    <div>
                      <span className={`text-[9px] font-bold uppercase tracking-widest block mb-1 ${isGrowth ? 'text-gold-500' : 'text-navy-900'}`}>
                        BEST SUITED FOR
                      </span>
                      <p className={`text-xs leading-relaxed font-light ${isGrowth ? 'text-slate-300' : 'text-slate-600'}`}>
                        {prog.bestSuitedFor}
                      </p>
                    </div>

                    <div>
                      <span className={`text-[9px] font-bold uppercase tracking-widest block mb-3 ${isGrowth ? 'text-gold-500' : 'text-navy-900'}`}>
                        CORE WORKFLOW DELIVERABLES
                      </span>
                      <ul className="space-y-2.5 text-xs font-light">
                        {prog.deliverables.map((del, i) => (
                          <li key={i} className="flex gap-x-2.5 items-start">
                            <Check className={`w-4 h-4 flex-shrink-0 mt-0.5 ${isGrowth ? 'text-gold-500' : 'text-navy-900'}`} />
                            <span className={isGrowth ? 'text-slate-300' : 'text-slate-600'}>{del}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="grid grid-cols-2 gap-4 pt-6 border-t border-slate-200/10">
                      <div>
                        <span className={`text-[9px] font-bold uppercase tracking-widest block mb-1 ${isGrowth ? 'text-gold-500' : 'text-navy-900'}`}>
                          ENGAGEMENT TIMELINE
                        </span>
                        <div className={`text-xs font-semibold ${isGrowth ? 'text-white' : 'text-navy-900'}`}>
                          {prog.timeline}
                        </div>
                      </div>
                      <div>
                        <span className={`text-[9px] font-bold uppercase tracking-widest block mb-1 ${isGrowth ? 'text-gold-500' : 'text-navy-900'}`}>
                          METHODOLOGY
                        </span>
                        <div className={`text-xs font-semibold ${isGrowth ? 'text-white' : 'text-navy-900'}`}>
                          On-Ground Representation
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-8 border-t border-slate-200/10">
                  <button
                    onClick={onContactClick}
                    className={`w-full py-4 rounded-xl text-xs font-bold tracking-widest uppercase transition-colors cursor-pointer ${
                      isGrowth 
                        ? 'bg-gold-500 hover:bg-gold-600 text-navy-900 font-extrabold shadow shadow-gold-500/10' 
                        : 'bg-navy-900 hover:bg-black text-white'
                    }`}
                  >
                    Select {prog.name}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* SECTION 2: SIDE-BY-SIDE PROGRAM COMPARISON GRID */}
        <div className="bg-slate-50 rounded-2xl p-8 border border-slate-100 mb-20 overflow-x-auto text-left">
          <div className="min-w-[700px]">
            <span className="uppercase tracking-[2px] text-[9px] font-bold text-slate-400 block mb-1">PROGRAM COMPARISON</span>
            <h3 className="font-serif text-xl text-navy-900 mb-8">Side-by-Side Scope Analysis</h3>
            
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b border-slate-200 text-left text-[10px] font-bold text-navy-900 uppercase tracking-wider">
                  <th className="pb-4 w-1/4">DIMENSION</th>
                  <th className="pb-4 w-3/8 text-slate-500">MARKET ACCESS PROGRAM</th>
                  <th className="pb-4 w-3/8 text-gold-600">GROWTH PARTNER PROGRAM</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200/60 text-slate-600">
                <tr>
                  <td className="py-4 font-bold text-navy-900">Primary Objective</td>
                  <td className="py-4 font-light">Validate product demand &amp; regulatory hurdles in India.</td>
                  <td className="py-4 font-light text-navy-900 font-medium">Establish ongoing commercial sales and distributor network scale.</td>
                </tr>
                <tr>
                  <td className="py-4 font-bold text-navy-900">Engagement Timeline</td>
                  <td className="py-4 font-light">3 to 4 Months (Preparation + Active Mission).</td>
                  <td className="py-4 font-light text-navy-900 font-medium">12-Month Ongoing Cycle (Renewable).</td>
                </tr>
                <tr>
                  <td className="py-4 font-bold text-navy-900">Execution Support</td>
                  <td className="py-4 font-light">BRIDGYX executive coordinates initial outreach and guides on-ground mission.</td>
                  <td className="py-4 font-light text-navy-900 font-medium">Dedicated on-ground BD professional representing your company daily.</td>
                </tr>
                <tr>
                  <td className="py-4 font-bold text-navy-900">Deliverable Pipeline</td>
                  <td className="py-4 font-light">5 to 8 qualified direct buyer meetings + comprehensive mission logs.</td>
                  <td className="py-4 font-light text-navy-900 font-medium">Active sales funnel, warehousing, monthly audit, local marketing representation.</td>
                </tr>
                <tr>
                  <td className="py-4 font-bold text-navy-900">Ideal Lifecycle Stage</td>
                  <td className="py-4 font-light">Feasibility evaluation &amp; market check stage.</td>
                  <td className="py-4 font-light text-navy-900 font-medium">Ready to deploy sustained regional and commercial scale in India.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* SECTION 3: INTERACTIVE ROI & DELIVERY ESTIMATOR */}
        <div className="bg-navy-900 text-white rounded-3xl p-8 md:p-12 border border-gold-500/20 relative overflow-hidden shadow-xl shadow-navy-950/25">
          <div className="absolute top-0 right-0 w-64 h-64 bg-gold-500/5 rounded-full blur-3xl"></div>
          
          <div className="max-w-2xl text-left mb-10">
            <span className="uppercase tracking-[2px] text-[10px] font-bold text-gold-500 block mb-2">ESTIMATOR WIDGET</span>
            <h2 className="heading-serif text-3xl text-white tracking-tight">Interactive Pipeline &amp; Deliverables Estimator</h2>
            <p className="text-slate-400 text-xs mt-3 font-light leading-relaxed">
              Select your specific sector and current commercial expansion stage to dynamically estimate custom on-ground workflows, expected regional timelines, and targets delivered by BRIDGYX in India.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Controls panel */}
            <div className="lg:col-span-5 bg-navy-800/40 p-6 rounded-2xl border border-slate-800 space-y-6">
              
              {/* Sector selector */}
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-2">
                  Select Sector Category
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {(['healthcare', 'beauty', 'manufacturing', 'tech'] as const).map((ind) => (
                    <button
                      key={ind}
                      onClick={() => setIndustry(ind)}
                      className={`py-2 px-3 rounded-xl text-xs font-semibold uppercase tracking-wider text-center border cursor-pointer transition-colors ${
                        industry === ind 
                          ? 'bg-gold-500 border-gold-500 text-navy-900 font-bold' 
                          : 'bg-navy-800/60 border-slate-800 text-slate-300 hover:border-slate-700'
                      }`}
                    >
                      {ind === 'tech' ? 'SaaS / Tech' : ind}
                    </button>
                  ))}
                </div>
              </div>

              {/* Stage selector */}
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-2">
                  Current Expansion Stage
                </label>
                <div className="flex flex-col gap-y-2">
                  {[
                    { id: 'early', label: 'Feasibility check & initial check' },
                    { id: 'mid', label: 'Regional partner setup & initial POs' },
                    { id: 'expansion', label: 'Nationwide scaling & recurring flow' }
                  ].map((st) => (
                    <button
                      key={st.id}
                      onClick={() => setStage(st.id as any)}
                      className={`p-3.5 rounded-xl text-xs text-left border cursor-pointer transition-colors flex items-center justify-between ${
                        stage === st.id 
                          ? 'bg-navy-800 border-gold-500 text-white font-bold' 
                          : 'bg-navy-850 border-slate-850 text-slate-400 hover:border-slate-800'
                      }`}
                    >
                      <span>{st.label}</span>
                      {stage === st.id && <Check className="w-4 h-4 text-gold-500" />}
                    </button>
                  ))}
                </div>
              </div>

              <div className="text-[10.5px] text-slate-500 leading-relaxed italic border-t border-slate-800 pt-4">
                Estimates are generated dynamically based on active commercial benchmarks and CDSCO/Custom regulations in India as of 2026.
              </div>
            </div>

            {/* Estimates Display panel */}
            <div className="lg:col-span-7 bg-navy-850 p-6 md:p-8 rounded-2xl border border-slate-800 flex flex-col justify-between min-h-[350px]">
              <div>
                <div className="flex items-center justify-between pb-4 border-b border-slate-800">
                  <div>
                    <span className="text-[9px] font-bold uppercase tracking-widest text-gold-500 block">RECOMMENDED PROGRAM</span>
                    <h3 className="heading-serif text-2xl text-white font-bold mt-1">
                      {currentEstimates.recommended}
                    </h3>
                  </div>
                  <div className="text-right">
                    <span className="text-[9px] font-bold uppercase tracking-widest text-slate-400 block">TIMELINE</span>
                    <span className="text-xs font-semibold text-slate-200 mt-1 block">
                      {currentEstimates.timeline}
                    </span>
                  </div>
                </div>

                <div className="mt-6 space-y-5">
                  <div>
                    <span className="text-[9px] font-bold uppercase tracking-widest text-slate-400 block mb-2">CUSTOM DELIVERABLES SCHEDULE</span>
                    <ul className="space-y-2.5 text-xs font-light">
                      {currentEstimates.deliverables.map((del, i) => (
                        <li key={i} className="flex gap-x-2 items-start text-slate-300">
                          <Check className="w-4 h-4 text-gold-500 mt-0.5 flex-shrink-0" />
                          <span>{del}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <span className="text-[9px] font-bold uppercase tracking-widest text-slate-400 block mb-2">EXPECTED OUTCOMES</span>
                    <ul className="space-y-2 text-xs font-light">
                      {currentEstimates.outcomes.map((out, i) => (
                        <li key={i} className="flex gap-x-2 items-start text-slate-300">
                          <span className="w-1.5 h-1.5 bg-gold-500 rounded-full mt-1.5 flex-shrink-0"></span>
                          <span>{out}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-4 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-y-4 text-xs">
                <span className="text-slate-500 font-mono">100% Client-Side Rendered Setup</span>
                <button
                  onClick={onContactClick}
                  className="w-full sm:w-auto px-5 py-2.5 bg-gold-500 hover:bg-gold-600 text-navy-900 font-bold uppercase tracking-wider rounded-lg transition-colors flex items-center justify-center gap-x-1 cursor-pointer"
                >
                  <span>Lock in This Scope</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
