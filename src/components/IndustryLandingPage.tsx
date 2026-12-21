import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Compass,
  AlertTriangle,
  TrendingUp,
  Briefcase,
} from 'lucide-react';
import {
  PRIMARY_INDUSTRIES,
  type IndustryPageData,
} from '../data/industriesData';

interface IndustryLandingPageProps {
  industry: IndustryPageData;
  onNavigate: (route: string) => void;
  onContactClick: () => void;
}

export default function IndustryLandingPage({
  industry,
  onNavigate,
  onContactClick,
}: IndustryLandingPageProps) {
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, route: string) => {
    e.preventDefault();
    onNavigate(route);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const relatedIndustries = industry.relatedSlugs
    .map((slug) => PRIMARY_INDUSTRIES.find((item) => item.slug === slug))
    .filter((item): item is IndustryPageData => Boolean(item));

  return (
    <div className="bg-white min-h-screen py-12 md:py-16 text-left">
      <div className="max-w-7xl mx-auto px-6">
        {/* Breadcrumbs */}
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
            <li>
              <a
                href="/industries"
                onClick={(e) => handleLinkClick(e, 'industries')}
                className="hover:text-gold-600 transition-colors"
              >
                Industries
              </a>
            </li>
            <li>
              <ChevronRight className="w-3 h-3 text-slate-300" />
            </li>
            <li className="text-navy-900 font-semibold" aria-current="page">
              {industry.shortTitle}
            </li>
          </ol>
        </nav>

        {/* Hero Header */}
        <header className="max-w-4xl mb-16 pb-12 border-b border-slate-100">
          <span className="uppercase tracking-[2.5px] text-[10px] font-bold text-gold-500 block mb-3">
            {industry.badge}
          </span>
          <h1 className="heading-serif text-4xl md:text-5xl text-navy-900 tracking-tight leading-[1.1]">
            {industry.h1}
          </h1>
          <p className="text-slate-600 text-base md:text-lg font-light leading-relaxed mt-5 max-w-3xl">
            {industry.subtitle}
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4">
            <button
              onClick={onContactClick}
              className="px-7 py-3.5 bg-navy-900 hover:bg-black text-white text-xs tracking-widest uppercase font-bold rounded-xl border border-gold-500/20 flex items-center justify-center gap-x-2 cursor-pointer transition-colors"
            >
              <span>{industry.ctaLabel}</span>
              <ArrowRight className="w-4 h-4 text-gold-500" />
            </button>
            <a
              href="/programs"
              onClick={(e) => handleLinkClick(e, 'programs')}
              className="px-7 py-3.5 border border-slate-200 hover:border-navy-900 text-navy-900 text-xs tracking-widest uppercase font-bold rounded-xl flex items-center justify-center gap-x-2 transition-colors"
            >
              <span>Explore Market Entry Programs</span>
            </a>
          </div>
        </header>

        {/* Overview + Target Profiles */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-20 items-start" aria-labelledby="overview-heading">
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
          <div className="bg-slate-50 rounded-2xl p-8 border border-slate-200/60">
            <div className="flex items-center gap-x-2.5 text-navy-900 mb-6">
              <AlertTriangle className="w-5 h-5 text-red-500 flex-shrink-0" />
              <h2 className="font-serif text-2xl font-bold text-navy-900">
                India Market Entry Challenges
              </h2>
            </div>
            <div className="space-y-5">
              {industry.challenges.map((item) => (
                <div key={item.title} className="border-b border-slate-200/60 pb-4 last:border-0 last:pb-0">
                  <h3 className="font-sans font-bold text-sm text-navy-900">
                    {item.title}
                  </h3>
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
                Distribution & Partnership Opportunities
              </h2>
            </div>
            <div className="space-y-5">
              {industry.opportunities.map((item) => (
                <div key={item.title} className="border-b border-slate-800 pb-4 last:border-0 last:pb-0">
                  <h3 className="font-sans font-bold text-sm text-gold-500">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-300 font-light leading-relaxed mt-1.5">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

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
                <span className="font-mono text-xs font-bold text-gold-600">
                  0{idx + 1}
                </span>
                <h3 className="font-sans font-bold text-base text-navy-900">
                  {service.title}
                </h3>
                <p className="text-xs text-slate-600 font-light leading-relaxed">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* How BRIDGYX Executes */}
        <section className="bg-slate-50 rounded-3xl p-8 md:p-12 border border-slate-100 mb-20" aria-labelledby="execution-heading">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-4">
              <div className="flex items-center gap-x-2 text-gold-600 mb-2">
                <Compass className="w-4 h-4" />
                <span className="text-[10px] font-bold uppercase tracking-[2px]">ON-GROUND MODEL</span>
              </div>
              <h2 id="execution-heading" className="heading-serif text-3xl text-navy-900 leading-tight">
                How BRIDGYX Executes in India
              </h2>
              <p className="text-xs text-slate-500 font-light leading-relaxed mt-3">
                We operate under your brand banner as an accountable India business development team — converting strategy into qualified commercial partnerships.
              </p>
              <a
                href="/why-representation"
                onClick={(e) => handleLinkClick(e, 'why-representation')}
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
        <section className="mb-16 pt-12 border-t border-slate-100" aria-labelledby="related-industries-heading">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <h2 id="related-industries-heading" className="heading-serif text-2xl text-navy-900">
              Related India Market Entry Sectors
            </h2>
            <a
              href="/industries"
              onClick={(e) => handleLinkClick(e, 'industries')}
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
                onClick={(e) => handleLinkClick(e, rel.path.slice(1))}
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
        <section className="bg-navy-900 text-white rounded-3xl p-8 md:p-12 text-center border border-gold-500/20">
          <h2 className="heading-serif text-3xl text-white">
            {industry.ctaHeadline}
          </h2>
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
              onClick={(e) => handleLinkClick(e, 'faq')}
              className="px-8 py-3.5 bg-white/10 hover:bg-white/15 border border-white/15 text-white text-xs font-bold tracking-widest uppercase rounded-xl transition-colors"
            >
              Read India Market Entry FAQ
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}
