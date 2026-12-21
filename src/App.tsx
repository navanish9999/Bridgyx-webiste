/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Phone, MapPin, X, ShieldCheck, CheckCircle2 } from 'lucide-react';
import Header from './components/Header';
import HomeHub from './components/HomeHub';
import RepresentationMatters from './components/RepresentationMatters';
import GrowthPrograms from './components/GrowthPrograms';
import MiceEcosystem from './components/MiceEcosystem';
import FAQSection from './components/FAQSection';
import Footer from './components/Footer';
import PrivacyPolicy from './components/PrivacyPolicy';
import TermsOfEngagement from './components/TermsOfEngagement';
import IndustriesHub from './components/IndustriesHub';
import IndustryLandingPage from './components/IndustryLandingPage';
import NotFound from './components/NotFound';
import { useLanguage } from './LanguageContext';
import { STATIC_ROUTE_SEO, type RouteSeoMeta } from './data/seoConfig';
import { getIndustryBySlug } from './data/industriesData';
import { faqItems } from './data/blueprintData';
import { applyRouteSeo, type FaqSchemaItem } from './lib/seo';
import { initAnalyticsAndVerification, trackConversionEvent, trackPageView } from './lib/analytics';

const STATIC_ROUTES = [
  'why-representation',
  'programs',
  'industries',
  'mice',
  'faq',
  'privacy-policy',
  'terms-of-engagement',
];

function resolveRouteFromPathname(pathname: string): { route: string; openDesk: boolean } {
  const cleaned = pathname.replace(/^\/+|\/+$/g, '').toLowerCase();
  if (!cleaned) {
    return { route: 'overview', openDesk: false };
  }
  if (cleaned === 'contact') {
    return { route: 'overview', openDesk: true };
  }
  if (STATIC_ROUTES.includes(cleaned)) {
    return { route: cleaned, openDesk: false };
  }
  if (cleaned.startsWith('industries/')) {
    const slug = cleaned.replace('industries/', '');
    if (getIndustryBySlug(slug)) {
      return { route: cleaned, openDesk: false };
    }
  }
  return { route: 'not-found', openDesk: false };
}

export default function App() {
  const [activeTab, setActiveTab] = useState<string>(() =>
    typeof window !== 'undefined' ? resolveRouteFromPathname(window.location.pathname).route : 'overview'
  );
  const [directDeskOpen, setDirectDeskOpen] = useState<boolean>(() =>
    typeof window !== 'undefined' ? resolveRouteFromPathname(window.location.pathname).openDesk : false
  );
  const { t, language } = useLanguage();

  // Initialize optional GA4 & GSC verification once on mount
  useEffect(() => {
    initAnalyticsAndVerification();
  }, []);

  // Dynamic Routing Logic & Initial URL Pathname Sync
  useEffect(() => {
    const handleLocationChange = () => {
      const resolved = resolveRouteFromPathname(window.location.pathname);
      setActiveTab(resolved.route);
      setDirectDeskOpen(resolved.openDesk);
    };

    handleLocationChange();
    window.addEventListener('popstate', handleLocationChange);
    return () => window.removeEventListener('popstate', handleLocationChange);
  }, []);

  // Dynamic SEO metadata, canonical, OG/Twitter, JSON-LD, and GA4 SPA page_view tracking
  useEffect(() => {
    let meta: RouteSeoMeta;
    let routeFaqs: FaqSchemaItem[] | undefined;

    if (directDeskOpen) {
      meta = STATIC_ROUTE_SEO.contact;
    } else if (activeTab.startsWith('industries/')) {
      const slug = activeTab.replace('industries/', '');
      const industry = getIndustryBySlug(slug);
      if (industry) {
        meta = {
          title: industry.seoTitle,
          description: industry.metaDescription,
          keywords: industry.keywords,
          path: industry.path,
          breadcrumbs: [
            { name: 'Home', path: '/' },
            { name: 'Industries', path: '/industries' },
            { name: industry.shortTitle, path: industry.path },
          ],
          serviceName: `${industry.shortTitle} India Market Entry`,
          serviceDescription: industry.subtitle,
          serviceType: 'India Market Entry Consulting',
        };
        routeFaqs = industry.faqs;
      } else {
        meta = STATIC_ROUTE_SEO['not-found'];
      }
    } else {
      meta = STATIC_ROUTE_SEO[activeTab] || STATIC_ROUTE_SEO['not-found'];
      if (activeTab === 'faq') {
        routeFaqs = faqItems.map((item) => ({
          question: item.question,
          answer: item.answer,
        }));
      }
    }

    applyRouteSeo(meta, routeFaqs);
    trackPageView(meta.path, meta.title);
  }, [activeTab, directDeskOpen]);

  // Safe navigation helpers
  const handleContactOpen = useCallback(() => {
    setDirectDeskOpen(true);
    trackConversionEvent('open_contact_desk', { source_route: activeTab });
    if (window.location.pathname !== '/contact') {
      window.history.pushState(null, '', '/contact');
    }
  }, [activeTab]);

  const handleTabChange = useCallback(
    (tabId: string) => {
      if (tabId === 'contact') {
        handleContactOpen();
        return;
      }
      const normalized = tabId.replace(/^\/+|\/+$/g, '') || 'overview';
      setActiveTab(normalized);
      setDirectDeskOpen(false);
      const newPath = normalized === 'overview' ? '/' : `/${normalized}`;
      if (window.location.pathname !== newPath) {
        window.history.pushState(null, '', newPath);
      }
    },
    [handleContactOpen]
  );

  const handleContactClose = useCallback(() => {
    setDirectDeskOpen(false);
    const prevPath =
      activeTab === 'overview'
        ? '/'
        : activeTab === 'not-found'
        ? window.location.pathname
        : `/${activeTab}`;
    if (window.location.pathname === '/contact') {
      window.history.pushState(null, '', activeTab === 'overview' ? '/' : `/${activeTab}`);
    } else if (prevPath && window.location.pathname !== prevPath) {
      window.history.pushState(null, '', prevPath);
    }
  }, [activeTab]);

  // Esc keyboard handler for modal close
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && directDeskOpen) {
        handleContactClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [directDeskOpen, handleContactClose]);

  const renderActiveView = () => {
    if (activeTab.startsWith('industries/')) {
      const slug = activeTab.replace('industries/', '');
      const industry = getIndustryBySlug(slug);
      if (industry) {
        return (
          <IndustryLandingPage
            industry={industry}
            onNavigate={handleTabChange}
            onContactClick={handleContactOpen}
          />
        );
      }
      return <NotFound onNavigate={handleTabChange} onContactClick={handleContactOpen} />;
    }

    switch (activeTab) {
      case 'overview':
        return (
          <HomeHub
            onLearnMore={handleTabChange}
            onContactClick={handleContactOpen}
          />
        );
      case 'why-representation':
        return (
          <RepresentationMatters
            onContactClick={handleContactOpen}
            onNavigate={handleTabChange}
          />
        );
      case 'programs':
        return <GrowthPrograms onContactClick={handleContactOpen} />;
      case 'industries':
        return (
          <IndustriesHub
            onNavigate={handleTabChange}
            onContactClick={handleContactOpen}
          />
        );
      case 'mice':
        return <MiceEcosystem onContactClick={handleContactOpen} />;
      case 'faq':
        return <FAQSection onContactClick={handleContactOpen} />;
      case 'privacy-policy':
        return <PrivacyPolicy />;
      case 'terms-of-engagement':
        return <TermsOfEngagement />;
      case 'not-found':
      default:
        return <NotFound onNavigate={handleTabChange} onContactClick={handleContactOpen} />;
    }
  };

  const navActiveTab = activeTab.startsWith('industries/') ? 'industries' : activeTab;

  return (
    <div className="bg-white min-h-screen text-slate-700 font-sans flex flex-col justify-between selection:bg-gold-100 selection:text-gold-900">
      <div>
        {/* Navigation Header */}
        <Header
          activeTab={navActiveTab}
          setActiveTab={handleTabChange}
          onContactClick={handleContactOpen}
        />

        {/* Dynamic Interactive Tab View Container */}
        <main className="relative overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35, ease: [0.25, 1, 0.5, 1] }}
            >
              {renderActiveView()}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      {/* Footer Section */}
      <Footer onTabClick={handleTabChange} />

      {/* Direct Representation Desk Info Overlay (Purely Info, NO INPUT FORMS!) */}
      <AnimatePresence>
        {directDeskOpen && (
          <div
            className="fixed inset-0 bg-navy-950/60 backdrop-blur-md z-[100] flex items-center justify-center p-4"
            onClick={handleContactClose}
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
              className="bg-white w-full max-w-lg rounded-3xl shadow-2xl overflow-hidden border border-slate-100 text-left relative"
            >
              <div className="px-8 pt-8 pb-6 bg-navy-900 text-white relative">
                <div className="absolute top-0 right-0 w-32 h-32 bg-gold-500/10 rounded-full blur-2xl"></div>

                <button
                  onClick={handleContactClose}
                  className="absolute top-6 right-6 p-2 rounded-full bg-white/5 hover:bg-white/10 text-white/70 hover:text-white transition-colors cursor-pointer"
                  aria-label="Close contact panel"
                >
                  <X className="w-4 h-4" />
                </button>

                <div className="flex items-center gap-x-2 text-gold-500 mb-1.5">
                  <ShieldCheck className="w-4.5 h-4.5" />
                  <span className="text-[10px] font-bold tracking-[2.5px] uppercase">{t('footDesk')}</span>
                </div>
                <h2 id="contact-desk-heading" className="font-serif text-3xl font-bold tracking-tight">
                  {t('contactTitle')}
                </h2>
                <p className="text-slate-400 text-xs font-light mt-2 leading-relaxed">
                  {t('contactDesc')}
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
                    <span className="text-[10px] font-bold text-slate-400 tracking-wider uppercase block">{t('contactEmailLabel')}</span>
                    <span className="font-mono text-sm font-bold text-navy-900 block mt-0.5">business@bridgyx.in</span>
                    <span className="text-[10.5px] text-slate-500 mt-1 block font-light">
                      {t('contactEmailSub')}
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
                    <span className="text-[10px] font-bold text-slate-400 tracking-wider uppercase block">{t('contactPhoneLabel')}</span>
                    <span className="font-mono text-sm font-bold text-navy-900 block mt-0.5">+91 76765 82149</span>
                    <span className="text-[10.5px] text-slate-500 mt-1 block font-light">
                      {t('contactPhoneSub')}
                    </span>
                  </div>
                </a>

                <div className="flex items-start gap-x-4 p-4 rounded-2xl bg-slate-50 border border-slate-100">
                  <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center border border-slate-200/60 shadow-xs text-gold-500">
                    <MapPin className="w-4.5 h-4.5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 tracking-wider uppercase block">{t('contactHeadquartersLabel')}</span>
                    <p className="text-[11px] text-slate-700 mt-0.5 font-light leading-relaxed">
                      0407, Godrej Ananda, KIADB, Gummanahalli, Bagaluru, Bengaluru, Karnataka 562149
                    </p>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center gap-x-2 text-[10.5px] text-slate-500 justify-center">
                  <CheckCircle2 className="w-4 h-4 text-gold-500" />
                  <span className="font-serif italic text-gold-800">
                    {language === 'ko' ? '"영업일 기준 1일 이내에 답변드립니다."' :
                     language === 'ja' ? '"営業日1日以内に返信いたします。"' :
                     language === 'zh' ? '"我们会在一个工作日内回复。"' :
                     language === 'ar' ? '"نرد خلال يوم عمل واحد."' :
                     language === 'es' ? '"Respondemos dentro de un día hábil."' :
                     language === 'fr' ? '"Nous répondons sous un jour ouvrable."' :
                     language === 'de' ? '"Wir antworten innerhalb eines Werktages."' :
                     language === 'ru' ? '"Мы отвечаем в течение одного рабочего дня."' :
                     '"We respond within one business day."'}
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
