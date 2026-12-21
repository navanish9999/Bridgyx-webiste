import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, ShieldCheck, Cpu, Sparkles, Building2, TrendingUp, Handshake, Briefcase, BarChart3, Zap } from 'lucide-react';
import NetworkGlobe from './NetworkGlobe';
import { initiatives } from '../data/blueprintData';
import { PRIMARY_INDUSTRIES } from '../data/industriesData';
import { useLanguage } from '../LanguageContext';

interface HomeHubProps {
  onLearnMore: (tabId: string) => void;
  onContactClick: () => void;
}

const getInitiativeTranslation = (id: string, lang: string) => {
  const translations: Record<string, Record<string, { industry: string, subType: string, description: string, phase: string }>> = {
    healthcare: {
      en: {
        industry: 'Healthcare & Life Sciences',
        subType: 'Medical Devices',
        description: 'A leading South Korean medical device manufacturer establishing a premium distributor network and regulatory compliance pathway across Tier-1 and Tier-2 Indian cities.',
        phase: 'Phase 3 of 4: Distributor Onboarding'
      },
      es: {
        industry: 'Salud y Ciencias de la Vida',
        subType: 'Dispositivos Médicos',
        description: 'Un fabricante líder de dispositivos médicos de Corea del Sur que establece una red de distribuidores premium y una vía de cumplimiento regulatorio en ciudades de nivel 1 y 2 en India.',
        phase: 'Fase 3 de 4: Incorporación de Distribuidores'
      },
      fr: {
        industry: 'Santé & Sciences de la Vie',
        subType: 'Dispositifs Médicaux',
        description: 'Un fabricant de premier plan de dispositifs médicaux sud-coréens établissant un réseau de distributeurs premium et une voie de conformité réglementaire dans les villes indiennes de niveau 1 et 2.',
        phase: 'Phase 3 sur 4 : Intégration des Distributeurs'
      },
      de: {
        industry: 'Gesundheitswesen & Biowissenschaften',
        subType: 'Medizinische Geräte',
        description: 'Ein führender südkoreanischer Medizinproduktehersteller baut ein Premium-Händlernetz und einen regulatorischen Compliance-Pfad in indischen Tier-1- und Tier-2-Städten auf.',
        phase: 'Phase 3 von 4: Onboarding der Händler'
      },
      ko: {
        industry: '의료 및 생명과학',
        subType: '의료 기기',
        description: '인도의 주요 Tier-1 및 Tier-2 도시에서 프리미엄 유통망 및 규제 준수 경로를 구축하고 있는 한국의 선도적인 의료 기기 제조업체.',
        phase: '4단계 중 3단계: 유통업체 온보딩'
      },
      ja: {
        industry: 'ヘルスケア＆ライフサイエンス',
        subType: '医療機器',
        description: 'インドの主要なTier-1およびTier-2都市において、プレミアムディストリビューターネットワークおよび規制コンプライアンスパスを構築している韓国の主要医療機器メーカー。',
        phase: 'フェーズ3（全4フェーズ）：ディストリビューターのオンボーディング'
      },
      ru: {
        industry: 'Здравоохранение и науки о жизни',
        subType: 'Медицинское оборудование',
        description: 'Ведущий южнокорейский производитель медицинского оборудования, создающий дистрибьюторскую сеть премиум-класса и путь соблюдения регуляторных требований в индийских городах уровней 1 и 2.',
        phase: 'Этап 3 из 4: Онбординг дистрибьюторов'
      },
      zh: {
        industry: '医疗与生命科学',
        subType: '医疗设备',
        description: '一家领先 South Korea 医疗设备制造商在印度一级和二级城市建立优质经销商网络和合规监管路径。',
        phase: '第 3 阶段（共 4 阶段）：经销商入驻'
      },
      ar: {
        industry: 'الرعاية الصحية وعلوم الحياة',
        subType: 'الأجهزة الطبية',
        description: 'شركة رائدة في تصنيع الأجهزة الطبية من كوريا الجنوبية تعمل على إنشاء شبكة موزعين متميزة ومسار امتثال تنظيمي عبر المدن الهندية من الفئتين الأولى والثانية.',
        phase: 'المرحلة 3 من 4: تأهيل الموزعين'
      }
    },
    beauty: {
      en: {
        industry: 'Beauty & Personal Care',
        subType: 'Premium K-Beauty',
        description: 'Premium K-Beauty brand entering modern trade, department stores, and direct-to-consumer e-commerce. First 40+ retail doors secured within 5 months on-ground.',
        phase: 'Phase 4: Retail Scaling & Marketing'
      },
      es: {
        industry: 'Belleza y Cuidado Personal',
        subType: 'K-Beauty Premium',
        description: 'Marca premium de K-Beauty que ingresa al comercio moderno, grandes almacenes y comercio electrónico directo al consumidor. Primeras 40+ puertas minoristas aseguradas en 5 meses.',
        phase: 'Fase 4: Escalamiento Minorista y Marketing'
      },
      fr: {
        industry: 'Beauté & Soins Personnels',
        subType: 'K-Beauty Premium',
        description: 'Marque premium de K-Beauty entrant dans le commerce moderne, les grands magasins et le commerce électronique D2C. Plus de 40 points de vente sécurisés en 5 mois sur le terrain.',
        phase: 'Phase 4 : Expansion du Commerce de Détail & Marketing'
      },
      de: {
        industry: 'Schönheit & Körperpflege',
        subType: 'Premium K-Beauty',
        description: 'Premium K-Beauty-Marke erobert den modernen Handel, Kaufhäuser und D2C-E-Commerce. Erste 40+ Einzelhandelsgeschäfte innerhalb von 5 Monaten vor Ort gesichert.',
        phase: 'Phase 4: Skalierung des Einzelhandels & Marketing'
      },
      ko: {
        industry: '뷰티 및 퍼스널 케어',
        subType: '프리미엄 K-뷰티',
        description: '현대 무역, 백화점 및 소비자 직접 판매(D2C) 전자상거래에 진출하는 프리미엄 K-뷰티 브랜드. 현장 진출 5개월 만에 최초 40개 이상의 소매 매장 확보.',
        phase: '4단계: 소매 확장 및 마케팅'
      },
      ja: {
        industry: 'ビューティー＆パーソナルケア',
        subType: 'プレミアムK-Beauty',
        description: 'モダン・トレード、百貨店、D2C Eコマースに参入するプレミアムK-Beautyブランド。現地進出からわずか5ヶ月で最初の40以上の小売り店舗を確保。',
        phase: 'フェーズ4：小売りスケーリング＆マーケティング'
      },
      ru: {
        industry: 'Красота и личная гигиена',
        subType: 'Премиальная K-Beauty',
        description: 'Премиальный бренд K-Beauty, выходящий на рынок современной торговли, универмагов и электронной коммерции D2C. Первые 40+ розничных точек открыты за 5 месяцев работы на месте.',
        phase: 'Этап 4: Розничное масштабирование и маркетинг'
      },
      zh: {
        industry: '美容与个人护理',
        subType: '优质韩国美妆 (K-Beauty)',
        description: '优质韩国美妆品牌进入现代贸易、百货商店和直接面向消费者（D2C）的电子商务。在实地进驻 5 个月内成功锁定首批 40 多家零售门店。',
        phase: '第 4 阶段：零售规模化与市场推广'
      },
      ar: {
        industry: 'الجمال والعناية الشخصية',
        subType: 'كي-بيوتي متميزة',
        description: 'علامة تجارية متميزة لمستحضرات التجميل الكورية تدخل التجارة الحديثة والمتاجر الكبرى والتجارة الإلكترونية الموجهة للمستهلك مباشرة. تأمين أول 40+ منفذ بيع بالتجزئة خلال 5 أشهر على الأرض.',
        phase: 'المرحلة 4: التوسع في التجزئة والتسويق'
      }
    },
    manufacturing: {
      en: {
        industry: 'Advanced Manufacturing',
        subType: 'Precision Auto Components',
        description: 'European precision component supplier developing deep, long-term OEM contracts with Indian automotive, aerospace, and industrial conglomerates.',
        phase: 'Phase 2 of 4: OEM Technical Audits'
      },
      es: {
        industry: 'Manufactura Avanzada',
        subType: 'Componentes de Precisión',
        description: 'Proveedor europeo de componentes de precisión que desarrolla contratos OEM a largo plazo con conglomerados automotrices, aeroespaciales e industriales indios.',
        phase: 'Fase 2 de 4: Auditorías Técnicas de OEM'
      },
      fr: {
        industry: 'Fabrication Avancée',
        subType: 'Composants Auto de Précision',
        description: 'Fournisseur européen de composants de précision développant des contrats OEM à long terme avec des conglomérats indiens de l\'automobile, de l\'aérospatiale et de l\'industrie.',
        phase: 'Phase 2 sur 4 : Audits Techniques des Équipementiers'
      },
      de: {
        industry: 'Fortgeschrittene Fertigung',
        subType: 'Präzisions-Autokomponenten',
        description: 'Europäischer Lieferant von Präzisionskomponenten baut langfristige OEM-Verträge mit indischen Automobil-, Luft- und Raumfahrt- und Industriekonglomeraten auf.',
        phase: 'Phase 2 von 4: Technische OEM-Audits'
      },
      ko: {
        industry: '첨단 제조업',
        subType: '정밀 자동차 부품',
        description: '인도의 자동차, 항공우주 및 산업 대기업들과 장기적인 OEM 계약을 개발 중인 유럽의 정밀 부품 공급업체.',
        phase: '4단계 중 2단계: OEM 기술 감사'
      },
      ja: {
        industry: '先進製造業',
        subType: '精密自動車部品',
        description: 'インドの自動車、宇宙航空、産業コングロマリットと、長期的かつ深いOEM契約を開発している欧州의精密部品サプライヤー。',
        phase: 'フェーズ2（全4フェーズ）：OEM技術監査'
      },
      ru: {
        industry: 'Передовое производство',
        subType: 'Прецизионные автокомпоненты',
        description: 'Европейский поставщик прецизионных компонентов разрабатывает крупные долгосрочные контракты с индийскими автомобильными, аэрокосмическими и промышленными конгломератами.',
        phase: 'Этап 2 из 4: Технические аудиты OEM'
      },
      zh: {
        industry: '先进制造业',
        subType: '精密汽车零部件',
        description: '欧洲精密零部件供应商与印度汽车、航空航天和工业集团建立深度的长期 OEM 合作合同。',
        phase: '第 2 阶段（共 4 阶段）：OEM 技术审计'
      },
      ar: {
        industry: 'التصنيع المتقدم',
        subType: 'مكونات السيارات الدقيقة',
        description: 'مورد أوروبي للمكونات الدقيقة يطور عقود تصنيع أصلي (OEM) طويلة الأجل مع تكتلات السيارات والفضاء والصناعة الهندية.',
        phase: 'المرحلة 2 من 4: عمليات التدقيق الفني للمصنعين'
      }
    },
    technology: {
      en: {
        industry: 'Technology & SaaS',
        subType: 'Enterprise B2B',
        description: 'Enterprise workflow SaaS company from Singapore building its first Indian enterprise customer pipeline through structured executive introductions and pilots.',
        phase: 'Phase 1 of 4: Executive Proof-of-Concepts'
      },
      es: {
        industry: 'Tecnología y SaaS',
        subType: 'B2B Empresarial',
        description: 'Compañía de SaaS de flujo de trabajo empresarial de Singapur construyendo su primera cartera de clientes en India mediante introducciones ejecutivas estructuradas.',
        phase: 'Fase 1 de 4: Pruebas de Concepto Ejecutivas'
      },
      fr: {
        industry: 'Technologie & SaaS',
        subType: 'B2B Entreprise',
        description: 'Entreprise de SaaS de flux de travail de Singapour construisant son premier portefeuille de clients indiens grâce à des présentations exécutives structurées.',
        phase: 'Phase 1 sur 4 : Preuves de Concept Exécutives'
      },
      de: {
        industry: 'Technologie & SaaS',
        subType: 'Enterprise B2B',
        description: 'SaaS-Unternehmen für Unternehmens-Workflows aus Singapur baut seine erste Pipeline indischer Unternehmenskunden durch strukturierte Einführungen auf.',
        phase: 'Phase 1 von 4: Executive Proof-of-Concepts'
      },
      ko: {
        industry: '기술 및 SaaS',
        subType: '엔터프라이즈 B2B',
        description: '구조화된 임원 소개 및 파일럿 프로젝트를 통해 최초의 인도 엔터프라이즈 고객 파이프라인을 구축하고 있는 싱가포르의 엔터프라이즈 워크플로우 SaaS 기업.',
        phase: '4단계 중 1단계: 경영진 개념 증명(PoC)'
      },
      ja: {
        industry: 'テクノロジー＆SaaS',
        subType: 'エンタープライズB2B',
        description: '構造化されたエグゼクティブ紹介やパイロットプロジェクトを通じて、最初のインド企業顧客パイプラインを構築しているシンガポールの企業向けワークフローSaaS企業。',
        phase: 'フェーズ1（全4フェーズ）：エグゼクティブ向け概念実証'
      },
      ru: {
        industry: 'Технологии и SaaS',
        subType: 'Корпоративный B2B',
        description: 'Сингапурская SaaS-компания по управлению корпоративными рабочими процессами выстраивает свой первый пул индийских корпораческих клиентов через структурированные пилотные проекты.',
        phase: 'Этап 1 из 4: Подтверждение концепции (PoC) для руководства'
      },
      zh: {
        industry: '技术与 SaaS',
        subType: '企业级 B2B',
        description: '来自新加坡的企业级工作流 SaaS 公司通过结构化的决策层引入和试点项目，建立其首个印度企业客户群管道。',
        phase: '第 1 阶段（共 4 阶段）：决策层概念验证'
      },
      ar: {
        industry: 'التكنولوجيا والبرمجيات',
        subType: 'B2B للمؤسسات',
        description: 'شركة برمجيات سير العمل للمؤسسات من سنغافورة تبني أول خط أنابيب لعملاء المؤسسات في الهند من خلال مقدمات تنفيذية مهيكلة ومشاريع تجريبية.',
        phase: 'المرحلة 1 من 4: إثبات المفاهيم التنفيذية'
      }
    }
  };

  return translations[id]?.[lang] || translations[id]?.[ 'en' ];
};

export default function HomeHub({ onLearnMore, onContactClick }: HomeHubProps) {
  const { t, language } = useLanguage();

  return (
    <div className="bg-white min-h-screen">
      
      {/* SECTION 1: HERO */}
      <section className="relative pt-12 pb-20 md:pb-28 overflow-hidden bg-gradient-to-b from-slate-50/50 to-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-12 lg:gap-x-12 items-center">
            
            {/* Left Column: Premium Text Content */}
            <div className="lg:col-span-6 flex flex-col text-left">
              <div className="inline-flex items-center gap-x-2 bg-gold-50/80 px-4 py-1.5 rounded-3xl mb-6 border border-gold-200/50 self-start">
                <span className="w-1.5 h-1.5 bg-gold-500 rounded-full animate-pulse"></span>
                <span className="font-mono text-[10px] font-bold tracking-[2px] text-gold-700 uppercase">
                  {t('heroBadge')}
                </span>
              </div>
              
              <h1 className="heading-serif text-5xl md:text-6xl lg:text-7xl leading-[1.08] tracking-tighter text-navy-900 mb-6">
                {t('heroTitle1')}<br />
                <span className="text-gold-500">{t('heroTitle2')}</span>
              </h1>
              
              <p className="text-lg md:text-xl text-slate-600 max-w-xl mb-8 leading-relaxed font-sans font-light">
                {t('heroDesc')}
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={onContactClick}
                  className="px-8 py-4 bg-navy-900 hover:bg-black text-white text-sm font-semibold rounded-2xl flex items-center justify-center gap-x-3 shadow-lg shadow-navy-900/10 hover:shadow-xl hover:shadow-navy-900/25 transition-all border border-gold-500/20 cursor-pointer"
                >
                  <span>{t('btnStartConversation')}</span>
                  <ArrowRight className="w-4 h-4 text-gold-500" />
                </button>
                <a
                  href="/programs"
                  onClick={(e) => {
                    e.preventDefault();
                    onLearnMore('programs');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="px-8 py-4 border border-navy-900/30 hover:bg-slate-50 text-navy-900 text-sm font-semibold rounded-2xl transition-all flex items-center justify-center cursor-pointer"
                >
                  <span>{t('btnExplorePrograms')}</span>
                </a>
              </div>

              {/* Quick Trust Line */}
              <div className="mt-8 pt-8 border-t border-slate-100 flex items-center gap-x-6">
                <div className="flex -space-x-3">
                  <div className="w-8 h-8 rounded-full border-2 border-white bg-slate-200 flex items-center justify-center text-[10px] font-bold text-navy-900 uppercase">KR</div>
                  <div className="w-8 h-8 rounded-full border-2 border-white bg-slate-200 flex items-center justify-center text-[10px] font-bold text-navy-900 uppercase">JP</div>
                  <div className="w-8 h-8 rounded-full border-2 border-white bg-slate-200 flex items-center justify-center text-[10px] font-bold text-navy-900 uppercase">DE</div>
                  <div className="w-8 h-8 rounded-full border-2 border-white bg-slate-200 flex items-center justify-center text-[10px] font-bold text-navy-900 uppercase">US</div>
                </div>
                <p className="text-xs text-slate-500 leading-relaxed font-medium">
                  {t('quickTrustText')}
                </p>
              </div>
            </div>

            {/* Right Column: Interactive 3D/Vector Globe */}
            <div className="lg:col-span-6 w-full flex justify-center">
              <NetworkGlobe />
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 2: WHAT IS BRIDGYX? */}
      <section className="py-20 md:py-24 max-w-7xl mx-auto px-6 border-t border-slate-100">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-12 lg:gap-x-16 items-start">
          
          {/* Left Column: Sticky positioning text */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <div className="uppercase tracking-[2.5px] text-[10px] font-bold text-gold-500 mb-3">{t('whoWeAreLabel')}</div>
            <h2 className="heading-serif text-3xl md:text-4xl text-navy-900 leading-[1.15] mb-6">
              {t('whoWeAreTitle')}
            </h2>
            <p className="text-slate-600 leading-relaxed mb-6 font-light">
              {t('whoWeAreDesc1')}
            </p>
            <p className="text-slate-600 leading-relaxed mb-8 font-light">
              {t('whoWeAreDesc2')}
            </p>
            <div className="p-5 bg-gold-50 rounded-2xl border border-gold-200/40 text-left">
              <p className="font-serif italic text-sm text-gold-800 leading-relaxed">
                "{t('whoWeAreQuote')}"
              </p>
            </div>
          </div>

          {/* Right Column: Modular details cards */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="bg-slate-50 rounded-2xl p-8 border border-slate-100">
              <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center mb-5 border border-slate-100 shadow-sm text-gold-500">
                <Building2 className="w-5 h-5" />
              </div>
              <h3 className="font-sans font-bold text-base text-navy-900 mb-2">{t('cardWhoWeAreTitle')}</h3>
              <p className="text-xs text-slate-500 leading-relaxed font-light">
                {t('cardWhoWeAreDesc')}
              </p>
            </div>

            <div className="bg-slate-50 rounded-2xl p-8 border border-slate-100">
              <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center mb-5 border border-slate-100 shadow-sm text-gold-500">
                <Handshake className="w-5 h-5" />
              </div>
              <h3 className="font-sans font-bold text-base text-navy-900 mb-2">{t('cardWhatWeDoTitle')}</h3>
              <p className="text-xs text-slate-500 leading-relaxed font-light">
                {t('cardWhatWeDoDesc')}
              </p>
            </div>

            <div className="bg-slate-50 rounded-2xl p-8 border border-slate-100">
              <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center mb-5 border border-slate-100 shadow-sm text-gold-500">
                <TrendingUp className="w-5 h-5" />
              </div>
              <h3 className="font-sans font-bold text-base text-navy-900 mb-2">{t('cardWhyExistsTitle')}</h3>
              <p className="text-xs text-slate-500 leading-relaxed font-light">
                {t('cardWhyExistsDesc')}
              </p>
            </div>

            <div className="bg-slate-50 rounded-2xl p-8 border border-slate-100">
              <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center mb-5 border border-slate-100 shadow-sm text-gold-500">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h3 className="font-sans font-bold text-base text-navy-900 mb-2">{t('cardPremiumTitle')}</h3>
              <p className="text-xs text-slate-500 leading-relaxed font-light">
                {t('cardPremiumDesc')}
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* SECTION 3: THE FOUR DIFFERENCE CARDS (REPRESENTATION MATTERS) */}
      <section className="bg-navy-900 text-white py-20 md:py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="uppercase tracking-[2.5px] text-[10px] font-bold text-gold-500">{t('pillarsLabel')}</span>
            <h2 className="heading-serif text-3xl md:text-4xl lg:text-5xl text-white mt-3 leading-tight">
              {t('pillarsTitle')}
            </h2>
            <p className="text-slate-400 text-sm mt-4 font-light">
              {t('pillarsDesc')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            
            {/* Card 1 */}
            <div className="bg-navy-800/50 hover:bg-navy-800 border border-slate-800 hover:border-gold-500/30 p-8 rounded-2xl transition-all duration-300 flex flex-col justify-between group">
              <div>
                <span className="font-mono text-3xl font-extrabold text-gold-500/20 group-hover:text-gold-500/40 transition-colors">01</span>
                <h3 className="text-lg font-sans font-bold mt-4 mb-3 text-white">{t('pillar1Title')}</h3>
                <p className="text-xs text-slate-400 leading-relaxed font-light">
                  {t('pillar1Desc')}
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-slate-800/60 text-left">
                <span className="text-[10px] font-bold tracking-widest text-gold-500 uppercase">{language === 'es' ? 'RESPONSABILIDAD' : language === 'fr' ? 'RESPONSABILITÉ' : language === 'de' ? 'RECHENSCHAFTSPFLICHT' : language === 'ko' ? '책임경영' : language === 'ja' ? '直接の責任' : language === 'ru' ? 'ОТВЕТСТВЕННОСТЬ' : language === 'zh' ? '直接问责' : language === 'ar' ? 'المسؤولية المباشرة' : 'OUTPUT-DRIVEN'}</span>
              </div>
            </div>

            {/* Card 2 */}
            <div className="bg-navy-800/50 hover:bg-navy-800 border border-slate-800 hover:border-gold-500/30 p-8 rounded-2xl transition-all duration-300 flex flex-col justify-between group">
              <div>
                <span className="font-mono text-3xl font-extrabold text-gold-500/20 group-hover:text-gold-500/40 transition-colors">02</span>
                <h3 className="text-lg font-sans font-bold mt-4 mb-3 text-white">{t('pillar2Title')}</h3>
                <p className="text-xs text-slate-400 leading-relaxed font-light">
                  {t('pillar2Desc')}
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-slate-800/60 text-left">
                <span className="text-[10px] font-bold tracking-widest text-gold-500 uppercase">{language === 'es' ? 'INTEGRIDAD' : language === 'fr' ? 'INTÉGRITÉ' : language === 'de' ? 'INTEGRITÄT' : language === 'ko' ? '규제 준수' : language === 'ja' ? '規制の整合性' : language === 'ru' ? 'ЦЕЛОСТНОСТЬ' : language === 'zh' ? '监管合规' : language === 'ar' ? 'النزاهة التنظيمية' : 'ACTIVE ADVOCACY'}</span>
              </div>
            </div>

            {/* Card 3 */}
            <div className="bg-navy-800/50 hover:bg-navy-800 border border-slate-800 hover:border-gold-500/30 p-8 rounded-2xl transition-all duration-300 flex flex-col justify-between group">
              <div>
                <span className="font-mono text-3xl font-extrabold text-gold-500/20 group-hover:text-gold-500/40 transition-colors">03</span>
                <h3 className="text-lg font-sans font-bold mt-4 mb-3 text-white">{t('pillar3Title')}</h3>
                <p className="text-xs text-slate-400 leading-relaxed font-light">
                  {t('pillar3Desc')}
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-slate-800/60 text-left">
                <span className="text-[10px] font-bold tracking-widest text-gold-500 uppercase">{language === 'es' ? 'PENETRACIÓN' : language === 'fr' ? 'PÉNÉTRATION' : language === 'de' ? 'DURCHDRINGUNG' : language === 'ko' ? '시장 개척' : language === 'ja' ? '商業的な浸透' : language === 'ru' ? 'ПРОНИКНОВЕНИЕ' : language === 'zh' ? '商业渗透' : language === 'ar' ? 'التغلغل التجاري' : 'WARM TRUST NETWORK'}</span>
              </div>
            </div>

            {/* Card 4 */}
            <div className="bg-navy-800/50 hover:bg-navy-800 border border-slate-800 hover:border-gold-500/30 p-8 rounded-2xl transition-all duration-300 flex flex-col justify-between group">
              <div>
                <span className="font-mono text-3xl font-extrabold text-gold-500/20 group-hover:text-gold-500/40 transition-colors">04</span>
                <h3 className="text-lg font-sans font-bold mt-4 mb-3 text-white">{t('pillar4Title')}</h3>
                <p className="text-xs text-slate-400 leading-relaxed font-light">
                  {t('pillar4Desc')}
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-slate-800/60 text-left">
                <span className="text-[10px] font-bold tracking-widest text-gold-500 uppercase">{language === 'es' ? 'REALIZACIÓN' : language === 'fr' ? 'RÉALISATION' : language === 'de' ? 'REALISIERUNG' : language === 'ko' ? '매출 실현' : language === 'ja' ? '収益の実現' : language === 'ru' ? 'РЕАЛИЗАЦИЯ' : language === 'zh' ? '营收实现' : language === 'ar' ? 'تحقيق الإيرادات' : 'STABLE ROADMAPS'}</span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 5: CURRENT IN-MARKET INITIATIVES PROGRESS */}
      <section className="py-20 md:py-24 max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-y-4">
          <div className="text-left">
            <span className="uppercase tracking-[2.5px] text-[10px] font-bold text-gold-500">{t('pipelineLabel')}</span>
            <h2 className="heading-serif text-3xl md:text-4xl text-navy-900 mt-2 leading-tight">
              {t('pipelineTitle')}
            </h2>
            <p className="text-slate-500 text-sm mt-2 font-light max-w-md">
              {t('pipelineDesc')}
            </p>
          </div>
          <button 
            onClick={() => onLearnMore('why-representation')}
            className="px-5 py-2.5 border border-slate-200 hover:border-navy-900 rounded-xl text-xs font-semibold uppercase tracking-wider text-navy-900 transition-colors flex items-center gap-x-2 cursor-pointer self-start md:self-auto"
          >
            <span>{t('btnRepCase')}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 text-left">
          {initiatives.map((init) => {
            const localized = getInitiativeTranslation(init.id, language);
            return (
              <div key={init.id} className="bg-white border border-slate-100 rounded-2xl p-6 shadow-xs hover:border-gold-500/50 transition-all duration-300 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-gold-500 bg-gold-50 px-2 py-0.5 rounded">
                      {localized.industry.split(' ')[0]}
                    </span>
                    <span className="font-mono text-xs text-slate-400 font-bold">{init.progress}%</span>
                  </div>
                  
                  <h3 className="font-sans font-bold text-navy-900 text-sm mb-1">{localized.subType}</h3>
                  <p className="text-slate-500 text-[10.5px] leading-relaxed mb-4 font-light">
                    {localized.description}
                  </p>
                </div>

                <div>
                  <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden mb-2">
                    <div className="bg-gold-500 h-full rounded-full transition-all duration-1000" style={{ width: `${init.progress}%` }}></div>
                  </div>
                  <div className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">
                    {localized.phase}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* SECTION 6: INDUSTRIES WE SERVE (INTERNAL LINKING HUB) */}
      <section className="py-16 md:py-20 bg-white border-t border-slate-100" aria-labelledby="home-industries-heading">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-y-4">
            <div className="text-left">
              <span className="uppercase tracking-[2.5px] text-[10px] font-bold text-gold-500">
                INDIA MARKET ENTRY BY SECTOR
              </span>
              <h2 id="home-industries-heading" className="heading-serif text-3xl md:text-4xl text-navy-900 mt-2 leading-tight">
                Priority Industries We Represent
              </h2>
              <p className="text-slate-500 text-sm mt-2 font-light max-w-xl">
                Explore dedicated India distributor identification, importer outreach, and market-entry strategies across core international B2B sectors.
              </p>
            </div>
            <a
              href="/industries"
              onClick={(e) => {
                e.preventDefault();
                onLearnMore('industries');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="px-5 py-2.5 border border-slate-200 hover:border-navy-900 rounded-xl text-xs font-semibold uppercase tracking-wider text-navy-900 transition-colors flex items-center gap-x-2 cursor-pointer self-start md:self-auto"
            >
              <span>View All Industries</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 text-left">
            {PRIMARY_INDUSTRIES.map((industry) => (
              <a
                key={industry.slug}
                href={industry.path}
                onClick={(e) => {
                  e.preventDefault();
                  onLearnMore(industry.path.slice(1));
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="group bg-slate-50 hover:bg-white border border-slate-100 hover:border-gold-500/50 rounded-2xl p-6 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <span className="text-[9px] font-bold uppercase tracking-[2px] text-gold-600 block mb-2">
                    {industry.badge}
                  </span>
                  <h3 className="font-serif text-lg font-bold text-navy-900 group-hover:text-gold-700 transition-colors">
                    {industry.shortTitle}
                  </h3>
                  <p className="text-xs text-slate-500 font-light mt-2 leading-relaxed">
                    {industry.subtitle}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-slate-200/60 flex items-center justify-between text-[11px] font-semibold text-navy-900">
                  <span>India Market Entry Guide</span>
                  <ArrowRight className="w-3.5 h-3.5 text-gold-500 group-hover:translate-x-1 transition-transform" />
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 7: CALL TO ACTION */}
      <section className="bg-slate-50 py-16 md:py-20 border-t border-slate-100">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="heading-serif text-3xl md:text-4xl text-navy-900 leading-tight">
            {t('ctaTitle')}
          </h2>
          <p className="text-slate-500 text-sm mt-4 max-w-lg mx-auto font-light leading-relaxed">
            {t('ctaDesc')}
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button
              onClick={onContactClick}
              className="w-full sm:w-auto px-8 py-3.5 bg-navy-900 hover:bg-black text-white text-xs tracking-widest uppercase font-bold rounded-xl border border-gold-500/20 flex items-center justify-center gap-x-2 cursor-pointer shadow"
            >
              <Zap className="w-4 h-4 text-gold-500" />
              <span>{t('btnContactOurDesk')}</span>
            </button>
            <a
              href="/why-representation"
              onClick={(e) => {
                e.preventDefault();
                onLearnMore('why-representation');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="w-full sm:w-auto px-8 py-3.5 bg-white border border-slate-200 hover:border-navy-900 text-slate-700 text-xs tracking-widest uppercase font-bold rounded-xl transition-all cursor-pointer inline-flex items-center justify-center"
            >
              <span>{t('btnWhyRep')}</span>
            </a>
          </div>
        </div>
      </section>

    </div>
  );
}
