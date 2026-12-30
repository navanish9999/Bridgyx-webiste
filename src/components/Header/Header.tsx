import React, { useState } from 'react';
import { Menu, X, MessageSquare } from 'lucide-react';
import Logo from '../Logo/Logo';
import { useLanguage } from '../../LanguageContext';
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
          {/* Logo Brand Representation */}
          <a
            href="/"
            id="header-logo-container"
            className="flex items-center cursor-pointer group"
            onClick={(e) => {
              e.preventDefault();
              handleTabClick('overview');
            }}
            aria-label="BRIDGYX Home"
          >
            <Logo variant="dark" size="md" />
          </a>

          {/* Desktop Navigation */}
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
                  className={`nav-link relative py-2 uppercase font-semibold transition-colors hover:text-gold-500 cursor-pointer ${
                    isActive ? 'text-gold-500' : 'text-slate-500'
                  }`}
                >
                  {copy.nav[item.key]}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-gold-500 rounded-full" />
                  )}
                </a>
              );
            })}
          </div>

          {/* Contact Us & Language Switcher Block */}
          <div className="nav-desktop-actions">
            <LanguageSwitcher />
            <button
              onClick={onContactClick}
              className="px-5 py-2.5 bg-navy-900 hover:bg-black text-white text-xs tracking-widest uppercase font-semibold rounded-xl border border-gold-500/20 hover:border-gold-500 transition-all shadow-sm flex items-center gap-x-2 cursor-pointer"
            >
              <MessageSquare className="w-3.5 h-3.5 text-gold-500" />
              <span>{copy.btnContact}</span>
            </button>
          </div>

          {/* Mobile Actions block */}
          <div className="nav-mobile-actions">
            <LanguageSwitcher />
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="nav-mobile-toggle"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="nav-mobile-drawer animate-fade-in">
          <div className="flex flex-col gap-y-3">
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
                  className={`nav-mobile-link font-semibold ${
                    isActive
                      ? 'bg-gold-50 text-gold-600 font-bold'
                      : 'text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  {copy.nav[item.key]}
                </a>
              );
            })}
          </div>
          <div className="pt-4 border-t border-slate-100 flex flex-col gap-y-2">
            <div className="flex justify-center py-2">
              <LanguageSwitcher />
            </div>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onContactClick();
              }}
              className="w-full text-center py-3.5 bg-navy-900 hover:bg-black text-white text-xs tracking-widest uppercase font-semibold rounded-xl border border-gold-500/20 flex items-center justify-center gap-x-2"
            >
              <MessageSquare className="w-4 h-4 text-gold-500" />
              <span>{copy.btnContact}</span>
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
