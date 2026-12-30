import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Phone, MapPin, X, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { getAppTranslations } from '../../utils/appTranslations';
import { trackConversionEvent } from '../../lib/analytics';
import type { LanguageCode } from '../../translations';
import './ContactDeskModal.css';

interface ContactDeskModalProps {
  isOpen: boolean;
  language: LanguageCode;
  onClose: () => void;
}

export default function ContactDeskModal({
  isOpen,
  language,
  onClose,
}: ContactDeskModalProps) {
  const copy = getAppTranslations(language);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="contact-modal-backdrop"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="contact-desk-heading"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            transition={{ duration: 0.28, ease: [0.34, 1.56, 0.64, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="contact-modal-card"
          >
            <div className="px-8 pt-8 pb-6 bg-navy-900 text-white relative">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gold-500/10 rounded-full blur-2xl" />

              <button
                onClick={onClose}
                className="absolute top-6 right-6 p-2 rounded-full bg-white/5 hover:bg-white/10 text-white/70 hover:text-white transition-colors cursor-pointer"
                aria-label="Close contact panel"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="flex items-center gap-x-2 text-gold-500 mb-1.5">
                <ShieldCheck className="w-4.5 h-4.5" />
                <span className="text-[10px] font-bold tracking-[2.5px] uppercase">
                  {copy.footDesk}
                </span>
              </div>
              <h2 id="contact-desk-heading" className="font-serif text-3xl font-bold tracking-tight">
                {copy.contactTitle}
              </h2>
              <p className="text-slate-400 text-xs font-light mt-2 leading-relaxed">
                {copy.contactDesc}
              </p>
            </div>

            <div className="p-8 space-y-6">
              <a
                href="mailto:business@bridgyx.in"
                onClick={() => trackConversionEvent('click_email', { email: 'business@bridgyx.in' })}
                className="flex items-start gap-x-4 p-4 rounded-2xl bg-slate-50 border border-slate-100 hover:border-gold-500/40 hover:bg-gold-50/20 transition-all group cursor-pointer"
              >
                <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center border border-slate-200/60 shadow-xs text-gold-500 group-hover:bg-gold-500 group-hover:text-white transition-all">
                  <Mail className="w-4.5 h-4.5" />
                </div>
                <div>
                  <span className="text-[10px] font-bold text-slate-400 tracking-wider uppercase block">
                    {copy.contactEmailLabel}
                  </span>
                  <span className="font-mono text-sm font-bold text-navy-900 block mt-0.5">
                    business@bridgyx.in
                  </span>
                  <span className="text-[10.5px] text-slate-500 mt-1 block font-light">
                    {copy.contactEmailSub}
                  </span>
                </div>
              </a>

              <a
                href="https://wa.me/917676582149"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackConversionEvent('click_whatsapp', { phone: '+917676582149' })}
                className="flex items-start gap-x-4 p-4 rounded-2xl bg-slate-50 border border-slate-100 hover:border-gold-500/40 hover:bg-gold-50/20 transition-all group cursor-pointer"
              >
                <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center border border-slate-200/60 shadow-xs text-gold-500 group-hover:bg-gold-500 group-hover:text-white transition-all">
                  <Phone className="w-4.5 h-4.5" />
                </div>
                <div>
                  <span className="text-[10px] font-bold text-slate-400 tracking-wider uppercase block">
                    {copy.contactPhoneLabel}
                  </span>
                  <span className="font-mono text-sm font-bold text-navy-900 block mt-0.5">
                    +91 76765 82149
                  </span>
                  <span className="text-[10.5px] text-slate-500 mt-1 block font-light">
                    {copy.contactPhoneSub}
                  </span>
                </div>
              </a>

              <div className="flex items-start gap-x-4 p-4 rounded-2xl bg-slate-50 border border-slate-100">
                <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center border border-slate-200/60 shadow-xs text-gold-500">
                  <MapPin className="w-4.5 h-4.5" />
                </div>
                <div>
                  <span className="text-[10px] font-bold text-slate-400 tracking-wider uppercase block">
                    {copy.contactHeadquartersLabel}
                  </span>
                  <p className="text-[11px] text-slate-700 mt-0.5 font-light leading-relaxed">
                    0407, Godrej Ananda, KIADB, Gummanahalli, Bagaluru, Bengaluru, Karnataka 562149
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center gap-x-2 text-[10.5px] text-slate-500 justify-center">
                <CheckCircle2 className="w-4 h-4 text-gold-500" />
                <span className="font-serif italic text-gold-800">
                  {copy.responseCommitmentQuote}
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
