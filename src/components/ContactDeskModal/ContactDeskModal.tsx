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
            <div className="contact-modal-header">
              <div className="contact-modal-glow" />

              <button
                onClick={onClose}
                className="contact-modal-close"
                aria-label="Close contact panel"
              >
                <X className="contact-modal-close-icon" />
              </button>

              <div className="contact-modal-eyebrow-row">
                <ShieldCheck className="contact-modal-shield-icon" />
                <span className="contact-modal-eyebrow">{copy.footDesk}</span>
              </div>
              <h2 id="contact-desk-heading" className="contact-modal-title">
                {copy.contactTitle}
              </h2>
              <p className="contact-modal-desc">{copy.contactDesc}</p>
            </div>

            <div className="contact-modal-body">
              <a
                href="mailto:business@bridgyx.in"
                onClick={() => trackConversionEvent('click_email', { email: 'business@bridgyx.in' })}
                className="contact-modal-channel contact-modal-channel-interactive"
              >
                <div className="contact-modal-icon-box">
                  <Mail className="contact-modal-shield-icon" />
                </div>
                <div>
                  <span className="contact-modal-channel-label">{copy.contactEmailLabel}</span>
                  <span className="contact-modal-channel-value">business@bridgyx.in</span>
                  <span className="contact-modal-channel-sub">{copy.contactEmailSub}</span>
                </div>
              </a>

              <a
                href="https://wa.me/917676582149"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackConversionEvent('click_whatsapp', { phone: '+917676582149' })}
                className="contact-modal-channel contact-modal-channel-interactive"
              >
                <div className="contact-modal-icon-box">
                  <Phone className="contact-modal-shield-icon" />
                </div>
                <div>
                  <span className="contact-modal-channel-label">{copy.contactPhoneLabel}</span>
                  <span className="contact-modal-channel-value">+91 76765 82149</span>
                  <span className="contact-modal-channel-sub">{copy.contactPhoneSub}</span>
                </div>
              </a>

              <div className="contact-modal-channel">
                <div className="contact-modal-icon-box">
                  <MapPin className="contact-modal-shield-icon" />
                </div>
                <div>
                  <span className="contact-modal-channel-label">
                    {copy.contactHeadquartersLabel}
                  </span>
                  <p className="contact-modal-address">
                    0407, Godrej Ananda, KIADB, Gummanahalli, Bagaluru, Bengaluru, Karnataka 562149
                  </p>
                </div>
              </div>

              <div className="contact-modal-footer">
                <CheckCircle2 className="contact-modal-check-icon" />
                <span className="contact-modal-quote">{copy.responseCommitmentQuote}</span>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
