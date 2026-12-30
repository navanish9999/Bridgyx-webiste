/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Header from './components/Header/Header';
import HomeHub from './components/HomeHub/HomeHub';
import RepresentationMatters from './components/RepresentationMatters/RepresentationMatters';
import GrowthPrograms from './components/GrowthPrograms/GrowthPrograms';
import MiceEcosystem from './components/MiceEcosystem/MiceEcosystem';
import FAQSection from './components/FAQSection/FAQSection';
import Footer from './components/Footer/Footer';
import PrivacyPolicy from './components/PrivacyPolicy/PrivacyPolicy';
import TermsOfEngagement from './components/TermsOfEngagement/TermsOfEngagement';
import IndustriesHub from './components/IndustriesHub/IndustriesHub';
import IndustryLandingPage from './components/IndustryLandingPage/IndustryLandingPage';
import NotFound from './components/NotFound/NotFound';
import ContactDeskModal from './components/ContactDeskModal/ContactDeskModal';
import LoginPage from './components/LoginPage/LoginPage';
import './App.css';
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
  'login',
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
  const { language } = useLanguage();

  useEffect(() => {
    initAnalyticsAndVerification();
  }, []);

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
        return <MiceEcosystem />;
      case 'faq':
        return <FAQSection onContactClick={handleContactOpen} />;
      case 'login':
        return <LoginPage onNavigate={handleTabChange} onContactClick={handleContactOpen} />;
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
    <div className="app-shell">
      <div>
        <Header
          activeTab={navActiveTab}
          setActiveTab={handleTabChange}
          onContactClick={handleContactOpen}
        />

        <main className="app-main">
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

      <Footer onTabClick={handleTabChange} />

      <ContactDeskModal
        isOpen={directDeskOpen}
        language={language}
        onClose={handleContactClose}
      />
    </div>
  );
}
