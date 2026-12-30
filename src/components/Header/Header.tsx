import React, { useState } from 'react';
import { Menu, X, MessageSquare, LogIn, LogOut } from 'lucide-react';
import Logo from '../Logo/Logo';
import { useLanguage } from '../../LanguageContext';
import { useAuth } from '../../AuthContext';
import LanguageSwitcher from '../LanguageSwitcher/LanguageSwitcher';
import { HEADER_NAV_ITEMS, getHeaderTranslations } from '../utils/headerTranslations';
import './Header.css';

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onContactClick: () => void;
}

export default function Header({ activeTab, setActiveTab, onContactClick }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { language } = useLanguage();
  const { user, logout } = useAuth();
  const copy = getHeaderTranslations(language);

  const handleTabClick = (tabId: string) => {
    setActiveTab(tabId);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navLangClasses = [
    language === 'fr' ? 'nav-lang-long' : '',
    language === 'es' ? 'nav-es' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <nav aria-label="Primary Navigation" className={`site-nav ${navLangClasses}`}>
      <div className="site-nav-container">
        <div className="site-nav-inner">
          <a
            href="/"
            id="header-logo-container"
            className="nav-logo-link"
            onClick={(e) => {
              e.preventDefault();
              handleTabClick('overview');
            }}
            aria-label="BRIDGYX Home"
          >
            <Logo variant="dark" size="md" />
          </a>

          <div className="nav-desktop-links">
            {HEADER_NAV_ITEMS.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <a
                  key={item.id}
                  href={item.path}
                  onClick={(e) => {
                    e.preventDefault();
                    handleTabClick(item.id);
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  className={`nav-link ${isActive ? 'nav-link-active' : ''}`}
                >
                  {copy.nav[item.key]}
                  {isActive && <span className="nav-link-underline" />}
                </a>
              );
            })}
          </div>

          <div className="nav-desktop-actions">
            <LanguageSwitcher />

            {user ? (
              <button
                type="button"
                onClick={logout}
                className="nav-login-btn"
              >
                <LogOut className="nav-action-icon" />
                <span>{copy.btnSignOut}</span>
              </button>
            ) : (
              <a
                href="/login"
                onClick={(e) => {
                  e.preventDefault();
                  handleTabClick('login');
                }}
                aria-current={activeTab === 'login' ? 'page' : undefined}
                className={`nav-login-btn ${
                  activeTab === 'login' ? 'nav-login-btn-active' : ''
                }`}
              >
                <LogIn className="nav-action-icon" />
                <span>{copy.btnLogin}</span>
              </a>
            )}

            <button onClick={onContactClick} className="nav-contact-btn">
              <MessageSquare className="nav-action-icon" />
              <span>{copy.btnContact}</span>
            </button>
          </div>

          <div className="nav-mobile-actions">
            <LanguageSwitcher />
          </div>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="nav-mobile-toggle"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? (
              <X className="nav-mobile-icon" />
            ) : (
              <Menu className="nav-mobile-icon" />
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="nav-mobile-drawer">
          <div className="nav-mobile-list">
            {HEADER_NAV_ITEMS.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <a
                  key={item.id}
                  href={item.path}
                  onClick={(e) => {
                    e.preventDefault();
                    handleTabClick(item.id);
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  className={`nav-mobile-link ${isActive ? 'nav-mobile-link-active' : ''}`}
                >
                  {copy.nav[item.key]}
                </a>
              );
            })}
          </div>
          <div className="nav-mobile-footer">
            <div className="nav-mobile-lang-row">
              <LanguageSwitcher />
            </div>

            {user ? (
              <button
                type="button"
                onClick={() => {
                  logout();
                  setMobileMenuOpen(false);
                }}
                className="nav-mobile-login-btn"
              >
                <LogOut className="nav-mobile-gold-icon" />
                <span>{copy.btnSignOut}</span>
              </button>
            ) : (
              <a
                href="/login"
                onClick={(e) => {
                  e.preventDefault();
                  handleTabClick('login');
                }}
                className="nav-mobile-login-btn"
              >
                <LogIn className="nav-mobile-gold-icon" />
                <span>{copy.btnLogin}</span>
              </a>
            )}

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onContactClick();
              }}
              className="nav-mobile-contact-btn"
            >
              <MessageSquare className="nav-mobile-gold-icon" />
              <span>{copy.btnContact}</span>
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
