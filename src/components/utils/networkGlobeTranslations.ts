import type { LanguageCode } from "../../translations";

// Define Hub Interfaces
interface GlobalHub {
  id: string;
  name: string;
  lat: number;
  lng: number;
  type: 'global';
  sectors: string[];
  activeInitiatives: number;
  tradeFlow: string;
}

interface IndiaHub {
  id: string;
  name: string;
  lat: number;
  lng: number;
  type: 'india';
  role: string;
  details: string;
  sectors: string[];
}

// Global Hubs data with precise coordinates (Gold Diamond ◆)
const globalHubs: GlobalHub[] = [
  { id: 'london', name: 'London', lat: 51.5, lng: -0.1, type: 'global', sectors: ['FinTech', 'Regulatory', 'SaaS'], activeInitiatives: 2, tradeFlow: 'High Velocity' },
  { id: 'dubai', name: 'Dubai', lat: 25.2, lng: 55.2, type: 'global', sectors: ['Logistics', 'Infrastructure', 'FinTech'], activeInitiatives: 1, tradeFlow: 'Steady' },
  { id: 'singapore', name: 'Singapore', lat: 1.3, lng: 103.8, type: 'global', sectors: ['Enterprise SaaS', 'B2B Fintech', 'MedTech'], activeInitiatives: 2, tradeFlow: 'Early Stage' },
  { id: 'seoul', name: 'Seoul', lat: 37.5, lng: 127.0, type: 'global', sectors: ['Medical Devices', 'Premium Beauty', 'Automotive'], activeInitiatives: 3, tradeFlow: 'High Velocity' },
  { id: 'toronto', name: 'Toronto', lat: 43.6, lng: -79.4, type: 'global', sectors: ['Digital Health', 'AI & Automation'], activeInitiatives: 2, tradeFlow: 'Active Contracts' },
  { id: 'berlin', name: 'Berlin', lat: 52.5, lng: 13.4, type: 'global', sectors: ['HealthTech', 'GreenTech', 'Logistics'], activeInitiatives: 1, tradeFlow: 'Steady' },
  { id: 'paris', name: 'Paris', lat: 48.8, lng: 2.3, type: 'global', sectors: ['Cosmetics', 'Luxury Supply', 'Retail'], activeInitiatives: 2, tradeFlow: 'Scaling' },
  { id: 'newyork', name: 'New York', lat: 40.7, lng: -74.0, type: 'global', sectors: ['Finance', 'AdTech', 'Media'], activeInitiatives: 3, tradeFlow: 'High Velocity' },
  { id: 'tokyo', name: 'Tokyo', lat: 35.6, lng: 139.6, type: 'global', sectors: ['Robotics', 'Precision Hardware', 'Pharma'], activeInitiatives: 2, tradeFlow: 'High Velocity' },
  { id: 'saopaulo', name: 'São Paulo', lat: -23.5505, lng: -46.6333, type: 'global', sectors: ['AgriTech', 'Logistics Platforms'], activeInitiatives: 1, tradeFlow: 'Scaling' }
];

// India Hubs data with precise coordinates (Blue Circle ●)
const indiaHubs: IndiaHub[] = [
  { id: 'mumbai', name: 'Mumbai HQ', lat: 19.0760, lng: 72.8777, type: 'india', role: 'National Commercial Headquarters', details: 'Bandra Kurla Complex (BKC) center coordinating regulatory clearance, commercial pricing, and distributor audits across India.', sectors: ['Regulatory Liaison', 'Management', 'Finance'] },
  { id: 'delhi', name: 'Delhi Office', lat: 28.6139, lng: 77.2090, type: 'india', role: 'Regulatory & Government Affairs', details: 'Strategic liaison unit situated close to central regulatory authorities to speed up CDSCO approvals and certifications.', sectors: ['Government Affairs', 'CDSCO Approvals'] },
  { id: 'bengaluru', name: 'Bengaluru Office', lat: 12.9716, lng: 77.5946, type: 'india', role: 'SaaS & Digital Health Hub', details: 'On-ground hub serving software compliance, enterprise contracts, and direct liaison with South India healthcare chains.', sectors: ['Digital Health', 'Enterprise SaaS'] },
  { id: 'chennai', name: 'Chennai Office', lat: 13.0827, lng: 80.2707, type: 'india', role: 'Industrial & Auto Components Unit', details: 'Handling engineering contracts, component supply chains, and on-site distribution inspections for hardware partners.', sectors: ['Industrial Supply', 'Auto Components'] },
  { id: 'hyderabad', name: 'Hyderabad Office', lat: 17.3850, lng: 78.4867, type: 'india', role: 'MedTech & Pharma Cluster', details: 'Serving bulk medical device procurements, clinical trial center audits, and specialized cold chain distributor relations.', sectors: ['Medical Devices', 'Pharma Logistics'] }
];

const globeLabels: Record<string, Record<string, string>> = {
  en: {
    intlMarket: "INTERNATIONAL MARKET",
    activeInit: "ACTIVE INITIATIVES",
    targetSectors: "TARGET SECTORS",
    entryRoute: "BRIDGYX ENTRY ROUTE",
    entryRouteDesc: "Direct corporate representation desk facilitating local distributor channels, CDSCO/regulatory pathways, and dedicated BD management.",
    localFootprint: "LOCAL OPERATIONAL FOOTPRINT",
    activeHub: "ACTIVE HUB",
    unitFunction: "UNIT FUNCTION",
    focusSectors: "FOCUS SECTORS & CAPABILITIES",
    regionalDetails: "REGIONAL EXECUTION DETAILS",
    defaultTitle: "Secure On-Ground Representation Desk",
    defaultDesc: "We maintain warm operational connections with regulatory bodies, premium retail distributor channels, tier-1 software entities, and industrial manufacturers in India, acting as a trusted direct executive proxy for your company."
  },
  es: {
    intlMarket: "MERCADO INTERNACIONAL",
    activeInit: "INICIATIVAS ACTIVAS",
    targetSectors: "SECTORES OBJETIVO",
    entryRoute: "RUTA DE ENTRADA DE BRIDGYX",
    entryRouteDesc: "Mesa de representación corporativa directa que facilita canales de distribución locales, vías regulatorias/CDSCO y gestión dedicada de BD.",
    localFootprint: "HUELLA OPERATIVA LOCAL",
    activeHub: "CENTRO ACTIVO",
    unitFunction: "FUNCIÓN DE LA UNIDAD",
    focusSectors: "SECTORES DE ENFOQUE Y CAPACIDADES",
    regionalDetails: "DETALLES DE EJECUCIÓN REGIONAL",
    defaultTitle: "Mesa Segura de Representación sobre el Terreno",
    defaultDesc: "Mantenemos conexiones operativas sólidas con organismos reguladores, canales de distribución minorista premium, entidades de software de primer nivel y fabricantes industriales en India, actuando como un intermediario ejecutivo directo de confianza para su empresa."
  },
  fr: {
    intlMarket: "MARCHÉ INTERNATIONAL",
    activeInit: "INITIATIVES ACTIVES",
    targetSectors: "SECTEURS CIBLES",
    entryRoute: "VOIE D'ENTRÉE BRIDGYX",
    entryRouteDesc: "Bureau de représentation d'entreprise directe facilitant les canaux de distribution locaux, les processus réglementaires/CDSCO et la gestion BD dédiée.",
    localFootprint: "EMPREINTE OPÉRATIONNELLE LOCALE",
    activeHub: "HUB ACTIF",
    unitFunction: "FONCTION DE L'UNITÉ",
    focusSectors: "SECTEURS CLÉS & COMPÉTENCES",
    regionalDetails: "DÉTAILS D'EXÉCUTION RÉGIONAUX",
    defaultTitle: "Bureau Sécurisé de Représentation sur le Terrain",
    defaultDesc: "Nous maintenons des relations opérationnelles étroites avec les organismes de réglementation, les réseaux de distribution premium, les éditeurs de logiciels de premier plan et les fabricants industriels en Inde, agissant en tant que mandataire exécutif direct de confiance pour votre entreprise."
  },
  de: {
    intlMarket: "INTERNATIONALER MARKT",
    activeInit: "AKTIVE INITIATIVEN",
    targetSectors: "ZIELSEKTOREN",
    entryRoute: "BRIDGYX-EINTRITTSWEG",
    entryRouteDesc: "Direkte Unternehmensvertretung zur Erleichterung lokaler Vertriebskanäle, CDSCO-/Zulassungspfade und engagiertem BD-Management.",
    localFootprint: "LOKALE BETRIEBLICHE PRÄSENZ",
    activeHub: "AKTIVER KNOTENPUNKT",
    unitFunction: "FUNKTION DER EINHEIT",
    focusSectors: "FOKUSSEKTOREN & KAPAZITÄTEN",
    regionalDetails: "REGIONALE AUSFÜHRUNGSDETAILS",
    defaultTitle: "Sicherer Vertretungsschalter vor Ort",
    defaultDesc: "Wir pflegen enge operative Beziehungen zu Aufsichtsbehörden, Premium-Einzelhandelsvertrieben, erstklassigen Softwareunternehmen und Industrieherstellern in Indien und agieren als vertrauenswürdiger direkter Vertreter für Ihr Unternehmen."
  },
  ko: {
    intlMarket: "국제 시장",
    activeInit: "활성 이니셔티브",
    targetSectors: "대상 섹터",
    entryRoute: "BRIDGYX 시장 진입 경로",
    entryRouteDesc: "현지 유통 채널, CDSCO/규제 승인 경로 및 전담 BD 관리를 지원하는 직할 기업 대표 데스크.",
    localFootprint: "현지 운영 거점",
    activeHub: "활성 허브",
    unitFunction: "유닛 기능",
    focusSectors: "중점 섹터 및 역량",
    regionalDetails: "지역별 실행 세부사항",
    defaultTitle: "안전한 현지 대표 데스크",
    defaultDesc: "인도의 규제 기관, 프리미엄 소매 유통 채널, Tier-1 소프트웨어 기업 및 산업 제조업체와 긴밀한 운영 관계를 유지하며, 귀사를 위한 신뢰할 수 있는 직할 대표 대리인 역할을 수행합니다."
  },
  ja: {
    intlMarket: "国際市場",
    activeInit: "稼働中の取り組み",
    targetSectors: "対象セクター",
    entryRoute: "BRIDGYX 参入ルート",
    entryRouteDesc: "現地ディストリビューターチャネル、CDSCO/規制パス、および専任のBD管理を円滑にする直接の企業代表デスク。",
    localFootprint: "現地運営拠点",
    activeHub: "アクティブハブ",
    unitFunction: "ユニット機能",
    focusSectors: "重点セクター＆ケイパビリティ",
    regionalDetails: "地域別の実行詳細",
    defaultTitle: "安全な現地代表デスク",
    defaultDesc: "インド의 規制機関、プレミアム小売代理店、一流ソフトウェア企業、工業メーカーと緊密な連携を維持し、貴社の信頼できる直接的な現地代理人として機能します。"
  },
  ru: {
    intlMarket: "МЕЖДУНАРОДНЫЙ РЫНОК",
    activeInit: "АКТИВНЫЕ ИНИЦИАТИВЫ",
    targetSectors: "ЦЕЛЕВЫЕ СЕКТОРЫ",
    entryRoute: "ПУТЬ ВХОЖДЕНИЯ BRIDGYX",
    entryRouteDesc: "Прямое представительство компании, содействующее локальным каналам дистрибуции, путям регулирования CDSCO и выделенному управлению BD.",
    localFootprint: "ЛОКАЛЬНОЕ ОПЕРАЦИОННОЕ ПРИСУТСТВИЕ",
    activeHub: "АКТИВНЫЙ ХАБ",
    unitFunction: "ФУНКЦИЯ ПОДРАЗДЕЛЕНИЯ",
    focusSectors: "ФОКУСНЫЕ СЕКТОРЫ И ВОЗМОЖНОСТИ",
    regionalDetails: "РЕГИОНАЛЬНЫЕ ДЕТАЛИ ИСПОЛНЕНИЯ",
    defaultTitle: "Надежное представительство на месте",
    defaultDesc: "Мы поддерживаем тесные связи с регулирующими органами, дистрибьюторскими сетями премиум-класса, ИТ-компаниями первого уровня и промышленными производителями в Индии, выступая в качестве надежного прямого доверенного лица вашей компании."
  },
  zh: {
    intlMarket: "国际市场",
    activeInit: "活跃项目",
    targetSectors: "目标行业",
    entryRoute: "BRIDGYX 准入路径",
    entryRouteDesc: "直接企业代表处，协助开拓本地分销渠道、CDSCO/法规注册路径以及专属 BD 团队托管。",
    localFootprint: "本地运营布局",
    activeHub: "活跃中心",
    unitFunction: "部门职能",
    focusSectors: "中点行业与专业能力",
    regionalDetails: "区域执行细节",
    defaultTitle: "安全可信的本地代表处",
    defaultDesc: "我们与印度的监管机构、优质零售分销网络、一级软件开发商和工业制造商保持着紧密的业务联系，担任贵公司在印本土高度可信赖的直接代理人。"
  },
  ar: {
    intlMarket: "السوق الدولية",
    activeInit: "المبادرات النشطة",
    targetSectors: "القطاعات المستهدفة",
    entryRoute: "مسار دخول BRIDGYX",
    entryRouteDesc: "مكتب تمثيل تجاري مباشر يسهل قنوات التوزيع المحلية، ومسارات CDSCO والتنظيمية، وإدارة تطوير الأعمال المخصصة.",
    localFootprint: "التواجد التشغيلي المحلي",
    activeHub: "مركز نشط",
    unitFunction: "وظيفة الوحدة",
    focusSectors: "القطاعات المستهدفة والقدرات",
    regionalDetails: "تفاصيل التنفيذ الإقليمية",
    defaultTitle: "مكتب التمثيل الآمن على الأرض",
    defaultDesc: "نحافظ على علاقات تشغيلية وثيقة مع الهيئات التنظيمية، وقنوات التوزيع الفاخرة للتجزئة، وكيانات البرمجيات من الفئة الأولى، والمصنعين الصناعيين في الهند، كوكيل تنفيذي مباشر موثوق لشركتكم."
  }
};

const getLocalizedIndiaHub = (hub: IndiaHub, lang: string) => {
  const translations: Record<string, Record<string, { name: string, role: string, details: string, sectors: string[] }>> = {
    mumbai: {
      en: {
        name: 'Mumbai HQ',
        role: 'National Commercial Headquarters',
        details: 'Bandra Kurla Complex (BKC) center coordinating regulatory clearance, commercial pricing, and distributor audits across India.',
        sectors: ['Regulatory Liaison', 'Management', 'Finance']
      },
      es: {
        name: 'Sede de Mumbai',
        role: 'Sede Comercial Nacional',
        details: 'Centro Bandra Kurla Complex (BKC) que coordina la autorización regulatoria, precios comerciales y auditorías de distribuidores en toda la India.',
        sectors: ['Enlace Regulatorio', 'Gestión', 'Finanzas']
      },
      fr: {
        name: 'Sede de Mumbai',
        role: 'Siège Commercial National',
        details: 'Centre Bandra Kurla Complex (BKC) coordonnant les approbations réglementaires, les tarifs commerciaux et les audits de distributeurs en Inde.',
        sectors: ['Liaison Réglementaire', 'Gestion', 'Finance']
      },
      de: {
        name: 'Hauptsitz Mumbai',
        role: 'Nationale Geschäftsleitung',
        details: 'Bandra Kurla Complex (BKC) Koordination von behördlichen Genehmigungen, Preisen und Händleraudits in ganz Indien.',
        sectors: ['Regulierungsbehörden', 'Management', 'Finanzen']
      },
      ko: {
        name: '뭄바이 본사',
        role: '전국 상업 본부',
        details: '인도 전역의 규제 승인, 상업적 가격 책정 및 유통업체 감사를 조율하는 Bandra Kurla Complex(BKC) 본부.',
        sectors: ['규제 연계', '경영 관리', '금융']
      },
      ja: {
        name: 'ムンバイ本社',
        role: '全国商業本社',
        details: 'インド全域 of 規制承認、商業価格設定、ディストリビューター監査を統括するBandra Kurla Complex（BKC）センター。',
        sectors: ['規制連携', 'マネジメント', 'ファイナンス']
      },
      ru: {
        name: 'Штаб-квартира в Мумбаи',
        role: 'Национальная коммерческая штаб-квартира',
        details: 'Центр Bandra Kurla Complex (BKC), координирующий получение регуляторных разрешений, коммерческое ценообразование и аудиты дистрибьюторов по всей Индии.',
        sectors: ['Связи с регуляторами', 'Управление', 'Финансы']
      },
      zh: {
        name: '孟买总部',
        role: '全国商务总部',
        details: '位于 BKC 金融街的运营中心，负责协调全印范围内的法规准入、商业定价和分销商资信审计。',
        sectors: ['法规对接', '日常管理', '财务结算']
      },
      ar: {
        name: 'مقر مومباي الرئيسي',
        role: 'المقر التجاري الوطني',
        details: 'مركز مجمع باندرا كورلا (BKC) لتنسيق التخليص التنظيمي والتسعير التجاري وتدقيق الموزعين في جميع أنحاء الهند.',
        sectors: ['الاتصال التنظيمي', 'الإدارة', 'المالية']
      }
    },
    delhi: {
      en: {
        name: 'Delhi Office',
        role: 'Regulatory & Government Affairs',
        details: 'Strategic liaison unit situated close to central regulatory authorities to speed up CDSCO approvals and certifications.',
        sectors: ['Government Affairs', 'CDSCO Approvals']
      },
      es: {
        name: 'Oficina de Delhi',
        role: 'Asuntos Regulatorios y Gubernamentales',
        details: 'Unidad de enlace estratégico situada cerca de las autoridades reguladoras centrales para acelerar aprobaciones y certificaciones de CDSCO.',
        sectors: ['Asuntos Gubernamentales', 'Aprobaciones CDSCO']
      },
      fr: {
        name: 'Bureau de Delhi',
        role: 'Affaires Réglementaires & Relations Publiques',
        details: 'Unité de liaison stratégique située à proximité des autorités réglementaires centrales pour accélérer les approbations CDSCO.',
        sectors: ['Affaires Publiques', 'Approbations CDSCO']
      },
      de: {
        name: 'Büro Delhi',
        role: 'Regulierungs- & Regierungsangelegenheiten',
        details: 'Strategische Verbindungsstelle in der Nähe der zentralen Zulassungsbehörden zur Beschleunigung von CDSCO-Zulassungen.',
        sectors: ['Regierungsbeziehungen', 'CDSCO-Zulassungen']
      },
      ko: {
        name: '델리 사무소',
        role: '규제 및 정부 업무',
        details: '빠른 CDSCO 인허가 및 인증 취득을 위해 중앙 규제 당국과 밀접하게 연계하는 전략적 정부 지원 유닛.',
        sectors: ['정부 업무', 'CDSCO 승인']
      },
      ja: {
        name: 'デリー事務所',
        role: '規制＆政府関係業務',
        details: 'CDSCO承認や製品登録認定を迅速化するため、中央省庁や規制当局の近隣に位置する戦略的連携ユニット。',
        sectors: ['政府関係業務', 'CDSCO承認']
      },
      ru: {
        name: 'Офис в Дели',
        role: 'Регуляторные и правительственные вопросы',
        details: 'Стратегическое связующее подразделение, расположенное вблизи центральных регулирующих органов для ускорения одобрений и сертификации CDSCO.',
        sectors: ['Правительственные связи', 'Одобрения CDSCO']
      },
      zh: {
        name: '德里办事处',
        role: '法规与政府关系事务',
        details: '靠近监管部门的战略协调单元，旨在加快 CDSCO 的注册认证、进口批文及准入程序。',
        sectors: ['政府公共关系', 'CDSCO 注册/准入']
      },
      ar: {
        name: 'مكتب دلهي',
        role: 'الشؤون التنظيمية والحكومية',
        details: 'وحدة اتصال استراتيجية تقع بالقرب من السلطات التنظيمية المركزية لتسريع موافقات وشهادات CDSCO.',
        sectors: ['الشؤون الحكومية', 'موافقات CDSCO']
      }
    },
    bengaluru: {
      en: {
        name: 'Bengaluru Office',
        role: 'SaaS & Digital Health Hub',
        details: 'On-ground hub serving software compliance, enterprise contracts, and direct liaison with South India healthcare chains.',
        sectors: ['Digital Health', 'Enterprise SaaS']
      },
      es: {
        name: 'Oficina de Bengaluru',
        role: 'Centro de SaaS y Salud Digital',
        details: 'Centro sobre el terreno que atiende el cumplimiento de software, contratos empresariales y enlace directo con cadenas de salud del sur de la India.',
        sectors: ['Salud Digital', 'SaaS Empresarial']
      },
      fr: {
        name: 'Bureau de Bengaluru',
        role: 'Pôle SaaS & Santé Digitale',
        details: 'Hub de terrain gérant la conformité des logiciels, les contrats d\'entreprise et la liaison directe avec les réseaux hospitaliers du sud de l\'Inde.',
        sectors: ['Santé Digitale', 'SaaS Entreprise']
      },
      de: {
        name: 'Büro Bengaluru',
        role: 'SaaS & Digital Health Hub',
        details: 'Knotenpunkt vor Ort für Software-Compliance, Unternehmensverträge und direkte Verbindungen zu Krankenhausketten in Südindien.',
        sectors: ['Digitale Gesundheit', 'Enterprise SaaS']
      },
      ko: {
        name: '벵갈루루 사무소',
        role: 'SaaS 및 디지털 헬스 허브',
        details: '소프트웨어 규격 준수, 엔터프라이즈 계약 및 남인도 헬스케어 체인과의 직접 연계를 처리하는 현장 허브.',
        sectors: ['디지털 헬스', '엔터프라이즈 SaaS']
      },
      ja: {
        name: 'バンガロール事務所',
        role: 'SaaS＆デジタルヘルスハブ',
        details: 'ソフトウェア適合合意、エンタープライズ契約、および南インドの主要病院・医療チェーンとの直接折削を行う現地ハブ。',
        sectors: ['デジタルヘルス', 'エンタープライズSaaS']
      },
      ru: {
        name: 'Офис в Бангалоре',
        role: 'Хаб SaaS и цифрового здравоохранения',
        details: 'Локальный хаб, обеспечивающий соответствие ПО требованиям, корпоративные контракты и прямую связь с медицинскими сетями Южной Индии.',
        sectors: ['Цифровое здоровье', 'Корпоративный SaaS']
      },
      zh: {
        name: '班加罗尔办事处',
        role: 'SaaS 与数字健康枢纽',
        details: '常驻在印度的硅谷，负责协助软件合规、大企业 SaaS 采购合同谈判以及直接对接南印连锁医院集团。',
        sectors: ['数字健康/远程医疗', '企业级 SaaS']
      },
      ar: {
        name: 'مكتب بنغالور',
        role: 'مركز البرمجيات والصحة الرقمية',
        details: 'مركز ميداني يخدم امتثال البرمجيات، وعقود المؤسسات، والاتصال المباشر مع سلاسل الرعاية الصحية في جنوب الهند.',
        sectors: ['الصحة الرقمية', 'SaaS للمؤسسات']
      }
    },
    chennai: {
      en: {
        name: 'Chennai Office',
        role: 'Industrial & Auto Components Unit',
        details: 'Handling engineering contracts, component supply chains, and on-site distribution inspections for hardware partners.',
        sectors: ['Industrial Supply', 'Auto Components']
      },
      es: {
        name: 'Oficina de Chennai',
        role: 'Unidad de Componentes Industriales y de Automoción',
        details: 'Manejo de contratos de ingeniería, cadenas de suministro de componentes e inspecciones de distribución in situ para socios de hardware.',
        sectors: ['Suministro Industrial', 'Autopartes']
      },
      fr: {
        name: 'Bureau de Chennai',
        role: 'Unité Industrielle & Composants Auto',
        details: 'Gestion des contrats d\'ingénierie, des chaînes d\'approvisionnement en composants et des inspections physiques de distribution pour les partenaires de matériel.',
        sectors: ['Approvisionnement Industriel', 'Composants Auto']
      },
      de: {
        name: 'Büro Chennai',
        role: 'Industrie- & Autokomponenteneinheit',
        details: 'Abwicklung von Ingenieurverträgen, Teilelieferketten und Vor-Ort-Inspektionen für Hardwarepartner.',
        sectors: ['Industriebedarf', 'Autokomponenten']
      },
      ko: {
        name: '첸나이 사무소',
        role: '산업 및 자동차 부품 유닛',
        details: '하드웨어 파트너를 위한 엔지니어링 계약, 부품 공급망 관리 및 현장 유통망 검사를 담당하는 전문 거점.',
        sectors: ['산업재 공급', '자동차 부품']
      },
      ja: {
        name: 'チェンナイ事務所',
        role: '工業＆自動車部品ユニット',
        details: 'エンジニアリング契約、構成部品サプライチェーン管理、およびハードウェア提携企業向けの現地流通網監査を担当。',
        sectors: ['工業サプライ', '自動車部品']
      },
      ru: {
        name: 'Офис в Ченнаи',
        role: 'Подразделение промышленных и автокомпонентов',
        details: 'Обработка инженерных контрактов, цепочек поставок компонентов и инспекций дистрибуции на местах для партнеров по оборудованию.',
        sectors: ['Промышленные поставки', 'Автокомпоненты']
      },
      zh: {
        name: '金奈办事处',
        role: '工业与汽车零部件单元',
        details: '负责工程/制造采购合同维护、供应链配套管理、并对硬件及零配件合作伙伴提供本土分销审计。',
        sectors: ['工业品配套', '汽车精密零部件']
      },
      ar: {
        name: 'مكتب تشيناي',
        role: 'وحدة المكونات الصناعية والسيارات',
        details: 'التعامل مع عقود الهندسة، وسلاسل توريد المكونات، وعمليات التفتيش على التوزيع في الموقع لشركاء الأجهزة والعتاد.',
        sectors: ['التوريد الصناعي', 'مكونات السيارات']
      }
    },
    hyderabad: {
      en: {
        name: 'Hyderabad Office',
        role: 'MedTech & Pharma Cluster',
        details: 'Serving bulk medical device procurements, clinical trial center audits, and specialized cold chain distributor relations.',
        sectors: ['Medical Devices', 'Pharma Logistics']
      },
      es: {
        name: 'Oficina de Hyderabad',
        role: 'Clúster de MedTech y Farmacéutica',
        details: 'Atendiendo adquisiciones de dispositivos médicos a granel, auditorías de centros de ensayos clínicos y relaciones de distribución especializadas de cadena de frío.',
        sectors: ['Dispositivos Médicos', 'Logística Farmacéutica']
      },
      fr: {
        name: 'Bureau de Hyderabad',
        role: 'Pôle MedTech & Pharma',
        details: 'Gestion des approvisionnements en matériel médical, des audits de centres d\'essais cliniques et des relations avec les distributeurs spécialisés de la chaîne du froid.',
        sectors: ['Dispositifs Médicaux', 'Logistique Pharma']
      },
      de: {
        name: 'Büro Hyderabad',
        role: 'MedTech & Pharma-Cluster',
        details: 'Zuständig für medizinische Großbeschaffungen, Audits von klinischen Testzentren und Händlerbeziehungen in der Kühlkettenlogistik.',
        sectors: ['Medizinische Geräte', 'Pharmalogistik']
      },
      ko: {
        name: '하이데라바드 사무소',
        role: '의료기술 및 제약 클러스터',
        details: '대규모 의료기기 조달 협력, 임상 시험 센터 감사 및 특수 콜드체인 유통망 비즈니스 관리를 지원하는 특화 유닛.',
        sectors: ['의료 기기', '제약 물류']
      },
      ja: {
        name: 'ハイデラバード事務所',
        role: '医療技術＆製薬クラスター',
        details: 'バルク医療機器調達交渉、臨床試験機関監査、および定温保管が必要な医薬品コールドチェーン代理店開拓を支援。',
        sectors: ['医療機器', '製药ロジスティクス']
      },
      ru: {
        name: 'Офис в Хайдарабаде',
        role: 'Кластер медицинских технологий и фармацевтики',
        details: 'Обслуживание оптовых закупок медицинского оборудования, аудитов центров клинических испытаний и связей со специализированными дистрибьюторами холодильных цепей.',
        sectors: ['Медицинское оборудование', 'Фармлогистика']
      },
      zh: {
        name: '海得拉巴办事处',
        role: '医疗技术与制药集群',
        details: '负责大宗医疗器械集中采购跟进、临床试验中心审计以及特殊医疗冷链物流及分销网络对接。',
        sectors: ['医疗器械', '医药特种物流']
      },
      ar: {
        name: 'مكتب حيدر آباد',
        role: 'تجمع التكنولوجيا الطبية والأدوية',
        details: 'خدمة مشتريات الأجهزة الطبية الكبرى، وتدقيق مراكز التجارب السريرية، وعلاقات الموزعين المتخصصة في سلسلة التبريد للخدمات اللوجستية.',
        sectors: ['الأجهزة الطبية', 'لوجستيات الأدوية']
      }
    }
  };
  return translations[hub.id]?.[lang] || translations[hub.id]?.[ 'en' ];
};

const getLocalizedGlobalHub = (hub: GlobalHub, lang: string) => {
  const translations: Record<string, Record<string, { name: string, tradeFlow: string, sectors: string[] }>> = {
    london: {
      en: { name: 'London', tradeFlow: 'High Velocity', sectors: ['FinTech', 'Regulatory', 'SaaS'] },
      es: { name: 'Londres', tradeFlow: 'Alta Velocidad', sectors: ['FinTech', 'Regulatorio', 'SaaS'] },
      fr: { name: 'Londres', tradeFlow: 'Haute Vélocité', sectors: ['FinTech', 'Réglementaire', 'SaaS'] },
      de: { name: 'London', tradeFlow: 'Hohe Geschwindigkeit', sectors: ['FinTech', 'Regulierung', 'SaaS'] },
      ko: { name: '런던', tradeFlow: '고속 트레이드', sectors: ['핀테크', '규제 기술', 'SaaS'] },
      ja: { name: 'ロンドン', tradeFlow: '高速度交易', sectors: ['フィンテック', '規制要件', 'SaaS'] },
      ru: { name: 'Лондон', tradeFlow: 'Высокая скорость', sectors: ['Финтех', 'Регулирование', 'SaaS'] },
      zh: { name: '伦敦', tradeFlow: '高吞吐量', sectors: ['金融科技', '合规科技', 'SaaS'] },
      ar: { name: 'لندن', tradeFlow: 'سرعة عالية', sectors: ['التكنولوجيا المالية', 'التنظيمية', 'SaaS'] }
    },
    dubai: {
      en: { name: 'Dubai', tradeFlow: 'Steady', sectors: ['Logistics', 'Infrastructure', 'FinTech'] },
      es: { name: 'Dubái', tradeFlow: 'Constante', sectors: ['Logística', 'Infraestructura', 'FinTech'] },
      fr: { name: 'Dubaï', tradeFlow: 'Stable', sectors: ['Logistique', 'Infrastructure', 'FinTech'] },
      de: { name: 'Dubai', tradeFlow: 'Stabil', sectors: ['Logistik', 'Infrastruktur', 'FinTech'] },
      ko: { name: '두바이', tradeFlow: '안정적', sectors: ['물류', '인프라', '핀테크'] },
      ja: { name: 'ドバイ', tradeFlow: '安定稼働', sectors: ['ロジスティクス', 'インフラ', 'フィンテック'] },
      ru: { name: 'Дубай', tradeFlow: 'Стабильно', sectors: ['Логистика', 'Инфраструктура', 'Финтех'] },
      zh: { name: '迪拜', tradeFlow: '持续稳定', sectors: ['跨境物流', '基础设施建设', '金融科技'] },
      ar: { name: 'دبي', tradeFlow: 'مستمر', sectors: ['اللوجستيات', 'البنية التحتية', 'التكنولوجيا المالية'] }
    },
    singapore: {
      en: { name: 'Singapore', tradeFlow: 'Early Stage', sectors: ['Enterprise SaaS', 'B2B Fintech', 'MedTech'] },
      es: { name: 'Singapur', tradeFlow: 'Etapa Temprana', sectors: ['SaaS Empresarial', 'Fintech B2B', 'MedTech'] },
      fr: { name: 'Singapour', tradeFlow: 'Phase Initiale', sectors: ['SaaS Entreprise', 'Fintech B2B', 'MedTech'] },
      de: { name: 'Singapur', tradeFlow: 'Anfangsphase', sectors: ['Enterprise SaaS', 'B2B Fintech', 'MedTech'] },
      ko: { name: '싱가포르', tradeFlow: '초기 단계', sectors: ['엔터프라이즈 SaaS', 'B2B 핀테크', '의료기술'] },
      ja: { name: 'シンガポール', tradeFlow: '初期段階', sectors: ['エンタープライズSaaS', 'B2Bフィンテック', '医療技術'] },
      ru: { name: 'Сингапур', tradeFlow: 'Начальный этап', sectors: ['Корпоративный SaaS', 'B2B Финтех', 'Медтех'] },
      zh: { name: '新加坡', tradeFlow: '初级阶段', sectors: ['企业级 SaaS', 'B2B 金融科技', '医疗技术'] },
      ar: { name: 'سنغافورة', tradeFlow: 'مرحلة مبكرة', sectors: ['SaaS للمؤسسات', 'Fintech B2B', 'التكنولوجيا الطبية'] }
    },
    seoul: {
      en: { name: 'Seoul', tradeFlow: 'High Velocity', sectors: ['Medical Devices', 'Premium Beauty', 'Automotive'] },
      es: { name: 'Seúl', tradeFlow: 'Alta Velocidad', sectors: ['Dispositivos Médicos', 'Belleza Premium', 'Automotriz'] },
      fr: { name: 'Séoul', tradeFlow: 'Haute Vélocité', sectors: ['Dispositifs Médicaux', 'Beauté Premium', 'Automobile'] },
      de: { name: 'Seoul', tradeFlow: 'Hohe Geschwindigkeit', sectors: ['Medizinische Geräte', 'Premium Beauty', 'Automobilindustrie'] },
      ko: { name: '서울', tradeFlow: '고속 트레이드', sectors: ['의료 기기', '프리미엄 뷰티', '자동차 부품'] },
      ja: { name: 'ソウル', tradeFlow: '高速度交易', sectors: ['医療機器', 'プレミアムビューティー', '自動車部品'] },
      ru: { name: 'Сеул', tradeFlow: 'Высокая скорость', sectors: ['Медицинское оборудование', 'Премиум бьюти', 'Автомобилестроение'] },
      zh: { name: '首尔', tradeFlow: '高吞吐量', sectors: ['医疗设备', '中高端美妆', '汽车精密件'] },
      ar: { name: 'سول', tradeFlow: 'سرعة عالية', sectors: ['الأجهزة الطبية', 'مستحضرات تجميل فاخرة', 'مكونات السيارات'] }
    },
    toronto: {
      en: { name: 'Toronto', tradeFlow: 'Active Contracts', sectors: ['Digital Health', 'AI & Automation'] },
      es: { name: 'Toronto', tradeFlow: 'Contratos Activos', sectors: ['Salud Digital', 'IA y Automatización'] },
      fr: { name: 'Toronto', tradeFlow: 'Contrats Actifs', sectors: ['Santé Digitale', 'IA & Automatisation'] },
      de: { name: 'Toronto', tradeFlow: 'Aktive Verträge', sectors: ['Digitale Gesundheit', 'KI & Automatisierung'] },
      ko: { name: '토론토', tradeFlow: '활성 계약', sectors: ['디지털 헬스', 'AI 및 자동화'] },
      ja: { name: 'トロント', tradeFlow: 'アクティブ契約', sectors: ['デジタルヘルス', 'AI＆オートメーション'] },
      ru: { name: 'Торонто', tradeFlow: 'Активные контракты', sectors: ['Цифровое здравоохранение', 'ИИ и автоматизация'] },
      zh: { name: '多伦多', tradeFlow: '活跃合作合同', sectors: ['数字健康/远程医疗', '人工智能与自动化'] },
      ar: { name: 'تورونتو', tradeFlow: 'العقود النشطة', sectors: ['الصحة الرقمية', 'الذكاء الاصطناعي والأتمتة'] }
    },
    berlin: {
      en: { name: 'Berlin', tradeFlow: 'Steady', sectors: ['HealthTech', 'GreenTech', 'Logistics'] },
      es: { name: 'Berlín', tradeFlow: 'Constante', sectors: ['Tecnología de Salud', 'Tecnología Verde', 'Logística'] },
      fr: { name: 'Berlin', tradeFlow: 'Stable', sectors: ['Santé Tech', 'GreenTech', 'Logistique'] },
      de: { name: 'Berlin', tradeFlow: 'Stabil', sectors: ['GesundheitsTech', 'GreenTech', 'Logistik'] },
      ko: { name: '베를린', tradeFlow: '안정적', sectors: ['헬스케어 테크', '친환경 기술', '물류'] },
      ja: { name: 'ベルリン', tradeFlow: '安定稼働', sectors: ['ヘルスケア技術', 'クリーンテック', 'ロジスティクス'] },
      ru: { name: 'Берлин', tradeFlow: 'Стабильно', sectors: ['Медицинские технологии', 'Зеленые технологии', 'Логистика'] },
      zh: { name: '柏林', tradeFlow: '持续稳定', sectors: ['数字健康科技', '绿色科技/环保', '跨境仓储物流'] },
      ar: { name: 'برلين', tradeFlow: 'مستمر', sectors: ['تكنولوجيا الصحة', 'التكنولوجيا الخضراء', 'اللوجستيات'] }
    },
    paris: {
      en: { name: 'Paris', tradeFlow: 'Scaling', sectors: ['Cosmetics', 'Luxury Supply', 'Retail'] },
      es: { name: 'París', tradeFlow: 'Escalando', sectors: ['Cosméticos', 'Suministro de Lujo', 'Comercio Minorista'] },
      fr: { name: 'Paris', tradeFlow: 'Expansion', sectors: ['Cosmétiques', 'Approvisionnement Luxe', 'Distribution'] },
      de: { name: 'Paris', tradeFlow: 'Skalierung', sectors: ['Kosmetik', 'Luxuslieferung', 'Einzelhandel'] },
      ko: { name: '파리', tradeFlow: '스케일링', sectors: ['화장품', '럭셔리 공급망', '리테일'] },
      ja: { name: 'パリ', tradeFlow: '規模拡大中', sectors: ['化粧品', 'ラグジュアリー供給網', '小売り'] },
      ru: { name: 'Париж', tradeFlow: 'Масштабирование', sectors: ['Косметика', 'Люксовые поставки', 'Розничная торговля'] },
      zh: { name: '巴黎', tradeFlow: '规模裂变', sectors: ['高端化妆品', '奢侈品供应链', '零售/百货通路'] },
      ar: { name: 'باريس', tradeFlow: 'توسع', sectors: ['مستحضرات التجميل', 'إمدادات المنتجات الفاخرة', 'التجزئة'] }
    },
    newyork: {
      en: { name: 'New York', tradeFlow: 'High Velocity', sectors: ['Finance', 'AdTech', 'Media'] },
      es: { name: 'Nueva York', tradeFlow: 'Alta Velocidad', sectors: ['Finanzas', 'AdTech', 'Medios'] },
      fr: { name: 'New York', tradeFlow: 'Haute Vélocité', sectors: ['Finance', 'AdTech', 'Médias'] },
      de: { name: 'New York', tradeFlow: 'Hohe Geschwindigkeit', sectors: ['Finanzen', 'AdTech', 'Medien'] },
      ko: { name: '뉴욕', tradeFlow: '고속 트레이드', sectors: ['금융', '광고 기술', '미디어'] },
      ja: { name: 'ニューヨーク', tradeFlow: '高速度交易', sectors: ['ファイナンス', 'アドテック', 'メディア'] },
      ru: { name: 'Нью-Йорк', tradeFlow: 'Высокая скорость', sectors: ['Финансы', 'AdTech', 'Медиа'] },
      zh: { name: '纽约', tradeFlow: '高吞吐量', sectors: ['跨国金融', '广告技术', '媒介传播'] },
      ar: { name: 'نيويورك', tradeFlow: 'سرعة عالية', sectors: ['المالية', 'تكنولوجيا الإعلان', 'وسائل الإعلام'] }
    },
    tokyo: {
      en: { name: 'Tokyo', tradeFlow: 'High Velocity', sectors: ['Robotics', 'Precision Hardware', 'Pharma'] },
      es: { name: 'Tokio', tradeFlow: 'Alta Velocidad', sectors: ['Robótica', 'Hardware de Precisión', 'Farmacia'] },
      fr: { name: 'Tokyo', tradeFlow: 'Haute Vélocité', sectors: ['Robotique', 'Matériel de Précision', 'Pharmacie'] },
      de: { name: 'Tokio', tradeFlow: 'Hohe Geschwindigkeit', sectors: ['Robotik', 'Präzisions-Hardware', 'Pharmaindustrie'] },
      ko: { name: '도쿄', tradeFlow: '고속 트레이드', sectors: ['로보틱스', '정밀 하드웨어', '의약품'] },
      ja: { name: '東京', tradeFlow: '高速度交易', sectors: ['ロボティクス', '精密ハードウェア', '製薬'] },
      ru: { name: 'Токио', tradeFlow: 'Высокая скорость', sectors: ['Робототехника', 'Прецизионное оборудование', 'Фармацевтика'] },
      zh: { name: '东京', tradeFlow: '高吞吐量', sectors: ['机器人学/自动化', '精密五金制造', '制药研发'] },
      ar: { name: 'طوكيو', tradeFlow: 'سرعة عالية', sectors: ['الروبوتات', 'الأجهزة الدقيقة', 'الأدوية'] }
    },
    saopaulo: {
      en: { name: 'São Paulo', tradeFlow: 'Scaling', sectors: ['AgriTech', 'Logistics Platforms'] },
      es: { name: 'São Paulo', tradeFlow: 'Escalando', sectors: ['AgriTech', 'Plataformas Logísticas'] },
      fr: { name: 'São Paulo', tradeFlow: 'Expansion', sectors: ['AgriTech', 'Plateformes Logistiques'] },
      de: { name: 'São Paulo', tradeFlow: 'Skalierung', sectors: ['AgriTech', 'Logistikplattformen'] },
      ko: { name: '상파울루', tradeFlow: '스케일링', sectors: ['농업 기술', '물류 플랫폼'] },
      ja: { name: 'サンパウロ', tradeFlow: '規模拡大中', sectors: ['アグリテック', '物流プラットフォーム'] },
      ru: { name: 'Сан-Паулу', tradeFlow: 'Масштабирование', sectors: ['Агротехнологии', 'Логистические платформы'] },
      zh: { name: '圣保罗', tradeFlow: '规模裂变', sectors: ['农业科技', '智慧物流平台'] },
      ar: { name: 'ساو باولو', tradeFlow: 'توسع', sectors: ['التكنولوجيا الزراعية', 'منصات اللوجستيات'] }
    }
  };
  return translations[hub.id]?.[lang] || translations[hub.id]?.[ 'en' ];
};

const corridorTemplates: Record<LanguageCode, string> = {
  en: "{name} → India Corridor",
  es: "Corredor {name} → India",
  fr: "Couloir {name} → Inde",
  de: "Korridor {name} → Indien",
  ko: "{name} → 인도 회랑",
  ja: "{name} → インド回廊",
  ru: "Коридор {name} → Индия",
  zh: "{name} → 印度商业走廊",
  ar: "{name} ← ممر الهند التجاري",
};

export function getGlobeLabels(language: LanguageCode): Record<string, string> {
  return globeLabels[language] || globeLabels.en;
}

export function formatCorridorTitle(name: string, language: LanguageCode): string {
  const template = corridorTemplates[language] || corridorTemplates.en;
  return template.replace("{name}", name);
}

export { globalHubs, indiaHubs, getLocalizedIndiaHub, getLocalizedGlobalHub };
export type { GlobalHub, IndiaHub };
