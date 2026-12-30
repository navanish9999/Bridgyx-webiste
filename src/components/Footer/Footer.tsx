import React from 'react';
import { Linkedin, Instagram, CheckCircle, MessageCircle, User } from 'lucide-react';
import Logo from '../Logo/Logo';
import { useLanguage } from '../../LanguageContext';
import { useAuth } from '../../AuthContext';
import { getFooterTranslations } from '../utils/footerTranslations';
import { getLoginTranslations } from '../utils/loginTranslations';
import './Footer.css';

interface FooterProps {
  onTabClick: (tabId: string) => void;
}

export default function Footer({ onTabClick }: FooterProps) {
  const currentYear = new Date().getFullYear();
  const { language } = useLanguage();
  const { user } = useAuth();
  const copy = getFooterTranslations(language);
  const loginCopy = getLoginTranslations(language);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, tabId: string) => {
    e.preventDefault();
    onTabClick(tabId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="site-footer" dir={language === 'ar' ? 'rtl' : 'ltr'}>
      <div className="footer-glow" />

      <div className="footer-container">
        <div className="footer-grid">
          <div className="footer-brand-col">
            <Logo variant="light" size="md" />

            <p className="footer-desc">{copy.footDesc}</p>

            <div className="footer-commitment-card">
              <div className="footer-commitment-head">
                <CheckCircle className="footer-commitment-icon" />
                <span className="footer-commitment-title">{copy.commitmentTitle}</span>
              </div>
              <p className="footer-commitment-quote">{copy.commitmentQuote}</p>
            </div>

            <div className="footer-channels">
              <span className="footer-channels-label">{copy.footChannel}</span>
              <div className="footer-social-list">
                <a
                  href="https://www.linkedin.com/company/bridgyx/?viewAsMember=true"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-social-link"
                  title="LinkedIn"
                >
                  <Linkedin className="footer-social-icon" />
                </a>
                <a
                  href="https://www.instagram.com/brid.gyx/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-social-link"
                  title="Instagram"
                >
                  <Instagram className="footer-social-icon" />
                </a>
                <a
                  href="https://wa.me/917676582149"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-social-link"
                  title="WhatsApp"
                >
                  <MessageCircle className="footer-social-icon" />
                </a>
              </div>
            </div>
          </div>

          <div className="footer-links-col">
            <span className="footer-section-heading">{copy.navigationTitle}</span>
            <div className="footer-quick-links">
              {copy.quickLinks.map((item) => (
                <a
                  key={item.id}
                  href={item.path}
                  onClick={(e) => handleNavClick(e, item.id)}
                  className="footer-quick-link"
                >
                  {item.label.replace('\n', ' ')}
                </a>
              ))}
            </div>

            {user && (
              <div className="footer-session-box">
                <span className="footer-section-heading">{loginCopy.signedInEyebrow}</span>
                <div className="footer-session-row">
                  <a
                    href="/login"
                    onClick={(e) => handleNavClick(e, 'login')}
                    className="footer-user-pill"
                  >
                    <User className="footer-user-icon" />
                    <span>{user.username}</span>
                    <span className="footer-role-badge">
                      {user.role === 'admin' ? loginCopy.adminBadge : loginCopy.customerBadge}
                    </span>
                  </a>
                </div>
              </div>
            )}
          </div>

          <div className="footer-desk-col">
            <span className="footer-section-heading">{copy.footDesk}</span>
            <div className="footer-desk-items">
              <div className="footer-desk-group">
                <span className="footer-desk-label">{copy.footPhone}</span>
                <div className="footer-desk-values">
                  <a href="tel:+917676582149" className="footer-desk-link">
                    +91 76765 82149
                  </a>
                  <a href="tel:+918050199677" className="footer-desk-link">
                    +91 80501 99677
                  </a>
                </div>
              </div>

              <div className="footer-desk-group">
                <span className="footer-desk-label">{copy.footEmail}</span>
                <div className="footer-desk-values">
                  <a href="mailto:business@bridgyx.in" className="footer-desk-link">
                    business@bridgyx.in
                  </a>
                  <a href="mailto:vikram@bridgyx.in" className="footer-desk-link">
                    vikram@bridgyx.in
                  </a>
                </div>
              </div>

              <div className="footer-desk-group">
                <span className="footer-desk-label">{copy.footAddress}</span>
                <p className="footer-desk-address">
                  0407, Godrej Ananda, KIADB, Gummanahalli, Bagaluru, Bengaluru, Karnataka 562149
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <div>{copy.footCopyright.replace('2026', String(currentYear))}</div>
          <div className="footer-legal-links">
            <a
              href="/privacy-policy"
              className="footer-legal-link"
              onClick={(e) => handleNavClick(e, 'privacy-policy')}
            >
              {copy.privacyPolicy}
            </a>
            <a
              href="/terms-of-engagement"
              className="footer-legal-link"
              onClick={(e) => handleNavClick(e, 'terms-of-engagement')}
            >
              {copy.termsOfEngagement}
            </a>
            <a
              href="/contact"
              className="footer-legal-link"
              onClick={(e) => {
                e.preventDefault();
                onTabClick('contact');
              }}
            >
              {copy.contact}
            </a>
          </div>
          <div className="footer-hq-badge">
            <span>{copy.hqBadge}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
