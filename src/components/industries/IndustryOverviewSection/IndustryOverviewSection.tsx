import React from 'react';
import {
  CheckCircle2,
  AlertTriangle,
  TrendingUp,
  Briefcase,
} from 'lucide-react';
import type { IndustryPageData } from '../../../data/industriesData';
import './IndustryOverviewSection.css';

interface IndustryOverviewSectionProps {
  industry: IndustryPageData;
}

export default function IndustryOverviewSection({
  industry,
}: IndustryOverviewSectionProps) {
  return (
    <>
      {/* Overview + Target Profiles */}
      <section
        className="industry-overview-grid"
        aria-labelledby="overview-heading"
      >
        <div className="lg:col-span-7 space-y-4">
          <span className="uppercase tracking-[2px] text-[10px] font-bold text-slate-400 block">
            INDUSTRY OVERVIEW
          </span>
          <h2 id="overview-heading" className="heading-serif text-3xl text-navy-900">
            Entering the Indian {industry.shortTitle} Market
          </h2>
          {industry.overview.map((paragraph, idx) => (
            <p key={idx} className="text-sm text-slate-600 font-light leading-relaxed">
              {paragraph}
            </p>
          ))}
        </div>

        <div className="lg:col-span-5 bg-slate-50 rounded-2xl p-7 border border-slate-100">
          <div className="flex items-center gap-x-2 text-gold-600 mb-3">
            <Briefcase className="w-4 h-4" />
            <span className="text-[10px] font-bold uppercase tracking-[2px]">
              WHO WE REPRESENT
            </span>
          </div>
          <h3 className="font-serif text-xl font-bold text-navy-900 mb-4">
            Target International Company Profiles
          </h3>
          <ul className="space-y-3 text-xs text-slate-700 font-medium">
            {industry.targetProfiles.map((profile) => (
              <li key={profile} className="flex items-start gap-x-2.5">
                <CheckCircle2 className="w-4 h-4 text-gold-500 mt-0.5 flex-shrink-0" />
                <span>{profile}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Challenges & Opportunities Split */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-20">
        <div className="industry-challenges-card">
          <div className="flex items-center gap-x-2.5 text-navy-900 mb-6">
            <AlertTriangle className="w-5 h-5 text-red-500 flex-shrink-0" />
            <h2 className="font-serif text-2xl font-bold text-navy-900">
              India Market Entry Challenges
            </h2>
          </div>
          <div className="space-y-5">
            {industry.challenges.map((item) => (
              <div
                key={item.title}
                className="border-b border-slate-200/60 pb-4 last:border-0 last:pb-0"
              >
                <h3 className="font-sans font-bold text-sm text-navy-900">{item.title}</h3>
                <p className="text-xs text-slate-600 font-light leading-relaxed mt-1.5">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-navy-900 text-white rounded-2xl p-8 border border-gold-500/20">
          <div className="flex items-center gap-x-2.5 text-gold-500 mb-6">
            <TrendingUp className="w-5 h-5 flex-shrink-0" />
            <h2 className="font-serif text-2xl font-bold text-white">
              Distribution &amp; Partnership Opportunities
            </h2>
          </div>
          <div className="space-y-5">
            {industry.opportunities.map((item) => (
              <div
                key={item.title}
                className="border-b border-slate-800 pb-4 last:border-0 last:pb-0"
              >
                <h3 className="font-sans font-bold text-sm text-gold-500">{item.title}</h3>
                <p className="text-xs text-slate-300 font-light leading-relaxed mt-1.5">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
