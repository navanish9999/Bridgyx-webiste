import React from 'react';
import { Shield, Lock, Eye, FileText, ArrowRight } from 'lucide-react';
import { useLanguage } from '../LanguageContext';

export default function PrivacyPolicy() {
  const { language } = useLanguage();

  return (
    <div id="privacy-policy-view" className="py-20 bg-white text-left">
      <div className="max-w-4xl mx-auto px-6">
        
        {/* HEADER SECTION */}
        <div className="border-b border-slate-100 pb-8 mb-12">
          <span className="uppercase tracking-[2.5px] text-[10px] font-bold text-slate-400 block mb-2">
            LEGAL ARCHITECTURE
          </span>
          <h1 className="font-serif text-4xl md:text-5xl text-navy-900 tracking-tight leading-[1.1] mb-4">
            Privacy Policy
          </h1>
          <p className="text-slate-500 text-sm font-light leading-relaxed max-w-2xl">
            This document outlines how BRIDGYX governs, protects, and handles commercial data, intellectual property, and institutional credentials. Effective July 2026.
          </p>
        </div>

        {/* CONTENT */}
        <div className="space-y-10 text-slate-700 text-sm font-light leading-relaxed">
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <div className="p-5 bg-slate-50 rounded-2xl border border-slate-100 flex flex-col gap-y-3">
              <Lock className="w-5 h-5 text-gold-500" />
              <div className="font-serif text-base text-navy-900 font-bold">Strict NDA Integration</div>
              <p className="text-xs text-slate-500 font-light leading-normal">
                All client portfolios, pricing structures, and product formulations are protected under immediate Non-Disclosure Agreements.
              </p>
            </div>
            <div className="p-5 bg-slate-50 rounded-2xl border border-slate-100 flex flex-col gap-y-3">
              <Shield className="w-5 h-5 text-gold-500" />
              <div className="font-serif text-base text-navy-900 font-bold">Regulatory Compliant</div>
              <p className="text-xs text-slate-500 font-light leading-normal">
                We execute all commercial development activities in full alignment with local regulatory and security standards in India.
              </p>
            </div>
            <div className="p-5 bg-slate-50 rounded-2xl border border-slate-100 flex flex-col gap-y-3">
              <Eye className="w-5 h-5 text-gold-500" />
              <div className="font-serif text-base text-navy-900 font-bold">Zero-Exposure Policy</div>
              <p className="text-xs text-slate-500 font-light leading-normal">
                Your proprietary trade secrets and corporate intellectual assets are never shared with unauthorized market distributors or buyers.
              </p>
            </div>
          </div>

          <section className="space-y-3">
            <h2 className="font-serif text-xl text-navy-900 font-bold">1. Corporate Information & Data Collection</h2>
            <p>
              BRIDGYX collects necessary organizational and commercial data to execute corporate expansion and market representation campaigns. We do not gather generic consumer tracker files. The institutional data we process includes:
            </p>
            <ul className="list-none space-y-2 pl-4">
              <li className="flex items-start gap-x-2">
                <ArrowRight className="w-4 h-4 text-gold-500 mt-0.5 flex-shrink-0" />
                <span>Corporate identification, tax registry details, and regulatory certificates.</span>
              </li>
              <li className="flex items-start gap-x-2">
                <ArrowRight className="w-4 h-4 text-gold-500 mt-0.5 flex-shrink-0" />
                <span>Product portfolios, pricing models, supply chain specifications, and technical formulations.</span>
              </li>
              <li className="flex items-start gap-x-2">
                <ArrowRight className="w-4 h-4 text-gold-500 mt-0.5 flex-shrink-0" />
                <span>Executive contact data, professional emails, and correspondence.</span>
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-xl text-navy-900 font-bold">2. Data Utilization & Commercial Representation</h2>
            <p>
              We utilize collected commercial information to design, propose, and execute localized business development strategies. Specifically, BRIDGYX utilizes your data to:
            </p>
            <ul className="list-none space-y-2 pl-4">
              <li className="flex items-start gap-x-2">
                <ArrowRight className="w-4 h-4 text-gold-500 mt-0.5 flex-shrink-0" />
                <span>Establish direct business development pipelines with premium corporate accounts and authorized distributors.</span>
              </li>
              <li className="flex items-start gap-x-2">
                <ArrowRight className="w-4 h-4 text-gold-500 mt-0.5 flex-shrink-0" />
                <span>Represent and present your corporate solutions to pre-vetted buyers.</span>
              </li>
              <li className="flex items-start gap-x-2">
                <ArrowRight className="w-4 h-4 text-gold-500 mt-0.5 flex-shrink-0" />
                <span>Compile rigorous market fit assessments and regulatory checks.</span>
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-xl text-navy-900 font-bold">3. Security & Safeguards</h2>
            <p>
              BRIDGYX implements robust security protocols to protect sensitive enterprise parameters against loss, unauthorized access, or leakage. Your documentation is stored on secured, sandboxed corporate environments with restricted role-based permissions.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-xl text-navy-900 font-bold">4. Client Rights & Direct Contact</h2>
            <p>
              Clients retain full ownership of their proprietary commercial data. You have the right to inspect, edit, or command the absolute deletion of your records from our systems at any stage of our relationship.
            </p>
            <p>
              For immediate assistance regarding data clearance or information security, contact our direct representation desk at <a href="mailto:business@bridgyx.in" className="text-gold-600 font-semibold hover:underline">business@bridgyx.in</a>.
            </p>
          </section>

        </div>

      </div>
    </div>
  );
}
