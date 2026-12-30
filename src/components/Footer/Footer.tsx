import React from 'react';
import { Linkedin, Instagram, CheckCircle, MessageCircle } from 'lucide-react';
import Logo from '../Logo/Logo';
import { useLanguage } from '../../LanguageContext';
import { getFooterTranslations } from '../utils/footerTranslations';
import './Footer.css';

interface FooterProps {
  onTabClick: (tabId: string) => void;
}

export default function Footer({ onTabClick }: FooterProps) {
  const currentYear = new Date().getFullYear();
  const { language } = useLanguage();
  const copy = getFooterTranslations(language);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, tabId: string) => {
    e.preventDefault();
    onTabClick(tabId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      className="site-footer"
      dir={language === 'ar' ? 'rtl' : 'ltr'}
    >
      {/* Background decoration */}
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-gold-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="footer-container">
        <div className="footer-grid">
          {/* Brand & Socials Section */}
          <div className="lg:col-span-5 space-y-6">
            <Logo variant="light" size="md" />

            <p className="text-xs text-slate-400 font-light leading-relaxed max-w-sm">
              {copy.footDesc}
            </p>

            {/* Commitment Quote */}
            <div className="p-4 bg-navy-900 rounded-xl border border-gold-500/10 max-w-sm">
              <div className="flex items-center gap-x-2 text-gold-500 mb-1">
                <CheckCircle className="w-3.5 h-3.5" />
                <span className="text-[10px] font-bold tracking-wider uppercase">
                  {copy.commitmentTitle}
                </span>
              </div>
              <p className="font-serif italic text-xs text-slate-300 leading-normal">
                {copy.commitmentQuote}
              </p>
            </div>

            {/* Official Social Channels */}
            <div className="space-y-2.5">
              <span className="text-[9px] font-bold uppercase tracking-widest text-slate-500 block">
                {copy.footChannel}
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
              {copy.navigationTitle}
            </span>
            <div className="flex flex-col gap-y-2.5 text-xs">
              {copy.quickLinks.map((item) => (
                <a
                  key={item.id}
                  href={item.path}
                  onClick={(e) => handleNavClick(e, item.id)}
                  className="text-left text-slate-400 hover:text-gold-500 transition-colors cursor-pointer"
                  style={{ whiteSpace: 'pre-line' }}
                >
                  {item.label.replace('\n', ' ')}
                </a>
              ))}
            </div>
          </div>

          {/* Direct Contact Desk Section */}
          <div className="lg:col-span-4 space-y-6">
            <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500 block">
              {copy.footDesk}
            </span>
            <div className="space-y-5 text-xs font-light">
              <div className="space-y-1">
                <span className="font-cormorant font-bold text-[11px] tracking-[0.25em] text-[#C9A84C] uppercase block">
                  {copy.footPhone}
                </span>
                <div className="flex flex-col gap-y-1 text-slate-400 font-sans">
                  <a
                    href="tel:+917676582149"
                    className="hover:text-[#C9A84C] transition-colors duration-150"
                  >
                    +91 76765 82149
                  </a>
                  <a
                    href="tel:+918050199677"
                    className="hover:text-[#C9A84C] transition-colors duration-150"
                  >
                    +91 80501 99677
                  </a>
                </div>
              </div>

              <div className="space-y-1">
                <span className="font-cormorant font-bold text-[11px] tracking-[0.25em] text-[#C9A84C] uppercase block">
                  {copy.footEmail}
                </span>
                <div className="flex flex-col gap-y-1 text-slate-400 font-sans">
                  <a
                    href="mailto:business@bridgyx.in"
                    className="hover:text-[#C9A84C] transition-colors duration-150"
                  >
                    business@bridgyx.in
                  </a>
                  <a
                    href="mailto:vikram@bridgyx.in"
                    className="hover:text-[#C9A84C] transition-colors duration-150"
                  >
                    vikram@bridgyx.in
                  </a>
                </div>
              </div>

              <div className="space-y-1">
                <span className="font-cormorant font-bold text-[11px] tracking-[0.25em] text-[#C9A84C] uppercase block">
                  {copy.footAddress}
                </span>
                <p className="text-slate-400 font-sans leading-relaxed">
                  0407, Godrej Ananda, KIADB, Gummanahalli, Bagaluru, Bengaluru, Karnataka 562149
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Line Info */}
        <div className="footer-bottom">
          <div>{copy.footCopyright.replace('2026', String(currentYear))}</div>
          <div className="flex gap-x-6">
            <a
              href="/privacy-policy"
              className="hover:text-gold-500 transition-colors cursor-pointer"
              onClick={(e) => handleNavClick(e, 'privacy-policy')}
            >
              {copy.privacyPolicy}
            </a>
            <a
              href="/terms-of-engagement"
              className="hover:text-gold-500 transition-colors cursor-pointer"
              onClick={(e) => handleNavClick(e, 'terms-of-engagement')}
            >
              {copy.termsOfEngagement}
            </a>
            <a
              href="/contact"
              className="hover:text-gold-500 transition-colors cursor-pointer"
              onClick={(e) => {
                e.preventDefault();
                onTabClick('contact');
              }}
            >
              {copy.contact}
            </a>
          </div>
          <div className="flex items-center gap-x-2 text-[10px] font-mono tracking-widest text-gold-500/60">
            <span>{copy.hqBadge}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
