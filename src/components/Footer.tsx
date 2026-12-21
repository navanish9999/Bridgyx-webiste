import React from 'react';
import { Linkedin, Instagram, CheckCircle, MessageCircle } from 'lucide-react';
import Logo from './Logo';
import { useLanguage } from '../LanguageContext';

interface FooterProps {
  onTabClick: (tabId: string) => void;
}

export default function Footer({ onTabClick }: FooterProps) {
  const currentYear = new Date().getFullYear();
  const { t, language } = useLanguage();

  // Localized navigation items
  const quickLinks = [
    { id: 'overview', path: '/', label: t('navHome') },
    { id: 'why-representation', path: '/why-representation', label: t('pillarsTitle') },
    { id: 'programs', path: '/programs', label: t('progTitle') },
    { id: 'industries', path: '/industries', label: t('navIndustries') },
    { id: 'mice', path: '/mice', label: t('miceTitle') },
    { id: 'faq', path: '/faq', label: t('faqTitle') }
  ];

  return (
    <footer className="bg-navy-950 text-white border-t border-slate-800 pt-16 pb-12 text-left relative overflow-hidden" dir={language === 'ar' ? 'rtl' : 'ltr'}>
      {/* Background decoration */}
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-gold-500/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-y-12 lg:gap-x-12 pb-16 border-b border-slate-800">
          
          {/* Brand & Socials Section */}
          <div className="lg:col-span-5 space-y-6">
            <Logo variant="light" size="md" />

            <p className="text-xs text-slate-400 font-light leading-relaxed max-w-sm">
              {t('footDesc')}
            </p>

            {/* Commitment Quote from Page 12 of the blueprint */}
            <div className="p-4 bg-navy-900 rounded-xl border border-gold-500/10 max-w-sm">
              <div className="flex items-center gap-x-2 text-gold-500 mb-1">
                <CheckCircle className="w-3.5 h-3.5" />
                <span className="text-[10px] font-bold tracking-wider uppercase">
                  {language === 'ko' ? '대답 약속' :
                   language === 'ja' ? '返信のコミットメント' :
                   language === 'zh' ? '我们的回复承诺' :
                   language === 'ar' ? 'التزامنا بالرد' :
                   language === 'es' ? 'Nuestro Compromiso de Respuesta' :
                   language === 'fr' ? 'Notre Engagement de Réponse' :
                   language === 'de' ? 'Unsere Antwortzusage' :
                   language === 'ru' ? 'Наше обязательство по ответу' :
                   'Our Response Commitment'}
                </span>
              </div>
              <p className="font-serif italic text-xs text-slate-300 leading-normal">
                {language === 'ko' ? '"영업일 기준 1일 이내에 답변드립니다."' :
                 language === 'ja' ? '"営業日1日以内に返信いたします。"' :
                 language === 'zh' ? '"我们会在一个工作日内回复。"' :
                 language === 'ar' ? '"نرد خلال يوم عمل واحد."' :
                 language === 'es' ? '"Respondemos dentro de un día hábil."' :
                 language === 'fr' ? '"Nous répondons sous un jour ouvrable."' :
                 language === 'de' ? '"Wir antworten innerhalb eines Werktages."' :
                 language === 'ru' ? '"Мы отвечаем в течение одного рабочего дня."' :
                 '"We respond within one business day."'}
              </p>
            </div>

            {/* LinkedIn & Instagram Icons - explicitly requested to open in new tab */}
            <div className="space-y-2.5">
              <span className="text-[9px] font-bold uppercase tracking-widest text-slate-500 block">
                {t('footChannel')}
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
              {language === 'ko' ? '대시보드 내비게이션' :
               language === 'ja' ? 'ナビゲーション' :
               language === 'zh' ? '导航菜单' :
               language === 'ar' ? 'التنقل في الموقع' :
               language === 'es' ? 'Navegación del Panel' :
               language === 'fr' ? 'Navigation' :
               language === 'de' ? 'Navigation' :
               language === 'ru' ? 'Навигация' :
               'Dashboard Navigation'}
            </span>
            <div className="flex flex-col gap-y-2.5 text-xs">
              {quickLinks.map((item) => (
                <a
                  key={item.id}
                  href={item.path}
                  onClick={(e) => {
                    e.preventDefault();
                    onTabClick(item.id);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="text-left text-slate-400 hover:text-gold-500 transition-colors cursor-pointer"
                  style={{ whiteSpace: 'pre-line' }}
                >
                  {item.label.replace('\n', ' ')}
                </a>
              ))}
            </div>
          </div>

          {/* Direct Contact Desk Section (Strictly NO FORMS) */}
          <div className="lg:col-span-4 space-y-6">
            <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500 block">
              {t('footDesk')}
            </span>
            <div className="space-y-5 text-xs font-light">
              {/* PHONE SECTION */}
              <div className="space-y-1">
                <span className="font-cormorant font-bold text-[11px] tracking-[0.25em] text-[#C9A84C] uppercase block">
                  {t('footPhone')}
                </span>
                <div className="flex flex-col gap-y-1 text-slate-400 font-sans">
                  <a href="tel:+917676582149" className="hover:text-[#C9A84C] transition-colors duration-150">
                    +91 76765 82149
                  </a>
                  <a href="tel:+918050199677" className="hover:text-[#C9A84C] transition-colors duration-150">
                    +91 80501 99677
                  </a>
                </div>
              </div>

              {/* EMAIL SECTION */}
              <div className="space-y-1">
                <span className="font-cormorant font-bold text-[11px] tracking-[0.25em] text-[#C9A84C] uppercase block">
                  {t('footEmail')}
                </span>
                <div className="flex flex-col gap-y-1 text-slate-400 font-sans">
                  <a href="mailto:business@bridgyx.in" className="hover:text-[#C9A84C] transition-colors duration-150">
                    business@bridgyx.in
                  </a>
                  <a href="mailto:vikram@bridgyx.in" className="hover:text-[#C9A84C] transition-colors duration-150">
                    vikram@bridgyx.in
                  </a>
                </div>
              </div>

              {/* ADDRESS SECTION */}
              <div className="space-y-1">
                <span className="font-cormorant font-bold text-[11px] tracking-[0.25em] text-[#C9A84C] uppercase block">
                  {t('footAddress')}
                </span>
                <p className="text-slate-400 font-sans leading-relaxed">
                  0407, Godrej Ananda, KIADB, Gummanahalli, Bagaluru, Bengaluru, Karnataka 562149
                </p>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Line Info */}
        <div className="mt-12 flex flex-col md:flex-row items-center justify-between gap-y-4 text-[11px] text-slate-500 font-light">
          <div>
            {t('footCopyright').replace('2026', String(currentYear))}
          </div>
          <div className="flex gap-x-6">
            <a
              href="/privacy-policy"
              className="hover:text-gold-500 transition-colors cursor-pointer"
              onClick={(e) => {
                e.preventDefault();
                onTabClick('privacy-policy');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            >
              {language === 'ko' ? '개인정보 처리방침' :
               language === 'ja' ? 'プライバシーポリシー' :
               language === 'zh' ? '隐私政策' :
               language === 'ar' ? 'سياسة الخصوصية' :
               language === 'es' ? 'Política de Privacidad' :
               language === 'fr' ? 'Politique de Confidentialité' :
               language === 'de' ? 'Datenschutzerklärung' :
               language === 'ru' ? 'Политика конфиденциальности' :
               'Privacy Policy'}
            </a>
            <a
              href="/terms-of-engagement"
              className="hover:text-gold-500 transition-colors cursor-pointer"
              onClick={(e) => {
                e.preventDefault();
                onTabClick('terms-of-engagement');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            >
              {language === 'ko' ? '이용 약관' :
               language === 'ja' ? '利用規約' :
               language === 'zh' ? '服务条款' :
               language === 'ar' ? 'شروط الخدمة' :
               language === 'es' ? 'Términos de Compromiso' :
               language === 'fr' ? 'Conditions d\'Engagement' :
               language === 'de' ? 'Nutzungsbedingungen' :
               language === 'ru' ? 'Условия обслуживания' :
               'Terms of Engagement'}
            </a>
            <a
              href="/contact"
              className="hover:text-gold-500 transition-colors cursor-pointer"
              onClick={(e) => {
                e.preventDefault();
                onTabClick('contact');
              }}
            >
              {language === 'ko' ? '문의하기' :
               language === 'ja' ? 'お問い合わせ' :
               language === 'zh' ? '联系我们' :
               language === 'ar' ? 'اتصل بنا' :
               language === 'es' ? 'Contacto' :
               language === 'fr' ? 'Contact' :
               language === 'de' ? 'Kontakt' :
               language === 'ru' ? 'Контакты' :
               'Contact'}
            </a>
          </div>
          <div className="flex items-center gap-x-2 text-[10px] font-mono tracking-widest text-gold-500/60">
            <span>
              {language === 'ko' ? '벵갈루루 본사' :
               language === 'ja' ? 'ベンガルール本社' :
               language === 'zh' ? '班加罗尔总部' :
               language === 'ar' ? 'المقر الرئيسي في بنغالور' :
               language === 'es' ? 'SEDE EN BENGALURU' :
               language === 'fr' ? 'SIÈGE À BENGALURU' :
               language === 'de' ? 'HAUPTSITZ IN BENGALURU' :
               language === 'ru' ? 'ШТАБ-КВАРТИРА В БАНГАЛОРЕ' :
               'HEADQUARTERED IN BENGALURU'}
            </span>
          </div>
        </div>

      </div>
    </footer>
  );
}
