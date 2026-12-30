import React from 'react';
import type { HomeHubTranslations } from '../../utils/homeHubTranslations';
import './CorePillarsSection.css';

interface CorePillarsSectionProps {
  copy: HomeHubTranslations;
}

export default function CorePillarsSection({ copy }: CorePillarsSectionProps) {
  return (
    <section className="core-pillars-section">
      <div className="core-pillars-container">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="core-pillars-eyebrow">{copy.pillarsLabel}</span>
          <h2 className="core-pillars-title">
            {copy.pillarsTitle}
          </h2>
          <p className="text-slate-400 text-sm mt-4 font-light">{copy.pillarsDesc}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {copy.pillars.map((pillar) => (
            <div
              key={pillar.number}
              className="bg-navy-800/50 hover:bg-navy-800 border border-slate-800 hover:border-gold-500/30 p-8 rounded-2xl transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                <span className="font-mono text-3xl font-extrabold text-gold-500/20 group-hover:text-gold-500/40 transition-colors">
                  {pillar.number}
                </span>
                <h3 className="text-lg font-sans font-bold mt-4 mb-3 text-white">
                  {pillar.title}
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed font-light">
                  {pillar.desc}
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-slate-800/60 text-left">
                <span className="text-[10px] font-bold tracking-widest text-gold-500 uppercase">
                  {pillar.tag}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
