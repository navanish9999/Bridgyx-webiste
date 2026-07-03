import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Shield, 
  Zap 
} from 'lucide-react';
import * as THREE from 'three';
import { useLanguage } from '../LanguageContext';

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

// Utility to convert Lat/Lng to 3D Cartesian coordinates on a sphere
const convertLatLngToVector3 = (lat: number, lng: number, radius: number): THREE.Vector3 => {
  const latRad = (lat * Math.PI) / 180;
  const lonRad = (lng * Math.PI) / 180;

  const x = radius * Math.cos(latRad) * Math.sin(lonRad);
  const y = radius * Math.sin(latRad);
  const z = radius * Math.cos(latRad) * Math.cos(lonRad);

  return new THREE.Vector3(x, y, z);
};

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

export default function NetworkGlobe() {
  const { language } = useLanguage();
  // Navigation & interaction states
  const [activeGlobal, setActiveGlobal] = useState<GlobalHub | null>(null);
  const [activeIndia, setActiveIndia] = useState<IndiaHub | null>(null);
  const [hoveredHub, setHoveredHub] = useState<{ name: string; type: 'global' | 'india' } | null>(null);
  const [tooltipPos, setTooltipPos] = useState({ x: 0, y: 0 });

  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const activeGlobalIdRef = useRef<string | null>(null);
  const activeIndiaIdRef = useRef<string | null>(null);

  // WebGL animation interaction references
  const targetRotationYRef = useRef<number>(1.6);
  const targetRotationXRef = useRef<number>(0.25);
  const targetZoomRef = useRef<number>(11);
  const isAutoSpinRef = useRef<boolean>(true);

  // Sync state refs for real-time WebGL access
  useEffect(() => {
    activeGlobalIdRef.current = activeGlobal?.id || null;
  }, [activeGlobal]);

  useEffect(() => {
    activeIndiaIdRef.current = activeIndia?.id || null;
  }, [activeIndia]);

  useEffect(() => {
    if (!containerRef.current || !canvasRef.current) return;

    const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
    const width = containerRef.current.clientWidth;
    const height = containerRef.current.clientHeight;

    // WebGL Renderer with optimized settings
    const renderer = new THREE.WebGLRenderer({
      canvas: canvasRef.current,
      alpha: true,
      antialias: !isMobile,
      powerPreference: 'high-performance'
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(isMobile ? Math.min(window.devicePixelRatio, 1.25) : Math.min(window.devicePixelRatio, 2));

    const scene = new THREE.Scene();

    // Camera setup
    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
    camera.position.set(0, 3, targetZoomRef.current);
    camera.lookAt(0, 0, 0);

    // Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.0);
    scene.add(ambientLight);

    const dirLight1 = new THREE.DirectionalLight(0xffffff, 0.8);
    dirLight1.position.set(5, 10, 7);
    scene.add(dirLight1);

    const dirLight2 = new THREE.DirectionalLight(0x4a90d9, 0.5);
    dirLight2.position.set(-5, -5, -5);
    scene.add(dirLight2);

    // Main rotating globe group
    const globeGroup = new THREE.Group();
    scene.add(globeGroup);

    // Initialize rotation orientation
    globeGroup.rotation.x = targetRotationXRef.current;
    globeGroup.rotation.y = targetRotationYRef.current;

    const sphereRadius = 3.6;

    // Ocean sphere with dark ocean color (#1a2744)
    const sphereGeom = new THREE.SphereGeometry(sphereRadius, isMobile ? 32 : 64, isMobile ? 32 : 64);
    const sphereMat = new THREE.MeshPhongMaterial({
      color: 0x1a2744,
      transparent: false,
      shininess: 40,
      specular: 0x2e4272
    });
    const sphereMesh = new THREE.Mesh(sphereGeom, sphereMat);
    globeGroup.add(sphereMesh);

    // Soft glowing atmosphere helper
    const atmosphereGeom = new THREE.SphereGeometry(sphereRadius * 1.015, 32, 32);
    const atmosphereMat = new THREE.MeshBasicMaterial({
      color: 0x4a90d9,
      transparent: true,
      opacity: 0.08,
      side: THREE.BackSide
    });
    const atmosphereMesh = new THREE.Mesh(atmosphereGeom, atmosphereMat);
    globeGroup.add(atmosphereMesh);

    // --- GEOJSON COUNTRY BORDERS LOADER ---
    const bordersGroup = new THREE.Group();
    globeGroup.add(bordersGroup);

    const borderMaterial = new THREE.LineBasicMaterial({
      color: 0xDFBE5D, // Brighter gold country borders
      transparent: true,
      opacity: 0.88,
      linewidth: 1.2
    });

    const borderGeometriesToDispose: THREE.BufferGeometry[] = [];

    // Fetch and draw GeoJSON borders dynamically
    fetch('https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_50m_admin_0_countries.geojson')
      .then(response => {
        if (!response.ok) throw new Error('Failed to load GeoJSON');
        return response.json();
      })
      .then(geojson => {
        geojson.features.forEach((feature: any) => {
          const { geometry } = feature;
          if (!geometry) return;

          const drawRing = (coordinates: number[][]) => {
            const points: THREE.Vector3[] = [];
            coordinates.forEach(([lng, lat]) => {
              // Convert coordinate points to vector positions slightly offset from sea level to avoid z-fighting
              const position = convertLatLngToVector3(lat, lng, sphereRadius + 0.015);
              points.push(position);
            });

            if (points.length < 2) return;
            const geom = new THREE.BufferGeometry().setFromPoints(points);
            borderGeometriesToDispose.push(geom);
            const line = new THREE.Line(geom, borderMaterial);
            bordersGroup.add(line);
          };

          if (geometry.type === 'Polygon') {
            geometry.coordinates.forEach((ring: number[][]) => {
              drawRing(ring);
            });
          } else if (geometry.type === 'MultiPolygon') {
            geometry.coordinates.forEach((polygon: number[][][]) => {
              polygon.forEach((ring: number[][]) => {
                drawRing(ring);
              });
            });
          }
        });
      })
      .catch(error => {
        console.error('GeoJSON Border Load Error:', error);
        // Resilient Fallback: Simple beautiful elegant coordinate grid lines on failure
        const fallbackGeom = new THREE.BufferGeometry();
        const positions: number[] = [];
        for (let lat = -80; lat <= 80; lat += 10) {
          for (let lng = -180; lng <= 180; lng += 5) {
            const pos = convertLatLngToVector3(lat, lng, sphereRadius + 0.01);
            positions.push(pos.x, pos.y, pos.z);
          }
        }
        fallbackGeom.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
        const fallbackMat = new THREE.PointsMaterial({ color: 0xC9A84C, size: 0.02, transparent: true, opacity: 0.4 });
        const fallbackDots = new THREE.Points(fallbackGeom, fallbackMat);
        bordersGroup.add(fallbackDots);
        borderGeometriesToDispose.push(fallbackGeom);
      });

    // --- MARKERS GENERATION ---
    interface InteractiveMesh {
      hubId: string;
      mesh: THREE.Mesh;
      type: 'global' | 'india';
      name: string;
    }
    const interactiveMeshes: InteractiveMesh[] = [];

    // 1. Global Hubs (Gold Diamond ◆ Shape -> THREE.OctahedronGeometry)
    globalHubs.forEach((hub) => {
      const pos = convertLatLngToVector3(hub.lat, hub.lng, sphereRadius + 0.05);
      
      const geom = new THREE.OctahedronGeometry(0.12, 0); // Octahedron is a perfect 3D Diamond
      const mat = new THREE.MeshPhongMaterial({
        color: 0xC9A84C, // Gold Accent
        transparent: true,
        opacity: 0.9,
        shininess: 80,
        emissive: 0x4d3910
      });
      const mesh = new THREE.Mesh(geom, mat);
      mesh.position.copy(pos);
      // Align the diamond to stand upright
      mesh.rotation.set(Math.random() * 0.1, Math.random() * 0.1, Math.random() * 0.1);
      mesh.userData = { hubId: hub.id, type: 'global', name: hub.name };
      
      globeGroup.add(mesh);
      interactiveMeshes.push({ hubId: hub.id, mesh, type: 'global', name: hub.name });

      // Add elegant gold pulse ring
      const ringGeom = new THREE.RingGeometry(0.14, 0.22, 16);
      ringGeom.lookAt(pos);
      const ringMat = new THREE.MeshBasicMaterial({
        color: 0xC9A84C,
        transparent: true,
        opacity: 0.35,
        side: THREE.DoubleSide
      });
      const ringMesh = new THREE.Mesh(ringGeom, ringMat);
      ringMesh.position.copy(pos.clone().multiplyScalar(1.002));
      globeGroup.add(ringMesh);
      
      mesh.userData.ring = ringMesh;
    });

    // 2. India Hubs (Blue Circle ● Shape -> THREE.SphereGeometry)
    indiaHubs.forEach((hub) => {
      const pos = convertLatLngToVector3(hub.lat, hub.lng, sphereRadius + 0.05);

      const isMumbai = hub.id === 'mumbai';
      const geom = new THREE.SphereGeometry(isMumbai ? 0.11 : 0.08, 16, 16);
      const mat = new THREE.MeshPhongMaterial({
        color: 0x4A90D9, // Blue Accent
        transparent: true,
        opacity: 0.95,
        shininess: 80,
        emissive: 0x112b4d
      });
      const mesh = new THREE.Mesh(geom, mat);
      mesh.position.copy(pos);
      mesh.userData = { hubId: hub.id, type: 'india', name: hub.name };

      globeGroup.add(mesh);
      interactiveMeshes.push({ hubId: hub.id, mesh, type: 'india', name: hub.name });

      // Add glowing blue pulse ring
      const ringGeom = new THREE.RingGeometry(isMumbai ? 0.16 : 0.12, isMumbai ? 0.28 : 0.2, 16);
      ringGeom.lookAt(pos);
      const ringMat = new THREE.MeshBasicMaterial({
        color: 0x4A90D9,
        transparent: true,
        opacity: 0.45,
        side: THREE.DoubleSide
      });
      const ringMesh = new THREE.Mesh(ringGeom, ringMat);
      ringMesh.position.copy(pos.clone().multiplyScalar(1.002));
      globeGroup.add(ringMesh);

      mesh.userData.ring = ringMesh;
    });

    // --- CORRIDOR & NETWORK CONNECTION ARCS ---
    // Central Anchor: Delhi Office (lat: 28.6139, lng: 77.2090)
    const delhiPos = convertLatLngToVector3(28.6139, 77.2090, sphereRadius + 0.05);
    const mumbaiPos = convertLatLngToVector3(19.0760, 72.8777, sphereRadius + 0.05);
    const connectionLines: { hubId: string; material: THREE.LineBasicMaterial; type: 'global' | 'india' }[] = [];
 
    interface ArcTracer {
      curve: THREE.QuadraticBezierCurve3;
      mesh: THREE.Mesh;
      progress: number;
      speed: number;
    }
    const tracers: ArcTracer[] = [];
 
    // International Arcs (Global Hubs -> Delhi Anchor)
    globalHubs.forEach((hub) => {
      const startPos = convertLatLngToVector3(hub.lat, hub.lng, sphereRadius + 0.05);
      const endPos = delhiPos.clone();
 
      // Calculate a highly vaulted 3D great-circle arc
      const dist = startPos.distanceTo(endPos);
      const midPoint = new THREE.Vector3().addVectors(startPos, endPos).normalize();
      const vaultFactor = 1.0 + (dist * 0.12); // Vault proportional to geodesic distance
      midPoint.multiplyScalar(sphereRadius * vaultFactor);
 
      const curve = new THREE.QuadraticBezierCurve3(startPos, midPoint, endPos);
      const curvePoints = curve.getPoints(isMobile ? 24 : 48);
      const curveGeom = new THREE.BufferGeometry().setFromPoints(curvePoints);
 
      const curveMat = new THREE.LineBasicMaterial({
        color: 0xC9A84C, // Gold pathways
        transparent: true,
        opacity: 0.5, // requested opacity 0.5
        linewidth: 1.2
      });
      const curveLine = new THREE.Line(curveGeom, curveMat);
      globeGroup.add(curveLine);
      connectionLines.push({ hubId: hub.id, material: curveMat, type: 'global' });
 
      // Create a stream of 3 pulsing data/tracer nodes along each arc with staggered timing
      for (let i = 0; i < 3; i++) {
        const tracerGeom = new THREE.SphereGeometry(0.04, 8, 8);
        const tracerMat = new THREE.MeshBasicMaterial({
          color: 0xC9A84C,
          transparent: true,
          opacity: 0.9
        });
        const tracerMesh = new THREE.Mesh(tracerGeom, tracerMat);
        tracerMesh.position.copy(startPos);
        globeGroup.add(tracerMesh);
 
        tracers.push({
          curve,
          mesh: tracerMesh,
          progress: (0.33 * i) + Math.random() * 0.12, // staggered phases
          speed: 0.003 + Math.random() * 0.003
        });
      }
    });
 
    // Domestic Arcs (Mumbai HQ -> Delhi, Bengaluru, Chennai, Hyderabad)
    indiaHubs.forEach((hub) => {
      if (hub.id === 'mumbai') return; // skip self-connection
 
      const startPos = mumbaiPos.clone();
      const endPos = convertLatLngToVector3(hub.lat, hub.lng, sphereRadius + 0.05);
 
      const dist = startPos.distanceTo(endPos);
      const midPoint = new THREE.Vector3().addVectors(startPos, endPos).normalize();
      const vaultFactor = 1.0 + (dist * 0.08); // lower vault for domestic/regional paths
      midPoint.multiplyScalar(sphereRadius * vaultFactor);
 
      const curve = new THREE.QuadraticBezierCurve3(startPos, midPoint, endPos);
      const curvePoints = curve.getPoints(18);
      const curveGeom = new THREE.BufferGeometry().setFromPoints(curvePoints);
 
      const curveMat = new THREE.LineBasicMaterial({
        color: 0x4A90D9, // Blue regional pathways
        transparent: true,
        opacity: 0.4,
        linewidth: 1.0
      });
      const curveLine = new THREE.Line(curveGeom, curveMat);
      globeGroup.add(curveLine);
      connectionLines.push({ hubId: hub.id, material: curveMat, type: 'india' });
 
      // Create a stream of 2 pulsing nodes along each domestic arc
      for (let i = 0; i < 2; i++) {
        const tracerGeom = new THREE.SphereGeometry(0.03, 6, 6);
        const tracerMat = new THREE.MeshBasicMaterial({
          color: 0x4A90D9,
          transparent: true,
          opacity: 0.85
        });
        const tracerMesh = new THREE.Mesh(tracerGeom, tracerMat);
        tracerMesh.position.copy(startPos);
        globeGroup.add(tracerMesh);
 
        tracers.push({
          curve,
          mesh: tracerMesh,
          progress: (0.5 * i) + Math.random() * 0.1, // staggered phases
          speed: 0.006 + Math.random() * 0.004
        });
      }
    });

    // --- RAYCASTING, HOVER TOOLTIP, AND MANUAL GESTURE ROTATION ---
    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();
    let isMouseOverCanvas = false;

    let isDragging = false;
    let previousCoords = { x: 0, y: 0 };
    let dragDistance = 0;
    
    let kineticVelocityY = 0;
    let kineticVelocityX = 0;

    let initialTouchDistance = 0;
    const getTouchDistance = (touches: TouchList) => {
      const dx = touches[0].clientX - touches[1].clientX;
      const dy = touches[0].clientY - touches[1].clientY;
      return Math.sqrt(dx * dx + dy * dy);
    };

    const getEventCoords = (e: MouseEvent | TouchEvent) => {
      if ('touches' in e) {
        if (e.touches.length > 0) {
          return { x: e.touches[0].clientX, y: e.touches[0].clientY };
        } else if (e.changedTouches.length > 0) {
          return { x: e.changedTouches[0].clientX, y: e.changedTouches[0].clientY };
        }
      }
      return { x: (e as MouseEvent).clientX, y: (e as MouseEvent).clientY };
    };

    const handlePointerDown = (e: MouseEvent | TouchEvent) => {
      if ('touches' in e && e.touches.length === 2) {
        initialTouchDistance = getTouchDistance(e.touches);
        return;
      }
      const coords = getEventCoords(e);
      isDragging = true;
      previousCoords = { ...coords };
      dragDistance = 0;
      isMouseOverCanvas = true;
    };

    const handlePointerMove = (e: MouseEvent | TouchEvent) => {
      if ('touches' in e && e.touches.length === 2) {
        const currentDistance = getTouchDistance(e.touches);
        if (initialTouchDistance > 0) {
          const deltaDistance = currentDistance - initialTouchDistance;
          // Zoom in if pinch is widening (deltaDistance > 0), zoom out if pinch is narrowing
          const zoomFactor = -deltaDistance * 0.015;
          targetZoomRef.current = Math.max(5.5, Math.min(16.5, targetZoomRef.current + zoomFactor));
          initialTouchDistance = currentDistance;
        }
        if (e.cancelable) e.preventDefault();
        return;
      }

      const coords = getEventCoords(e);
      const rect = renderer.domElement.getBoundingClientRect();

      // Normalize coordinates for raycasting
      mouse.x = ((coords.x - rect.left) / rect.width) * 2 - 1;
      mouse.y = -((coords.y - rect.top) / rect.height) * 2 + 1;
      isMouseOverCanvas = true;

      // Update Tooltip Client Location
      setTooltipPos({
        x: coords.x - rect.left,
        y: coords.y - rect.top
      });

      if (isDragging) {
        const dX = coords.x - previousCoords.x;
        const dY = coords.y - previousCoords.y;

        dragDistance += Math.abs(dX) + Math.abs(dY);

        // Adjust target rotations
        targetRotationYRef.current += dX * 0.0055;
        targetRotationXRef.current += dY * 0.0055;
        targetRotationXRef.current = Math.max(-1.2, Math.min(1.2, targetRotationXRef.current));

        kineticVelocityY = dX * 0.0015;
        kineticVelocityX = dY * 0.0015;

        previousCoords = { ...coords };

        if (e.cancelable) {
          e.preventDefault();
        }
      }
    };

    const handlePointerUp = (e: MouseEvent | TouchEvent) => {
      if ('touches' in e && e.touches.length === 2) {
        initialTouchDistance = 0;
        return;
      }
      if (!isDragging) return;
      isDragging = false;

      // Click threshold check
      if (dragDistance < 8) {
        raycaster.setFromCamera(mouse, camera);
        const intersections = raycaster.intersectObjects(interactiveMeshes.map(h => h.mesh));
        if (intersections.length > 0) {
          const hitMesh = intersections[0].object as THREE.Mesh;
          const { hubId, type } = hitMesh.userData;

          if (type === 'global') {
            const match = globalHubs.find(h => h.id === hubId);
            if (match) {
              setActiveGlobal(prev => prev?.id === match.id ? null : match);
              setActiveIndia(null);
            }
          } else if (type === 'india') {
            const match = indiaHubs.find(h => h.id === hubId);
            if (match) {
              setActiveIndia(prev => prev?.id === match.id ? null : match);
              setActiveGlobal(null);
            }
          }
        }
      }
    };

    const handlePointerLeave = () => {
      isDragging = false;
      isMouseOverCanvas = false;
      setHoveredHub(null);
    };

    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();
      // Zoom factor: scrolling up (deltaY < 0) zooms in (decreases camera.z)
      const zoomFactor = e.deltaY * 0.005;
      targetZoomRef.current = Math.max(5.5, Math.min(16.5, targetZoomRef.current + zoomFactor));
    };

     const el = canvasRef.current;
    el.addEventListener('mousedown', handlePointerDown);
    el.addEventListener('mousemove', handlePointerMove);
    el.addEventListener('mouseup', handlePointerUp);
    el.addEventListener('mouseleave', handlePointerLeave);
    el.addEventListener('wheel', handleWheel, { passive: false });

    el.addEventListener('touchstart', handlePointerDown, { passive: false });
    el.addEventListener('touchmove', handlePointerMove, { passive: false });
    el.addEventListener('touchend', handlePointerUp, { passive: false });
    el.addEventListener('touchcancel', handlePointerUp, { passive: false });


    // --- ANIMATION FRAME LOOP ---
    let animationId: number;
    const clock = new THREE.Clock();
    let pulseTime = 0;

    const tick = () => {
      animationId = requestAnimationFrame(tick);
      const delta = clock.getDelta();
      pulseTime += delta;

      // Handle continuous auto-spin or user gesture momentum decay
      if (!isDragging) {
        if (isAutoSpinRef.current) {
          targetRotationYRef.current += 0.025 * delta;
        }
        kineticVelocityX *= 0.92;
        kineticVelocityY *= 0.92;
        targetRotationYRef.current += kineticVelocityY;
        targetRotationXRef.current += kineticVelocityX;
      }

      // Smooth camera and globe transitions
      globeGroup.rotation.y += (targetRotationYRef.current - globeGroup.rotation.y) * 0.12;
      globeGroup.rotation.x += (targetRotationXRef.current - globeGroup.rotation.x) * 0.12;
      camera.position.z += (targetZoomRef.current - camera.position.z) * 0.12;

      // Animate flowing tracer dots along pathways
      tracers.forEach(tracer => {
        tracer.progress += tracer.speed;
        if (tracer.progress > 1) tracer.progress = 0;
        const p = tracer.curve.getPointAt(tracer.progress);
        tracer.mesh.position.copy(p);
      });

      // Animate rotating diamond scale slightly for breathing visual depth
      interactiveMeshes.forEach(item => {
        const { type, mesh } = item;
        const isSelected = type === 'global' 
          ? activeGlobalIdRef.current === item.hubId 
          : activeIndiaIdRef.current === item.hubId;
        
        // Spin diamonds slightly over time
        if (type === 'global') {
          mesh.rotation.y += 0.015;
          mesh.rotation.x += 0.005;
        }

        const baseScale = isSelected ? 1.5 : 1.0;
        const scaleFreq = type === 'global' ? 4.0 : 3.0;
        const pulse = 1 + Math.sin(pulseTime * scaleFreq + (item.hubId === 'mumbai' ? 1.5 : 0)) * 0.15;
        mesh.scale.setScalar(baseScale * pulse);

        // Update corresponding ring meshes
        if (mesh.userData.ring) {
          const ringMesh = mesh.userData.ring;
          const rPulse = 1 + (pulseTime * 1.5) % 1.5;
          ringMesh.scale.setScalar(rPulse);
          ringMesh.material.opacity = 0.5 * (1 - (pulseTime * 1.5 % 1.5) / 1.5);
        }
      });

      // Raycast for Hover Tooltips (when mouse is active and not dragging)
      if (isMouseOverCanvas && !isDragging) {
        raycaster.setFromCamera(mouse, camera);
        const hoverIntersects = raycaster.intersectObjects(interactiveMeshes.map(h => h.mesh));
        if (hoverIntersects.length > 0) {
          const hitMesh = hoverIntersects[0].object as THREE.Mesh;
          const { hubId, type, name } = hitMesh.userData;
          setHoveredHub({ name, type });
        } else {
          setHoveredHub(null);
        }
      }

      // Sync Line Highlight strengths based on selections
      connectionLines.forEach((line) => {
        const isGlobalSelected = activeGlobalIdRef.current && activeGlobalIdRef.current === line.hubId;
        const isIndiaSelected = activeIndiaIdRef.current && activeIndiaIdRef.current === line.hubId;
        const isSelected = isGlobalSelected || isIndiaSelected;

        line.material.opacity = isSelected ? 0.9 : 0.25;
        line.material.color.setHex(isSelected 
          ? (line.type === 'global' ? 0xF59E0B : 0x0EA5E9) 
          : (line.type === 'global' ? 0xC9A84C : 0x4A90D9)
        );
      });

      renderer.render(scene, camera);
    };

    tick();

    // Resize Observer
    const ro = new ResizeObserver((entries) => {
      if (!entries.length) return;
      const { width: w, height: h } = entries[0].contentRect;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    });
    ro.observe(containerRef.current);

    // Clean up
    return () => {
      cancelAnimationFrame(animationId);
      ro.disconnect();
      if (el) {
        el.removeEventListener('mousedown', handlePointerDown);
        el.removeEventListener('mousemove', handlePointerMove);
        el.removeEventListener('mouseup', handlePointerUp);
        el.removeEventListener('mouseleave', handlePointerLeave);
        el.removeEventListener('wheel', handleWheel);
        el.removeEventListener('touchstart', handlePointerDown);
        el.removeEventListener('touchmove', handlePointerMove);
        el.removeEventListener('touchend', handlePointerUp);
        el.removeEventListener('touchcancel', handlePointerUp);
      }

      // Geometries & materials disposal
      sphereGeom.dispose();
      sphereMat.dispose();
      atmosphereGeom.dispose();
      atmosphereMat.dispose();
      borderMaterial.dispose();
      
      borderGeometriesToDispose.forEach(geom => geom.dispose());

      interactiveMeshes.forEach(item => {
        item.mesh.geometry.dispose();
        (item.mesh.material as THREE.Material).dispose();
        if (item.mesh.userData.ring) {
          item.mesh.userData.ring.geometry.dispose();
          (item.mesh.userData.ring.material as THREE.Material).dispose();
        }
      });

      tracers.forEach(tracer => {
        tracer.mesh.geometry.dispose();
        (tracer.mesh.material as THREE.Material).dispose();
      });

      connectionLines.forEach(line => {
        line.material.dispose();
      });

      renderer.dispose();
    };
  }, []);

  const localizedGlobal = activeGlobal ? getLocalizedGlobalHub(activeGlobal, language) : null;
  const localizedIndia = activeIndia ? getLocalizedIndiaHub(activeIndia, language) : null;

  let hoveredName = hoveredHub?.name || '';
  if (hoveredHub) {
    if (hoveredHub.type === 'global') {
      const glob = globalHubs.find(h => h.name === hoveredHub.name);
      if (glob) {
        hoveredName = getLocalizedGlobalHub(glob, language).name;
      }
    } else {
      const ind = indiaHubs.find(h => h.name === hoveredHub.name || `${h.name} Office` === hoveredHub.name || `${h.name} HQ` === hoveredHub.name);
      if (ind) {
        hoveredName = getLocalizedIndiaHub(ind, language).name;
      }
    }
  }

  return (
    <div id="dynamic-connection-panel" className="relative w-full max-w-2xl mx-auto bg-white rounded-3xl border border-slate-100 p-6 md:p-8 executive-shadow overflow-hidden">
      
      {/* 3D WebGL Globe Stage Container with deep dark background (#0a0e1a) */}
      <div 
        ref={containerRef}
        id="webgl-globe-stage" 
        className="relative w-full h-[340px] md:h-[420px] bg-[#0a0e1a] rounded-2xl border border-slate-800/80 overflow-hidden cursor-grab active:cursor-grabbing select-none"
        style={{ touchAction: 'none' }}
      >
        {/* Subtle grid background accent */}
        <div className="absolute inset-0 opacity-[0.03]" style={{ 
          backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)', 
          backgroundSize: '24px 24px' 
        }}></div>

        <canvas 
          ref={canvasRef} 
          className="absolute inset-0 w-full h-full"
        />

        {/* --- HOVER TOOLTIP ELEMENT --- */}
        <AnimatePresence>
          {hoveredHub && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.1 }}
              className="absolute pointer-events-none z-30 bg-slate-900/95 backdrop-blur-md text-white border border-slate-700/80 px-2.5 py-1.5 rounded-lg shadow-xl flex items-center gap-1.5"
              style={{ 
                left: tooltipPos.x + 15, 
                top: tooltipPos.y + 15 
              }}
            >
              <span className={`w-2 h-2 rounded-full ${hoveredHub.type === 'global' ? 'bg-[#C9A84C]' : 'bg-[#4A90D9]'}`} />
              <span className="text-[10px] font-mono tracking-wider font-semibold uppercase">{hoveredName}</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* --- DETAIL INFO PANEL BELOW --- */}
      <div id="globe-detail-card" className="mt-4 min-h-[90px] relative">
        <AnimatePresence mode="wait">
          {activeGlobal ? (
            <motion.div
              key={activeGlobal.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="bg-slate-900 text-white rounded-2xl p-5 border border-[#C9A84C]/20 shadow-lg relative overflow-hidden text-left"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#C9A84C]/10 rounded-full blur-xl pointer-events-none"></div>
              
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                <div>
                  <div className="flex items-center gap-x-2">
                    <span className="text-[#C9A84C] text-[10px] font-bold tracking-wider uppercase">
                      {globeLabels[language]?.intlMarket || globeLabels['en'].intlMarket}
                    </span>
                    <span className="px-2 py-0.5 bg-white/10 text-white text-[9px] font-mono tracking-widest rounded uppercase">
                      {localizedGlobal?.tradeFlow}
                    </span>
                  </div>
                  <h4 className="font-serif text-lg font-bold tracking-tight text-white mt-1">
                    {language === 'ko' ? `${localizedGlobal?.name} → 인도 회랑` :
                     language === 'ja' ? `${localizedGlobal?.name} → インド回廊` :
                     language === 'zh' ? `${localizedGlobal?.name} → 印度商业走廊` :
                     language === 'ar' ? `${localizedGlobal?.name} ← ممر الهند التجاري` :
                     language === 'es' ? `Corredor ${localizedGlobal?.name} → India` :
                     language === 'fr' ? `Couloir ${localizedGlobal?.name} → Inde` :
                     language === 'de' ? `Korridor ${localizedGlobal?.name} → Indien` :
                     language === 'ru' ? `Коридор ${localizedGlobal?.name} → Индия` :
                     `${localizedGlobal?.name} → India Corridor`}
                  </h4>
                </div>
                <div className="text-left md:text-right flex items-center md:flex-col gap-x-3 md:gap-x-0">
                  <span className="text-slate-400 text-[10px] font-bold uppercase tracking-wider">
                    {globeLabels[language]?.activeInit || globeLabels['en'].activeInit}
                  </span>
                  <span className="text-base font-mono font-bold text-[#C9A84C] mt-0.5 flex items-center gap-x-1">
                    <Zap className="w-3.5 h-3.5" /> {activeGlobal.activeInitiatives}
                  </span>
                </div>
              </div>

              <div className="mt-3 pt-3 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-300">
                <div>
                  <span className="font-semibold block text-slate-400 mb-1 uppercase tracking-wider text-[9px]">
                    {globeLabels[language]?.targetSectors || globeLabels['en'].targetSectors}
                  </span>
                  <div className="flex flex-wrap gap-1">
                    {localizedGlobal?.sectors.map((sec, i) => (
                      <span key={i} className="px-2 py-0.5 bg-white/5 rounded text-[10px] font-medium text-slate-200">
                        {sec}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <span className="font-semibold block text-slate-400 mb-1 uppercase tracking-wider text-[9px]">
                    {globeLabels[language]?.entryRoute || globeLabels['en'].entryRoute}
                  </span>
                  <span className="text-slate-200 leading-relaxed block text-[11px]">
                    {globeLabels[language]?.entryRouteDesc || globeLabels['en'].entryRouteDesc}
                  </span>
                </div>
              </div>
            </motion.div>
          ) : activeIndia ? (
            <motion.div
              key={activeIndia.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="bg-slate-900 text-white rounded-2xl p-5 border border-[#4A90D9]/20 shadow-lg relative overflow-hidden text-left"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#4A90D9]/10 rounded-full blur-xl pointer-events-none"></div>
              
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                <div>
                  <div className="flex items-center gap-x-2">
                    <span className="text-[#4A90D9] text-[10px] font-bold tracking-wider uppercase">
                      {globeLabels[language]?.localFootprint || globeLabels['en'].localFootprint}
                    </span>
                    <span className="px-2 py-0.5 bg-[#4A90D9]/20 text-sky-200 text-[9px] font-mono tracking-widest rounded uppercase">
                      {globeLabels[language]?.activeHub || globeLabels['en'].activeHub}
                    </span>
                  </div>
                  <h4 className="font-serif text-lg font-bold tracking-tight text-white mt-1">
                    BRIDGYX {localizedIndia?.name}
                  </h4>
                </div>
                <div className="text-left md:text-right flex items-center md:flex-col gap-x-3 md:gap-x-0">
                  <span className="text-slate-400 text-[10px] font-bold uppercase tracking-wider">
                    {globeLabels[language]?.unitFunction || globeLabels['en'].unitFunction}
                  </span>
                  <span className="text-xs font-mono font-bold text-[#4A90D9] mt-0.5 flex items-center gap-x-1">
                    <Shield className="w-3.5 h-3.5 text-[#4A90D9]" /> {localizedIndia?.role}
                  </span>
                </div>
              </div>

              <div className="mt-3 pt-3 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-300">
                <div>
                  <span className="font-semibold block text-slate-400 mb-1 uppercase tracking-wider text-[9px]">
                    {globeLabels[language]?.focusSectors || globeLabels['en'].focusSectors}
                  </span>
                  <div className="flex flex-wrap gap-1">
                    {localizedIndia?.sectors.map((sec, i) => (
                      <span key={i} className="px-2 py-0.5 bg-[#4A90D9]/10 rounded text-[10px] font-medium text-sky-300">
                        {sec}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <span className="font-semibold block text-slate-400 mb-1 uppercase tracking-wider text-[9px]">
                    {globeLabels[language]?.regionalDetails || globeLabels['en'].regionalDetails}
                  </span>
                  <span className="text-slate-200 leading-relaxed block text-[11px]">
                    {localizedIndia?.details}
                  </span>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="default"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="bg-slate-50 rounded-2xl p-5 border border-slate-100 flex items-center gap-x-4 text-left"
            >
              <div className="w-10 h-10 bg-amber-50 rounded-full flex items-center justify-center flex-shrink-0 text-amber-500">
                <Shield className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-sans text-xs font-bold text-navy-900 uppercase tracking-wider">
                  {globeLabels[language]?.defaultTitle || globeLabels['en'].defaultTitle}
                </h4>
                <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                  {globeLabels[language]?.defaultDesc || globeLabels['en'].defaultDesc}
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
