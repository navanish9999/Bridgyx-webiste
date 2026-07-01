/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Phone, MapPin, X, MessageSquare, ShieldCheck, CheckCircle2 } from 'lucide-react';
import Header from './components/Header';
import HomeHub from './components/HomeHub';
import RepresentationMatters from './components/RepresentationMatters';
import GrowthPrograms from './components/GrowthPrograms';
import MiceEcosystem from './components/MiceEcosystem';
import FAQSection from './components/FAQSection';
import Footer from './components/Footer';
import { useLanguage } from './LanguageContext';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('overview');
  const [directDeskOpen, setDirectDeskOpen] = useState<boolean>(false);
  const { t, language } = useLanguage();

  // Esc keyboard handler for modal close
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setDirectDeskOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const renderActiveView = () => {
    switch (activeTab) {
      case 'overview':
        return (
          <HomeHub 
            onLearnMore={(tabId) => setActiveTab(tabId)} 
            onContactClick={() => setDirectDeskOpen(true)} 
          />
        );
      case 'why-representation':
        return <RepresentationMatters onContactClick={() => setDirectDeskOpen(true)} />;
      case 'programs':
        return <GrowthPrograms onContactClick={() => setDirectDeskOpen(true)} />;
      case 'mice':
        return <MiceEcosystem onContactClick={() => setDirectDeskOpen(true)} />;
      case 'faq':
        return <FAQSection onContactClick={() => setDirectDeskOpen(true)} />;
      default:
        return (
          <HomeHub 
            onLearnMore={(tabId) => setActiveTab(tabId)} 
            onContactClick={() => setDirectDeskOpen(true)} 
          />
        );
    }
  };

  return (
    <div className="bg-white min-h-screen text-slate-700 font-sans flex flex-col justify-between selection:bg-gold-100 selection:text-gold-900">
      
      <div>
        {/* Navigation Header */}
        <Header 
          activeTab={activeTab} 
          setActiveTab={setActiveTab} 
          onContactClick={() => setDirectDeskOpen(true)} 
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
      <Footer onTabClick={(tabId) => setActiveTab(tabId)} />

      {/* Direct Representation Desk Info Overlay (Purely Info, NO INPUT FORMS!) */}
      <AnimatePresence>
        {directDeskOpen && (
          <div 
            className="fixed inset-0 bg-navy-950/60 backdrop-blur-md z-[100] flex items-center justify-center p-4"
            onClick={() => setDirectDeskOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              transition={{ duration: 0.28, ease: [0.34, 1.56, 0.64, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white w-full max-w-lg rounded-3xl shadow-2xl overflow-hidden border border-slate-100 text-left relative"
            >
              {/* Header block with Page 12 response commitment quote */}
              <div className="px-8 pt-8 pb-6 bg-navy-900 text-white relative">
                {/* Background flare */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-gold-500/10 rounded-full blur-2xl"></div>
                
                <button 
                  onClick={() => setDirectDeskOpen(false)}
                  className="absolute top-6 right-6 p-2 rounded-full bg-white/5 hover:bg-white/10 text-white/70 hover:text-white transition-colors cursor-pointer"
                  title="Close panel"
                >
                  <X className="w-4 h-4" />
                </button>

                <div className="flex items-center gap-x-2 text-gold-500 mb-1.5">
                  <ShieldCheck className="w-4.5 h-4.5" />
                  <span className="text-[10px] font-bold tracking-[2.5px] uppercase">{t('footDesk')}</span>
                </div>
                <h3 className="font-serif text-3xl font-bold tracking-tight">{t('contactTitle')}</h3>
                <p className="text-slate-400 text-xs font-light mt-2 leading-relaxed">
                  {t('contactDesc')}
                </p>
              </div>

              {/* Direct channels */}
              <div className="p-8 space-y-6">
                
                <a 
                  href="mailto:business@bridgyx.in" 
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
                      0407, Godrej Ananda, KIADB, Gummanahalli, Bagaluru, Karnataka 562149
                    </p>
                  </div>
                </div>

                {/* Footnote matching Page 12 response commitment */}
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
