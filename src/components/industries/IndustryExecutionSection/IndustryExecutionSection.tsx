import React from 'react';
import { ArrowRight, Compass } from 'lucide-react';
import type { IndustryPageData } from '../../../data/industriesData';
import './IndustryExecutionSection.css';

interface IndustryExecutionSectionProps {
  industry: IndustryPageData;
  onLinkClick: (e: React.MouseEvent<HTMLAnchorElement>, route: string) => void;
}

export default function IndustryExecutionSection({
  industry,
  onLinkClick,
}: IndustryExecutionSectionProps) {
  return (
    <>
      {/* Relevant BRIDGYX Services */}
      <section className="mb-20" aria-labelledby="services-heading">
        <div className="max-w-2xl mb-10">
          <span className="uppercase tracking-[2px] text-[10px] font-bold text-gold-500 block mb-2">
            RELEVANT SERVICES
          </span>
          <h2 id="services-heading" className="heading-serif text-3xl text-navy-900">
            BRIDGYX Commercial Services for {industry.shortTitle}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {industry.services.map((service, idx) => (
            <div
              key={service.title}
              className="bg-white border border-slate-200/70 rounded-2xl p-7 flex flex-col gap-y-2.5"
            >
              <span className="font-mono text-xs font-bold text-gold-600">0{idx + 1}</span>
              <h3 className="font-sans font-bold text-base text-navy-900">{service.title}</h3>
              <p className="text-xs text-slate-600 font-light leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* How BRIDGYX Executes */}
      <section
        className="industry-execution-panel"
        aria-labelledby="execution-heading"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-4">
            <div className="flex items-center gap-x-2 text-gold-600 mb-2">
              <Compass className="w-4 h-4" />
              <span className="text-[10px] font-bold uppercase tracking-[2px]">
                ON-GROUND MODEL
              </span>
            </div>
            <h2
              id="execution-heading"
              className="heading-serif text-3xl text-navy-900 leading-tight"
            >
              How BRIDGYX Executes in India
            </h2>
            <p className="text-xs text-slate-500 font-light leading-relaxed mt-3">
              We operate under your brand banner as an accountable India business development team — converting strategy into qualified commercial partnerships.
            </p>
            <a
              href="/why-representation"
              onClick={(e) => onLinkClick(e, 'why-representation')}
              className="mt-5 inline-flex items-center gap-x-1.5 text-xs font-bold text-navy-900 hover:text-gold-600 transition-colors"
            >
              <span>View Our 5-Step Methodology</span>
              <ArrowRight className="w-3.5 h-3.5 text-gold-500" />
            </a>
          </div>
          <div className="lg:col-span-8 space-y-4">
            {industry.howBridgyxExecutes.map((step, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl p-5 border border-slate-200/60 flex items-start gap-x-4"
              >
                <span className="w-7 h-7 rounded-lg bg-navy-900 text-gold-500 font-mono text-xs font-bold flex items-center justify-center flex-shrink-0">
                  {idx + 1}
                </span>
                <p className="text-xs md:text-sm text-slate-700 font-light leading-relaxed">
                  {step}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
