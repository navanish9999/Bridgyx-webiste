import React from 'react';
import { ArrowRight, Building2, ChevronRight, Globe2, ShieldCheck, Layers } from 'lucide-react';
import { ADJACENT_SECTORS, PRIMARY_INDUSTRIES } from '../data/industriesData';

interface IndustriesHubProps {
  onNavigate: (route: string) => void;
  onContactClick: () => void;
}

export default function IndustriesHub({ onNavigate, onContactClick }: IndustriesHubProps) {
  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, route: string) => {
    e.preventDefault();
    onNavigate(route);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="bg-white min-h-screen py-12 md:py-16 text-left">
      <div className="max-w-7xl mx-auto px-6">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-8">
          <ol className="flex flex-wrap items-center gap-x-2 text-[11px] font-medium text-slate-400">
            <li>
              <a
                href="/"
                onClick={(e) => handleLinkClick(e, 'overview')}
                className="hover:text-gold-600 transition-colors"
              >
                Home
              </a>
            </li>
            <li>
              <ChevronRight className="w-3 h-3 text-slate-300" />
            </li>
            <li className="text-navy-900 font-semibold" aria-current="page">
              Industries
            </li>
          </ol>
        </nav>

        {/* Page Header */}
        <div className="max-w-3xl mb-16">
          <span className="uppercase tracking-[2.5px] text-[10px] font-bold text-gold-500 block mb-2">
            SECTOR-SPECIFIC EXECUTION
          </span>
          <h1 className="heading-serif text-4xl md:text-5xl text-navy-900 tracking-tight leading-[1.1]">
            Industries We Serve for India Market Entry
          </h1>
          <p className="text-slate-600 mt-4 text-base font-light leading-relaxed">
            Every sector in India runs on distinct distributor structures, buyer procurement cycles, and compliance prerequisites. BRIDGYX executes targeted B2B business development, importer identification, and local representation across priority international export industries.
          </p>
        </div>

        {/* 6 Priority Industry Landing Pages */}
        <section className="mb-20" aria-labelledby="priority-sectors-heading">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 border-b border-slate-100 pb-6">
            <div>
              <span className="uppercase tracking-[2px] text-[10px] font-bold text-slate-400 block mb-1">
                PRIORITY ENTRY CLUSTERS
              </span>
              <h2 id="priority-sectors-heading" className="heading-serif text-3xl text-navy-900">
                Dedicated India Market Entry Pathways
              </h2>
            </div>
            <p className="text-xs text-slate-500 font-light max-w-md">
              Explore sector-specific challenges, distribution opportunities, and execution frameworks tailored to international B2B suppliers and brands.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PRIMARY_INDUSTRIES.map((industry, idx) => (
              <a
                key={industry.slug}
                href={industry.path}
                onClick={(e) => handleLinkClick(e, industry.path.slice(1))}
                className="group bg-slate-50 hover:bg-white border border-slate-100 hover:border-gold-500/50 rounded-2xl p-8 flex flex-col justify-between transition-all duration-300 shadow-xs hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <span className="text-[9.5px] font-bold tracking-[2px] text-gold-600 uppercase">
                      {industry.badge}
                    </span>
                    <span className="font-mono text-xs text-slate-300 font-bold">
                      0{idx + 1}
                    </span>
                  </div>
                  <h3 className="font-serif text-xl font-bold text-navy-900 leading-snug group-hover:text-gold-700 transition-colors">
                    {industry.shortTitle}
                  </h3>
                  <p className="text-xs text-slate-500 font-light leading-relaxed mt-3">
                    {industry.subtitle}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-200/60 flex items-center justify-between text-xs font-semibold text-navy-900">
                  <span>Explore India Entry Strategy</span>
                  <ArrowRight className="w-4 h-4 text-gold-500 group-hover:translate-x-1 transition-transform" />
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* Additional B2B Sectors Covered */}
        <section className="bg-navy-900 text-white rounded-3xl p-8 md:p-12 border border-gold-500/20 mb-20" aria-labelledby="adjacent-sectors-heading">
          <div className="max-w-2xl mb-10">
            <span className="uppercase tracking-[2px] text-[10px] font-bold text-gold-500 block mb-2">
              BROADER B2B COVERAGE
            </span>
            <h2 id="adjacent-sectors-heading" className="heading-serif text-3xl text-white">
              Additional Industrial & Export Sectors
            </h2>
            <p className="text-slate-400 text-xs mt-3 font-light leading-relaxed">
              Beyond our six core clusters, our India business development desk structures custom distributor searches, buyer identification, and market validation mandates across these international B2B industries.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {ADJACENT_SECTORS.map((sector) => (
              <div
                key={sector.title}
                className="bg-navy-800/50 border border-slate-800 rounded-2xl p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-x-2 text-gold-500 mb-3">
                    <Layers className="w-4 h-4 flex-shrink-0" />
                    <span className="text-[10px] font-mono uppercase tracking-wider">
                      {sector.entryFocus}
                    </span>
                  </div>
                  <h3 className="font-sans font-bold text-sm text-white mb-2">
                    {sector.title}
                  </h3>
                  <p className="text-xs text-slate-400 font-light leading-relaxed">
                    {sector.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Target Markets & Positioning Strip */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-20 items-stretch">
          <div className="lg:col-span-7 bg-slate-50 rounded-2xl p-8 border border-slate-100">
            <div className="flex items-center gap-x-2 text-gold-600 mb-2">
              <Globe2 className="w-4 h-4" />
              <span className="text-[10px] font-bold uppercase tracking-[2px]">INTERNATIONAL SOURCE MARKETS</span>
            </div>
            <h2 className="heading-serif text-2xl text-navy-900 mb-4">
              Representing Global Companies Entering India
            </h2>
            <p className="text-xs text-slate-600 font-light leading-relaxed mb-5">
              BRIDGYX partners with international manufacturers, export-oriented SMEs, mid-sized enterprises, and B2B suppliers from the United States, South Korea, Japan, Germany, the United Kingdom, France, Italy, the Netherlands, Sweden, Switzerland, Singapore, and other global trade hubs.
            </p>
            <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs font-semibold text-navy-900">
              <a
                href="/why-representation"
                onClick={(e) => handleLinkClick(e, 'why-representation')}
                className="inline-flex items-center gap-x-1.5 hover:text-gold-600 transition-colors"
              >
                <span>Why Local Representation Matters</span>
                <ArrowRight className="w-3.5 h-3.5 text-gold-500" />
              </a>
              <a
                href="/programs"
                onClick={(e) => handleLinkClick(e, 'programs')}
                className="inline-flex items-center gap-x-1.5 hover:text-gold-600 transition-colors"
              >
                <span>Compare India Market Entry Programs</span>
                <ArrowRight className="w-3.5 h-3.5 text-gold-500" />
              </a>
              <a
                href="/mice"
                onClick={(e) => handleLinkClick(e, 'mice')}
                className="inline-flex items-center gap-x-1.5 hover:text-gold-600 transition-colors"
              >
                <span>B2B Trade Missions & MICE</span>
                <ArrowRight className="w-3.5 h-3.5 text-gold-500" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 bg-white rounded-2xl p-8 border border-slate-200/70 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-x-2 text-gold-600 mb-2">
                <ShieldCheck className="w-4 h-4" />
                <span className="text-[10px] font-bold uppercase tracking-[2px]">EXECUTION PARTNER</span>
              </div>
              <h2 className="heading-serif text-2xl text-navy-900 mb-3">
                Discuss Your India Market Entry
              </h2>
              <p className="text-xs text-slate-600 font-light leading-relaxed mb-6">
                We operate strictly as your on-ground India market-entry and business development execution partner — not a digital marketing agency, recruitment firm, or general trading company.
              </p>
            </div>
            <button
              onClick={onContactClick}
              className="w-full px-6 py-3.5 bg-navy-900 hover:bg-black text-white text-xs tracking-widest uppercase font-bold rounded-xl border border-gold-500/20 flex items-center justify-center gap-x-2 cursor-pointer transition-colors"
            >
              <Building2 className="w-4 h-4 text-gold-500" />
              <span>Schedule a Consultation</span>
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}
