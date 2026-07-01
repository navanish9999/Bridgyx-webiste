import React from 'react';
import { Linkedin, Instagram, CheckCircle, MessageCircle } from 'lucide-react';
import Logo from './Logo';

interface FooterProps {
  onTabClick: (tabId: string) => void;
}

export default function Footer({ onTabClick }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-navy-950 text-white border-t border-slate-800 pt-16 pb-12 text-left relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-gold-500/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-y-12 lg:gap-x-12 pb-16 border-b border-slate-800">
          
          {/* Brand & Socials Section */}
          <div className="lg:col-span-5 space-y-6">
            <Logo variant="light" size="md" />

            <p className="text-xs text-slate-400 font-light leading-relaxed max-w-sm">
              We operate as your dedicated on-ground representation team in India — aligning strategy, managing local compliance, and scaling B2B distributor networks.
            </p>

            {/* Commitment Quote from Page 12 of the blueprint */}
            <div className="p-4 bg-navy-900 rounded-xl border border-gold-500/10 max-w-sm">
              <div className="flex items-center gap-x-2 text-gold-500 mb-1">
                <CheckCircle className="w-3.5 h-3.5" />
                <span className="text-[10px] font-bold tracking-wider uppercase">Our Response Commitment</span>
              </div>
              <p className="font-serif italic text-xs text-slate-300 leading-normal">
                "We respond within one business day."
              </p>
            </div>

            {/* LinkedIn & Instagram Icons - explicitly requested to open in new tab */}
            <div className="space-y-2.5">
              <span className="text-[9px] font-bold uppercase tracking-widest text-slate-500 block">
                Official Channels
              </span>
              <div className="flex gap-x-3">
                <a 
                  href="https://www.linkedin.com/company/bridgyx/?viewAsMember=true" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-9 h-9 bg-navy-900 hover:bg-gold-500 hover:text-navy-900 text-slate-400 border border-slate-800 hover:border-gold-500 rounded-xl flex items-center justify-center transition-all cursor-pointer"
                  title="LinkedIn"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <a 
                  href="https://www.instagram.com/brid.gyx/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-9 h-9 bg-navy-900 hover:bg-gold-500 hover:text-navy-900 text-slate-400 border border-slate-800 hover:border-gold-500 rounded-xl flex items-center justify-center transition-all cursor-pointer"
                  title="Instagram"
                >
                  <Instagram className="w-4 h-4" />
                </a>
                <a 
                  href="https://wa.me/917676582149" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-9 h-9 bg-navy-900 hover:bg-gold-500 hover:text-navy-900 text-slate-400 border border-slate-800 hover:border-gold-500 rounded-xl flex items-center justify-center transition-all cursor-pointer"
                  title="WhatsApp"
                >
                  <MessageCircle className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Quick Links Section */}
          <div className="lg:col-span-3 space-y-4">
            <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500 block">
              Dashboard Navigation
            </span>
            <div className="flex flex-col gap-y-2.5 text-xs">
              {[
                { id: 'overview', label: 'Home Hub' },
                { id: 'why-representation', label: 'Why Representation' },
                { id: 'programs', label: 'Programs Hub' },
                { id: 'mice', label: 'MICE Ecosystem' },
                { id: 'faq', label: 'Objections & FAQ' }
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    onTabClick(item.id);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="text-left text-slate-400 hover:text-gold-500 transition-colors cursor-pointer"
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* Direct Contact Desk Section (Strictly NO FORMS) */}
          <div className="lg:col-span-4 space-y-6">
            <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500 block">
              Direct Contact Desk
            </span>
            <div className="space-y-5 text-xs font-light">
              {/* PHONE SECTION */}
              <div className="space-y-1">
                <span className="font-cormorant font-bold text-[11px] tracking-[0.25em] text-[#C9A84C] uppercase block">
                  PHONE
                </span>
                <div className="flex flex-col gap-y-1 text-slate-400 font-sans">
                  <a href="tel:+917676582149" className="hover:text-[#C9A84C] transition-colors duration-150">
                    +91 76765 82149
                  </a>
                  <a href="tel:+918050199677" className="hover:text-[#C9A84C] transition-colors duration-150">
                    +91 80501 99677
                  </a>
                </div>
              </div>

              {/* EMAIL SECTION */}
              <div className="space-y-1">
                <span className="font-cormorant font-bold text-[11px] tracking-[0.25em] text-[#C9A84C] uppercase block">
                  EMAIL
                </span>
                <div className="flex flex-col gap-y-1 text-slate-400 font-sans">
                  <a href="mailto:business@bridgyx.in" className="hover:text-[#C9A84C] transition-colors duration-150">
                    business@bridgyx.in
                  </a>
                  <a href="mailto:vikram@bridgyx.in" className="hover:text-[#C9A84C] transition-colors duration-150">
                    vikram@bridgyx.in
                  </a>
                </div>
              </div>

              {/* ADDRESS SECTION */}
              <div className="space-y-1">
                <span className="font-cormorant font-bold text-[11px] tracking-[0.25em] text-[#C9A84C] uppercase block">
                  ADDRESS
                </span>
                <p className="text-slate-400 font-sans leading-relaxed">
                  0407, Godrej Ananda, KIADB, Gummanahalli, Bagaluru, Bengaluru, Karnataka 562149
                </p>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Line Info */}
        <div className="mt-12 flex flex-col md:flex-row items-center justify-between gap-y-4 text-[11px] text-slate-500 font-light">
          <div>
            &copy; {currentYear} BRIDGYX. India Growth Partner &amp; Global Business Development Firm. All rights reserved.
          </div>
          <div className="flex gap-x-6">
            <span className="hover:text-gold-500 transition-colors cursor-pointer" onClick={() => onTabClick('faq')}>Terms of Engagement</span>
            <span className="hover:text-gold-500 transition-colors cursor-pointer" onClick={() => onTabClick('faq')}>Compliance</span>
            <span className="hover:text-gold-500 transition-colors cursor-pointer" onClick={() => onTabClick('faq')}>SLA</span>
          </div>
          <div className="flex items-center gap-x-2 text-[10px] font-mono tracking-widest text-gold-500/60">
            <span>MUMBAI</span>
            <span>•</span>
            <span>SEOUL</span>
            <span>•</span>
            <span>MUNICH</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
