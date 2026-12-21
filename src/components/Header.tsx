import React from 'react';
import { Menu, X, MessageSquare } from 'lucide-react';
import Logo from './Logo';
import { useLanguage } from '../LanguageContext';
import LanguageSwitcher from './LanguageSwitcher';

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onContactClick: () => void;
}

export default function Header({ activeTab, setActiveTab, onContactClick }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const { t, language } = useLanguage();

  const navItems = [
    { id: 'overview', path: '/', translationKey: 'navHome' },
    { id: 'why-representation', path: '/why-representation', translationKey: 'navRep' },
    { id: 'programs', path: '/programs', translationKey: 'navProg' },
    { id: 'industries', path: '/industries', translationKey: 'navIndustries' },
    { id: 'mice', path: '/mice', translationKey: 'navMice' },
    { id: 'faq', path: '/faq', translationKey: 'navFaq' },
  ];

  const handleTabClick = (tabId: string) => {
    setActiveTab(tabId);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <nav
      aria-label="Primary Navigation"
      className={`bg-white border-b border-slate-100 sticky top-0 z-50 ${language === 'fr' ? 'nav-lang-long' : ''} ${language === 'es' ? 'nav-es' : ''}`}
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className={`flex items-center justify-between transition-all duration-300 ${language === 'es' ? 'h-24' : 'h-20'}`}>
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
          <div className="hidden lg:flex items-center gap-x-5 xl:gap-x-7 text-sm font-medium">
            {navItems.map((item) => {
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
                  className={`nav-link relative py-2 text-xs uppercase tracking-widest font-semibold transition-colors hover:text-gold-500 cursor-pointer whitespace-nowrap ${
                    isActive ? 'text-gold-500' : 'text-slate-500'
                  }`}
                  style={language === 'es' ? { whiteSpace: 'pre-line', textAlign: 'center', lineHeight: '1.2' } : {}}
                >
                  {t(item.translationKey)}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-gold-500 rounded-full" />
                  )}
                </a>
              );
            })}
          </div>

          {/* Contact Us & Language Switcher Block */}
          <div className="hidden sm:flex items-center gap-x-4">
            <LanguageSwitcher />
            <button
              onClick={onContactClick}
              className="px-5 py-2.5 bg-navy-900 hover:bg-black text-white text-xs tracking-widest uppercase font-semibold rounded-xl border border-gold-500/20 hover:border-gold-500 transition-all shadow-sm flex items-center gap-x-2 cursor-pointer"
            >
              <MessageSquare className="w-3.5 h-3.5 text-gold-500" />
              <span>{t('btnContact')}</span>
            </button>
          </div>

          {/* Mobile Actions block */}
          <div className="flex items-center gap-x-3 sm:hidden">
            <LanguageSwitcher />
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-navy-900 hover:text-gold-500 transition-colors"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-slate-100 absolute top-20 left-0 right-0 py-6 px-6 shadow-xl flex flex-col gap-y-4 z-40 animate-fade-in">
          <div className="flex flex-col gap-y-3">
            {navItems.map((item) => {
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
                  className={`text-left text-xs uppercase tracking-wider font-semibold py-2.5 px-4 rounded-xl transition-colors ${
                    isActive
                      ? 'bg-gold-50 text-gold-600 font-bold'
                      : 'text-slate-600 hover:bg-slate-50'
                  }`}
                  style={language === 'es' ? { whiteSpace: 'pre-line', lineHeight: '1.2' } : {}}
                >
                  {t(item.translationKey)}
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
              <span>{t('btnContact')}</span>
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
