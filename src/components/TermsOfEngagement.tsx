import React from 'react';
import { Shield, FileText, CheckCircle, Scale, Clock } from 'lucide-react';
import { useLanguage } from '../LanguageContext';

export default function TermsOfEngagement() {
  const { language } = useLanguage();

  return (
    <div id="terms-of-engagement-view" className="py-20 bg-white text-left">
      <div className="max-w-4xl mx-auto px-6">
        
        {/* HEADER SECTION */}
        <div className="border-b border-slate-100 pb-8 mb-12">
          <span className="uppercase tracking-[2.5px] text-[10px] font-bold text-slate-400 block mb-2">
            OPERATIONAL FRAMES
          </span>
          <h1 className="font-serif text-4xl md:text-5xl text-navy-900 tracking-tight leading-[1.1] mb-4">
            Terms of Engagement
          </h1>
          <p className="text-slate-500 text-sm font-light leading-relaxed max-w-2xl">
            The legal and operational guidelines governing active corporate representation and commercial growth programs managed by BRIDGYX in India.
          </p>
        </div>

        {/* CONTENT */}
        <div className="space-y-10 text-slate-700 text-sm font-light leading-relaxed">
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <div className="p-5 bg-slate-50 rounded-2xl border border-slate-100 flex flex-col gap-y-3">
              <Clock className="w-5 h-5 text-gold-500" />
              <div className="font-serif text-base text-navy-900 font-bold">12-Month Cycles</div>
              <p className="text-xs text-slate-500 font-light leading-normal">
                Strategic campaigns require a structured, 12-month horizon to establish brand trust and lock in recurring distributors.
              </p>
            </div>
            <div className="p-5 bg-slate-50 rounded-2xl border border-slate-100 flex flex-col gap-y-3">
              <CheckCircle className="w-5 h-5 text-gold-500" />
              <div className="font-serif text-base text-navy-900 font-bold">Execution Guarantee</div>
              <p className="text-xs text-slate-500 font-light leading-normal">
                We define measurable commercial outcomes, monthly progress logs, and complete dedicated executive deployment.
              </p>
            </div>
            <div className="p-5 bg-slate-50 rounded-2xl border border-slate-100 flex flex-col gap-y-3">
              <Scale className="w-5 h-5 text-gold-500" />
              <div className="font-serif text-base text-navy-900 font-bold">Absolute Compliance</div>
              <p className="text-xs text-slate-500 font-light leading-normal">
                All client relationships operate in complete conformity with corporate tax laws, customs, and CDSCO rules.
              </p>
            </div>
          </div>

          <section className="space-y-3">
            <h2 className="font-serif text-xl text-navy-900 font-bold">1. Professional Scope & Active Representation</h2>
            <p>
              BRIDGYX operates solely as an on-ground business development and corporate representation force in India. All actions are authorized and coordinated through direct client sign-off. We do not provide passive consultancy reports; we actively construct commercial networks, engage target distributors, and execute negotiation pipelines.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-xl text-navy-900 font-bold">2. Program Structure & Engagement</h2>
            <p>
              Depending on the chosen structure:
            </p>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong>Market Access Program:</strong> Structured over a fixed 3-to-4 month span to establish market viability, profile initial distributor pools, and conduct face-to-face hosted mission meetings.
              </li>
              <li>
                <strong>Growth Partner Program:</strong> Operates on an ongoing, annual renewable cycle. Features a dedicated commercial director representing your brand in India to continuously generate and lock in sales volume.
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-xl text-navy-900 font-bold">3. Commercial Integrity & Exclusivity</h2>
            <p>
              To safeguard commercial focus, BRIDGYX commits to a strict conflict-of-interest exclusion framework. We will not actively represent directly competing brands within the exact same product segment and market tier concurrently.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-xl text-navy-900 font-bold">4. Client Commitments & Input Requirements</h2>
            <p>
              Clients must supply necessary product specifications, active catalog resources, pricing models, and certifications required to legally navigate the Indian market. Delay in providing these resources may alter planned timeline estimations.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-xl text-navy-900 font-bold">5. Governing Jurisdictions</h2>
            <p>
              These Terms are governed by and construed in accordance with the laws of Bengaluru, Karnataka, India, under standard arbitration procedures.
            </p>
            <p>
              For corporate desk review or to customize your specific engagement terms, submit your draft portfolio parameters directly to <a href="mailto:business@bridgyx.in" className="text-gold-600 font-semibold hover:underline">business@bridgyx.in</a>.
            </p>
          </section>

        </div>

      </div>
    </div>
  );
}
