import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Building, Compass, Handshake, Plane, Trophy, Sparkles, Activity } from 'lucide-react';
import { useLanguage } from '../LanguageContext';

interface MiceEcosystemProps {
  onContactClick: () => void;
}

interface LocalizedMiceCategory {
  id: string;
  title: string;
  subtitle: string;
  items: string[];
}

const getLocalizedMiceCategories = (lang: string): LocalizedMiceCategory[] => {
  const data: Record<string, LocalizedMiceCategory[]> = {
    en: [
      {
        id: 'meetings',
        title: 'Meetings',
        subtitle: 'B2B & G2G Introductions',
        items: ['Qualified Buyer Meetings', 'Distributor Matchmaking', 'Government & Regulatory Meetings', 'Strategic Investor Introductions', 'Industry Association Forums']
      },
      {
        id: 'incentives',
        title: 'Incentives',
        subtitle: 'Curated Delegations',
        items: ['Hosted Buyer Programs', 'Delegation Field Visits', 'Market Exploration Missions', 'Executive Fact-Finding Tours', 'Inbound Trade Missions']
      },
      {
        id: 'conferences',
        title: 'Conferences',
        subtitle: 'Industry Leadership',
        items: ['Executive Leadership Forums', 'Industry-Specific Symposia', 'Bilateral Trade Summits', 'Technical Knowledge Exchanges', 'Product Launch Conferences']
      },
      {
        id: 'exhibitions',
        title: 'Exhibitions',
        subtitle: 'High-Impact Showcases',
        items: ['National Pavilions Design & Setup', 'Bespoke Product Showcases', 'Trade Show Representation', 'Interactive Live Demonstrations', 'Pre-Scheduled Business Matching']
      },
      {
        id: 'beyond',
        title: 'Beyond MICE',
        subtitle: 'Post-Event Conversion',
        items: ['Relentless Commercial Negotiation', 'On-Ground Distributor Management', 'Local Follow-Up and Relationship Nurturing', 'Continuous Market Expansion', 'Active Representation']
      }
    ],
    es: [
      {
        id: 'meetings',
        title: 'Reuniones',
        subtitle: 'Introducciones B2B y G2G',
        items: ['Reuniones de Compradores Calificados', 'Emparejamiento de Distribuidores', 'Reuniones Gubernamentales y Regulatorias', 'Introducciones de Inversores Estratégicos', 'Foros de Asociaciones Industriales']
      },
      {
        id: 'incentives',
        title: 'Incentivos',
        subtitle: 'Delegaciones Curadas',
        items: ['Programas de Compradores Invitados', 'Visitas de Campo de Delegaciones', 'Misiones de Exploración de Mercado', 'Tours de Investigación Ejecutivos', 'Misiones Comerciales Entrantes']
      },
      {
        id: 'conferences',
        title: 'Conferencias',
        subtitle: 'Liderazgo de la Industria',
        items: ['Foros de Liderazgo Ejecutivo', 'Simposios Específicos de la Industria', 'Cumbres Comerciales Bilaterales', 'Intercambios de Conocimiento Técnico', 'Conferencias de Lanzamiento de Productos']
      },
      {
        id: 'exhibitions',
        title: 'Exhibiciones',
        subtitle: 'Vitrinas de Alto Impacto',
        items: ['Diseño y Montaje de Pabellones Nacionales', 'Vitrinas de Productos a Medida', 'Representación en Ferias Comerciales', 'Demostraciones Interactivas en Vivo', 'Emparejamiento Comercial Preprogramado']
      },
      {
        id: 'beyond',
        title: 'Más allá de MICE',
        subtitle: 'Conversión Post-Evento',
        items: ['Negociación Comercial Implacable', 'Gestión de Distribuidores en el Terreno', 'Seguimiento Local y Cultivo de Relaciones', 'Expansión Continua del Mercado', 'Representación Activa']
      }
    ],
    fr: [
      {
        id: 'meetings',
        title: 'Réunions',
        subtitle: 'Introductions B2B & G2G',
        items: ['Rencontres d\'Acheteurs Qualifiés', 'Mise en Relation de Distributeurs', 'Réunions Gouvernementales & Réglementaires', 'Introductions d\'Investisseurs Stratégiques', 'Forums d\'Associations Professionnelles']
      },
      {
        id: 'incentives',
        title: 'Incentives',
        subtitle: 'Délégations sur Mesure',
        items: ['Programmes d\'Acheteurs Invités', 'Visites de Terrain pour Délégations', 'Missions d\'Exploration de Marché', 'Voyages d\'Études pour Cadres', 'Missions Commerciales Entrantes']
      },
      {
        id: 'conferences',
        title: 'Conférences',
        subtitle: 'Leadership Sectoriel',
        items: ['Forums de Direction Exécutive', 'Symposiums Spécifiques au Secteur', 'Sommets Commerciaux Bilatéraux', 'Échanges de Connaissances Techniques', 'Conférences de Lancement de Produits']
      },
      {
        id: 'exhibitions',
        title: 'Expositions',
        subtitle: 'Vitrines à Fort Impact',
        items: ['Conception & Installation de Pavillons Nationaux', 'Présentations de Produits sur Mesure', 'Représentation sur les Salons Professionnels', 'Démonstrations Interactives en Direct', 'Mise en Relation d\'Affaires Pré-programmée']
      },
      {
        id: 'beyond',
        title: 'Au-delà du MICE',
        subtitle: 'Conversion Post-Événement',
        items: ['Négociation Commerciale Rigoureuse', 'Gestion des Distributeurs sur le Terrain', 'Suivi Local & Consolidation des Relations', 'Expansion Continue du Marché', 'Représentation Commerciale Active']
      }
    ],
    de: [
      {
        id: 'meetings',
        title: 'Meetings',
        subtitle: 'B2B- und G2G-Einführungen',
        items: ['Qualifizierte Einkäufertreffen', 'Händler-Matchmaking', 'Regierungs- & Regulierungsgespräche', 'Einführungen strategischer Investoren', 'Foren von Industrieverbänden']
      },
      {
        id: 'incentives',
        title: 'Incentives',
        subtitle: 'Kuratierte Delegationen',
        items: ['Hosted Buyer-Programme', 'Feldbegehungen für Delegationen', 'Markterkundungsmissionen', 'Fact-Finding-Touren für Führungskräfte', 'Eingehende Handelsmissionen']
      },
      {
        id: 'conferences',
        title: 'Konferenzen',
        subtitle: 'Branchenführerschaft',
        items: ['Executive Leadership Foren', 'Branchenspezifische Symposien', 'Bilaterale Handelsgipfel', 'Technischer Wissensaustausch', 'Konferenzen zur Produkteinführung']
      },
      {
        id: 'exhibitions',
        title: 'Ausstellungen',
        subtitle: 'Präsentationen mit hoher Wirkung',
        items: ['Design & Aufbau nationaler Pavillons', 'Maßgeschneiderte Produktpräsentationen', 'Vertretung auf Fachmessen', 'Interaktive Live-Demonstrationen', 'Vorbereitetes Business Matching']
      },
      {
        id: 'beyond',
        title: 'Über MICE hinaus',
        subtitle: 'Nachbereitung & Konvertierung',
        items: ['Unerbittliche kommerzielle Verhandlungen', 'Händlermanagement vor Ort', 'Lokale Nachbereitung & Beziehungspflege', 'Kontinuierliche Marktexpansion', 'Aktive Vertretung vor Ort']
      }
    ],
    ko: [
      {
        id: 'meetings',
        title: 'Meetings (미팅)',
        subtitle: 'B2B 및 G2G 공식 매칭',
        items: ['검증된 바이어 일대일 미팅', '권역별 총판 및 유통사 매칭', '정부 부처 및 인허가 유관 기관 미팅', '전략적 투자자(LP) 매칭', '현지 산업 협회 교류회 포럼']
      },
      {
        id: 'incentives',
        title: 'Incentives (포상 프로그램)',
        subtitle: '맞춤형 비즈니스 대표단',
        items: ['해외 초청 바이어 호스팅 프로그램', '제조 및 유통 시설 현장 실사', '인도 현지 시장 공동 개척 미션', '임원진 실무 시장 조사 투어', '인도 경제 협력단 유치 교류회']
      },
      {
        id: 'conferences',
        title: 'Conferences (컨퍼런스)',
        subtitle: '산업 리더십 강화',
        items: ['의사결정권자 최고 경영자 포럼', '산업별 특화 학술 학회 심포지엄', '양국 간 경제 비즈니스 서밋', '한-인도 기술 교류 학술 세미나', '신제품 대형 론칭 발표회']
      },
      {
        id: 'exhibitions',
        title: 'Exhibitions (전시회)',
        subtitle: '고영향력 비즈니스 쇼케이스',
        items: ['국가관 디자인 기획 및 부스 설치', '고객사 맞춤형 독립 쇼케이스', '해외 유명 전시회 대리 부스 운영', '바이어 대상 현장 라이브 시연', '사전 예약 비즈니스 매칭 시스템']
      },
      {
        id: 'beyond',
        title: 'Beyond MICE (포스트 이벤트)',
        subtitle: '행사 후 지속 계약 전환',
        items: ['강력하고 집요한 상업 계약 협상', '인도 온그라운드 총판 유통망 정비', '밀착 현지 후속 대외 관계 유지', '지속적인 권역 확장 비즈니스 연계', '고객사 브랜드 현지 상시 상업 대리']
      }
    ],
    ja: [
      {
        id: 'meetings',
        title: 'Meetings（ミーティング）',
        subtitle: 'B2B & G2G の直接調整',
        items: ['選定バイヤーとの実商談', '最有力販売総代理店とのマッチング', '政府機関・薬事当局との面談調整', '戦略的投資家の紹介交渉', '現地主要業界団体フォーラム']
      },
      {
        id: 'incentives',
        title: 'Incentives（インセンティブ）',
        subtitle: 'ビジネス代表団の招集・設計',
        items: ['バイヤー招待ホスティング計画', 'ディストリビューター現地実地監査', 'インド市場開拓の企業ミッション', '幹部実態調査・ファクトファインディング', '現地バイヤー誘致型ミッション']
      },
      {
        id: 'conferences',
        title: 'Conferences（国際会議）',
        subtitle: 'リーダーシップの確立',
        items: ['経営最高責任者・エグゼクティブフォーラム', '専門特化型の学術シンポジウム', '二国間ビジネス貿易サミット', '技術ノウハウ移転・技術セミナー', '新製品ローンチ・発表展示カンファレンス']
      },
      {
        id: 'exhibitions',
        title: 'Exhibitions（展示会）',
        subtitle: '成約に直結するショーケース',
        items: ['国別パビリオンの設計・設営', '個別特設製品ショールーム', 'インド主要展示会における大行ブース', '意思決定者向け実演デモンストレーション', '事前予約制ビジネスマッチング']
      },
      {
        id: 'beyond',
        title: 'Beyond MICE（アフターMICE）',
        subtitle: 'イベント後の成約パイプライン',
        items: ['厳格な商業契約の締結交渉', 'オングランドにおける代理店マネジメント', 'ローカルの継続フォローと信頼構築', '地方都市への定常販売網拡大', '常時稼働の実務代理大行']
      }
    ],
    ru: [
      {
        id: 'meetings',
        title: 'Встречи (Meetings)',
        subtitle: 'B2B & G2G знакомства',
        items: ['Встречи с квалифицированными покупателями', 'Подбор дистрибьюторов', 'Встречи с государственными органами', 'Представление стратегических инвесторов', 'Форумы отраслевых ассоциаций']
      },
      {
        id: 'incentives',
        title: 'Инсентивы (Incentives)',
        subtitle: 'Курируемые делегации',
        items: ['Программы для приглашенных байеров', 'Посещение объектов делегациями', 'Миссии по изучению рынка', 'Ознакомительные туры для руководства', 'Входящие торговые миссии']
      },
      {
        id: 'conferences',
        title: 'Конференции (Conferences)',
        subtitle: 'Отраслевое лидерство',
        items: ['Форумы для руководителей высшего звена', 'Специализированные симпозиумы', 'Двусторонние торговые саммиты', 'Технический обмен знаниями', 'Конференции по запуску продуктов']
      },
      {
        id: 'exhibitions',
        title: 'Выставки (Exhibitions)',
        subtitle: 'Высокоэффективные показы',
        items: ['Проектирование национальных павильонов', 'Индивидуальные демонстрации товаров', 'Представительство на выставках', 'Интерактивные живые демонстрации', 'Предварительно запланированные встречи']
      },
      {
        id: 'beyond',
        title: 'Вне MICE (Beyond MICE)',
        subtitle: 'Конверсия после встреч',
        items: ['Непрерывные коммерческие переговоры', 'Управление дистрибьюторами на месте', 'Локальное сопровождение отношений', 'Постоянное расширение присутствия', 'Активное торговое представительство']
      }
    ],
    zh: [
      {
        id: 'meetings',
        title: 'Meetings (商业会议)',
        subtitle: 'B2B & G2G 核心对接',
        items: ['预审合格的买家精准对接会', '全国/区域总代商机配对', '政府关键监管及人脉会面', '战略性投资方与合伙人对接', '当地核心行业协会领袖论坛']
      },
      {
        id: 'incentives',
        title: 'Incentives (奖励代表团)',
        subtitle: '定制化的高级考察团',
        items: ['特邀买家接待托管计划', '对口商业或物流现场实地考察', '联合市场商务开局探路行动', '高管实地商业实况调研行', '高规格的赴印贸易考察团队']
      },
      {
        id: 'conferences',
        title: 'Conferences (国际峰会)',
        subtitle: '树立行业话语权',
        items: ['高级总裁与核心决策人论坛', '行业细分学术研讨会与沙龙', '双边高规格国际经贸峰会', '技术知识交流与标准对标研讨', '新产品大中华/国际发布大会']
      },
      {
        id: 'exhibitions',
        title: 'Exhibitions (会展及展示)',
        subtitle: '超高影响力的实物展示',
        items: ['国家馆/主题馆策划搭建与设计', '独立奢华的定制化产品大展', '印度当地重大展会代办参展', '现场操作与核心技术动态演示', '预先排定的一对一贸易配对服务']
      },
      {
        id: 'beyond',
        title: 'Beyond MICE (会展后跟进)',
        subtitle: '展会后的商业合同落实',
        items: ['高能且锲而不舍的合同商务谈判', '实地的一级分销与分销路径疏通', '高规格的本地商务人脉精细化运营', '持续向全印各重要区域梯次推进', '全天候的高管常驻商业代办执行']
      }
    ],
    ar: [
      {
        id: 'meetings',
        title: 'الاجتماعات (Meetings)',
        subtitle: 'تنسيقات B2B & G2G المباشرة',
        items: ['اجتماعات المشترين المؤهلين', 'التوفيق بين الموزعين والشركاء', 'اجتماعات حكومية وتنسيقات تنظيمية', 'مقدمات للمستثمرين الاستراتيجيين', 'منتديات الجمعيات الصناعية']
      },
      {
        id: 'incentives',
        title: 'الحوافز (Incentives)',
        subtitle: 'الوفود والبعثات المنسقة',
        items: ['برامج استضافة المشترين الكبار', 'الزيارات الميدانية للوفود والمنشآت', 'بعثات استكشاف السوق الهندي', 'جولات استقصائية للمديرين التنفيذيين', 'البعثات التجارية القادمة للهند']
      },
      {
        id: 'conferences',
        title: 'المؤتمرات (Conferences)',
        subtitle: 'بناء ريادة السوق والصناعة',
        items: ['منتديات القيادة التنفيذية العليا', 'الندوات والمؤتمرات الأكاديمية المتخصصة', 'القمم التجارية الثنائية الكبرى', 'تبادل المعرفة والتقنيات الهندسية', 'مؤتمرات إطلاق المنتجات الجديدة']
      },
      {
        id: 'exhibitions',
        title: 'المعارض (Exhibitions)',
        subtitle: 'عروض المنتجات عالية التأثير',
        items: ['تصميم وتجهيز الأجنحة الوطنية للدول', 'منصات عرض المنتجات المخصصة', 'التمثيل في المعارض التجارية الرائدة', 'العروض التوضيحية الحية والتفاعلية', 'مطابقة الأعمال المجدولة مسبقًا']
      },
      {
        id: 'beyond',
        title: 'ما بعد المعارض (Beyond MICE)',
        subtitle: 'تحويل اتصالات الفعاليات لتعاقدات',
        items: ['مفاوضات تجارية مستمرة وذكية', 'إدارة وتوجيه الموزعين على الأرض', 'المتابعة المحلية وبناء الثقة', 'التوسع التجاري المستمر في المدن', 'التمثيل التجاري المستمر للعلامة']
      }
    ]
  };

  return data[lang] || data['en'];
};

export default function MiceEcosystem({ onContactClick }: MiceEcosystemProps) {
  const [activeCategory, setActiveCategory] = useState<string>('meetings');
  const { t, language } = useLanguage();

  const localizedMiceCategories = getLocalizedMiceCategories(language);

  // Localized industries
  const industries = [
    { 
      name: language === 'ko' ? '헬스케어 및 생명과학' :
            language === 'ja' ? '医療・ライフサイエンス' :
            language === 'zh' ? '医疗与生命科学' :
            language === 'ar' ? 'الرعاية الصحية وعلوم الحياة' :
            language === 'es' ? 'Salud y Ciencias de la Vida' :
            language === 'fr' ? 'Santé et Sciences de la Vie' :
            language === 'de' ? 'Gesundheitswesen & Lebenswissenschaften' :
            language === 'ru' ? 'Здравоохранение и биологические науки' :
            'Healthcare & Lifesciences', 
      icon: 'hospital' 
    },
    { 
      name: language === 'ko' ? '뷰티 및 화장품' :
            language === 'ja' ? '美容・化粧品' :
            language === 'zh' ? '美容与化妆品' :
            language === 'ar' ? 'الجمال ومستحضرات التجميل' :
            language === 'es' ? 'Belleza y Cosméticos' :
            language === 'fr' ? 'Beauté et Cosmétiques' :
            language === 'de' ? 'Schönheit & Kosmetik' :
            language === 'ru' ? 'Красота и косметика' :
            'Beauty & Cosmetics', 
      icon: 'sparkles' 
    },
    { 
      name: language === 'ko' ? '첨단 제조업' :
            language === 'ja' ? '先進製造業' :
            language === 'zh' ? '先进制造' :
            language === 'ar' ? 'التصنيع المتقدم' :
            language === 'es' ? 'Manufactura Avanzada' :
            language === 'fr' ? 'Fabrication de Pointe' :
            language === 'de' ? 'Fortgeschrittene Fertigung' :
            language === 'ru' ? 'Передовое производство' :
            'Advanced Manufacturing', 
      icon: 'factory' 
    },
    { 
      name: language === 'ko' ? '산업용 제품' :
            language === 'ja' ? '産業用機器' :
            language === 'zh' ? '工业产品' :
            language === 'ar' ? 'المنتجات الصناعية' :
            language === 'es' ? 'Productos Industriales' :
            language === 'fr' ? 'Produits Industriels' :
            language === 'de' ? 'Industrieprodukte' :
            language === 'ru' ? 'Промышленные товары' :
            'Industrial Products', 
      icon: 'cpu' 
    },
    { 
      name: language === 'ko' ? '테크 및 엔터프라이즈 SaaS' :
            language === 'ja' ? 'テクノロジー・企業向けSaaS' :
            language === 'zh' ? '技术与企业级 SaaS' :
            language === 'ar' ? 'التكنولوجيا والبرمجيات المؤسسية SaaS' :
            language === 'es' ? 'Tecnología y SaaS Corporativo' :
            language === 'fr' ? 'Technologie et SaaS d\'Entreprise' :
            language === 'de' ? 'Technologie & Enterprise SaaS' :
            language === 'ru' ? 'Технологии и корпоративный SaaS' :
            'Technology & Enterprise SaaS', 
      icon: 'code' 
    },
    { 
      name: language === 'ko' ? '소비재 (CPG)' :
            language === 'ja' ? '消費財（CPG）' :
            language === 'zh' ? '消费品 (CPG)' :
            language === 'ar' ? 'السلع الاستهلاكية المعبأة (CPG)' :
            language === 'es' ? 'Bienes de Consumo Envasados (CPG)' :
            language === 'fr' ? 'Biens de Consommation Courante (CPG)' :
            language === 'de' ? 'Konsumgüter (CPG)' :
            language === 'ru' ? 'Потребительские товары (CPG)' :
            'Consumer Packaged Goods', 
      icon: 'shopping-bag' 
    }
  ];

  // Localized corridor countries
  const countries = [
    { 
      name: language === 'ko' ? '대한민국' :
            language === 'ja' ? '韓国' :
            language === 'zh' ? '韩国' :
            language === 'ar' ? 'كوريا الجنوبية' :
            language === 'es' ? 'Corea del Sur' :
            language === 'fr' ? 'Corée du Sud' :
            language === 'de' ? 'Südkorea' :
            language === 'ru' ? 'Южная Корея' :
            'South Korea', 
      status: language === 'ko' ? '구축된 비즈니스 라인' :
              language === 'ja' ? '確固たる実績パイプライン' :
              language === 'zh' ? '熟成业务渠道' :
              language === 'ar' ? 'مسار تجاري نشط' :
              language === 'es' ? 'Canal establecido' :
              language === 'fr' ? 'Pipeline établi' :
              language === 'de' ? 'Etablierte Pipeline' :
              language === 'ru' ? 'Налаженный канал' :
              'Established pipeline', 
      desc: language === 'ko' ? '핵심 비즈니스 대표단 수임 및 다국적 바이어 협력 교류 운영' :
            language === 'ja' ? '中核営業団の招集・招待派遣および企業交渉の実地調整' :
            language === 'zh' ? '核心会展招商引资及企业高级商务代表团' :
            language === 'ar' ? 'تنظيم البعثات التجارية والوفود المؤسسية' :
            language === 'es' ? 'Misiones comerciales operativas principales y delegaciones corporativas' :
            language === 'fr' ? 'Missions commerciales opérationnelles et délégations d\'entreprises' :
            language === 'de' ? 'Operative Handelsmissionen & Unternehmensdelegationen' :
            language === 'ru' ? 'Проведение торговых миссий и визитов делегаций' :
            'Core operational trade missions & corporate delegations' 
    },
    { 
      name: language === 'ko' ? '인도' :
            language === 'ja' ? 'インド' :
            language === 'zh' ? '印度' :
            language === 'ar' ? 'الهند' :
            language === 'es' ? 'India' :
            language === 'fr' ? 'Inde' :
            language === 'de' ? 'Indien' :
            language === 'ru' ? 'Индия' :
            'India', 
      status: language === 'ko' ? '현지 총괄 본부' :
              language === 'ja' ? 'アジア統括ハブ拠点' :
              language === 'zh' ? '本地核心执行枢纽' :
              language === 'ar' ? 'المقر الإقليمي' :
              language === 'es' ? 'Sede nacional' :
              language === 'fr' ? 'Hub national' :
              language === 'de' ? 'Hauptquartier vor Ort' :
              language === 'ru' ? 'Локальный центр' :
              'Domestic Hub', 
      desc: language === 'ko' ? 'BRIDGYX 인도 본사, 인허가 규제 대응 실무 및 지역 총판망 통제' :
            language === 'ja' ? '現地統括本社、許認可プロセスの統制、および地方の販売代理網管理' :
            language === 'zh' ? '亚太综合总部、法规通道协调以及印全境销售通路调控' :
            language === 'ar' ? 'مقر الشركة، تنسيقات الموافقات، وإدارة شبكات التوزيع' :
            language === 'es' ? 'Sede central, conductos regulatorios y distribución de redes regionales' :
            language === 'fr' ? 'Siège social, démarches réglementaires et distribution régionale' :
            language === 'de' ? 'Hauptsitz, Koordination regulatorischer Fragen und regionaler Vertrieb' :
            language === 'ru' ? 'Штаб-квартира, регуляторные согласования и региональная дистрибуция' :
            'Headquarters, regulatory conduits & regional network distribution' 
    },
    { 
      name: language === 'ko' ? '글로벌 예비 시장' :
            language === 'ja' ? '将来的な拡大予定市場' :
            language === 'zh' ? '未来战略布局市场' :
            language === 'ar' ? 'أسواق التوسع المستقبلية' :
            language === 'es' ? 'Mercados de Expansión Futura' :
            language === 'fr' ? 'Marchés d\'Expansion Future' :
            language === 'de' ? 'Zukünftige Expansionsmärkte' :
            language === 'ru' ? 'Перспективные рынки' :
            'Future Expansion Markets', 
      status: language === 'ko' ? '전략적 타당성 검토 중' :
              language === 'ja' ? '戦略的市場調査フェーズ' :
              language === 'zh' ? '战略评估阶段' :
              language === 'ar' ? 'دراسة استراتيجية جارية' :
              language === 'es' ? 'Evaluación estratégica' :
              language === 'fr' ? 'Évaluation stratégique' :
              language === 'de' ? 'Strategische Prüfung' :
              language === 'ru' ? 'Стратегический анализ' :
              'Strategic scoping', 
      desc: language === 'ko' ? '일본, UAE 및 서유럽 시장을 타깃으로 하는 대외 무역 데스크 검토 진행' :
            language === 'ja' ? '日本、UAE（ドバイ）、および西欧市場をターゲットとする実務デスク調整' :
            language === 'zh' ? '针对日本、阿联酋和西欧市场的正式商业可行性论证' :
            language === 'ar' ? 'مراجعة المكاتب التجارية النشطة لليابان، الإمارات، وغرب أوروبا' :
            language === 'es' ? 'Análisis de mercado de oficinas comerciales para Japón, Emiratos Árabes y Europa Occidental' :
            language === 'fr' ? 'Analyse de marché active pour le Japon, les Émirats Arabes Unis et l\'Europe de l\'Ouest' :
            language === 'de' ? 'Aktive Marktprüfung für Japan, die VAE und Westeuropa' :
            language === 'ru' ? 'Активный анализ рынков Японии, ОАЭ и Западной Европы' :
            'Active trade desk scoping for Japan, UAE & Western Europe' 
    }
  ];

  // Localized Workflow Steps
  const workflowSteps = [
    { 
      num: '01', 
      title: language === 'ko' ? '현지 온그라운드 대리 개시' :
             language === 'ja' ? '実地オングランド代表代行' :
             language === 'zh' ? '本土驻点商业代办起跑' :
             language === 'ar' ? 'التمثيل المباشر على الأرض' :
             language === 'es' ? 'Representación en el Terreno' :
             language === 'fr' ? 'Représentation sur le Terrain' :
             language === 'de' ? 'Vertretung vor Ort' :
             language === 'ru' ? 'Представительство на месте' :
             'On-Ground Representation', 
      desc: language === 'ko' ? 'BRIDGYX가 즉각적인 국내 비즈니스 채널로 역할하여 초기 소통과 인허가 세부 조건을 조율합니다.' :
            language === 'ja' ? 'インドでの最初の公式な相談窓口として、現地バイヤーからの初期対応と法規制などの条件整合を行います。' :
            language === 'zh' ? '充当直接的国内商业联络窗口，管控前期的企业沟通并锁定首期战略指标。' :
            language === 'ar' ? 'نعمل كحلقة وصل محلية فورية، لإدارة اتصالات المرحلة المبكرة وتنسيق المتطلبات.' :
            language === 'es' ? 'Actuamos como su enlace nacional inmediato, gestionando las primeras comunicaciones y coordinando los requisitos.' :
            language === 'fr' ? 'Nous agissons comme votre liaison nationale directe, gérant les premières communications.' :
            language === 'de' ? 'Wir agieren als Ihr direkter lokaler Partner, verwalten erste Anfragen und koordinieren Anforderungen.' :
            language === 'ru' ? 'Мы выступаем в качестве вашего представителя, координируя требования и ранние коммуникации.' :
            'We act as your immediate domestic liaison, managing early communications and coordinating requirements.' 
    },
    { 
      num: '02', 
      title: language === 'ko' ? '집요한 현지 밀착 팔로우업' :
             language === 'ja' ? '執拗なローカルフォロー' :
             language === 'zh' ? '执着精细的本地追踪' :
             language === 'ar' ? 'متابعة محلية مستمرة' :
             language === 'es' ? 'Seguimiento Local Continuo' :
             language === 'fr' ? 'Suivi Local Régulier' :
             language === 'de' ? 'Kontinuierliche Nachverfolgung' :
             language === 'ru' ? 'Регулярная локальная работа' :
             'Sustained Local Follow-Up', 
      desc: language === 'ko' ? '제품 샘플을 직접 배송하고, 규제 기술 문의를 해결하여 협상 흐름을 긴밀히 유지합니다.' :
            language === 'ja' ? '製品サンプルの配送と検証、薬事技術面の質疑解決を迅速に行い、交渉プロセ스를能動的に維持します。' :
            language === 'zh' ? '投递定制化的产品样品包，解决对口的技术法规咨询，确保商业洽谈流程始终高频活跃。' :
            language === 'ar' ? 'توصيل عينات المنتجات المخصصة للمشترين، وتذليل الصعاب الفنية واستمرار نشاط المفاوضات.' :
            language === 'es' ? 'Entregamos muestras de productos personalizadas, resolvemos consultas técnicas y mantenemos activas las negociaciones.' :
            language === 'fr' ? 'Nous livrons des échantillons, résolvons les questions techniques et maintenons les négociations actives.' :
            language === 'de' ? 'Wir übergeben Produktmuster, klären technische Detailfragen und halten die Verhandlungen aktiv.' :
            language === 'ru' ? 'Мы доставляем тестовые образцы, решаем технические вопросы и поддерживаем ход переговоров.' :
            'We deliver customized product samples, resolve technical queries, and keep negotiations active.' 
    },
    { 
      num: '03', 
      title: language === 'ko' ? '유력 후보 유통사 현장 실사' :
             language === 'ja' ? '有力候補パートナーの開発' :
             language === 'zh' ? '对口销售伙伴甄选与审计' :
             language === 'ar' ? 'تطوير واختيار الشركاء' :
             language === 'es' ? 'Desarrollo de Socios' :
             language === 'fr' ? 'Développement de Partenaires' :
             language === 'de' ? 'Partnerentwicklung' :
             language === 'ru' ? 'Развитие партнерской сети' :
             'Partner Development', 
      desc: language === 'ko' ? '인도 현지 후보 파트너사의 물류 창고 실사, 유통망 커버리지 및 자금력을 직접 분석합니다.' :
            language === 'ja' ? '販売代理候補企業の流通倉庫や物流体制、資金力および販売網を現地で詳細に実地監査します。' :
            language === 'zh' ? '实地审计具有实力和意向的总代候选，精细核查其仓储物流、销售团队和分销网络。' :
            language === 'ar' ? 'تدقيق وتدقيق الموزعين والشركاء المحليين المحتملين، ومراجعة قدرات المستودعات والتوزيع.' :
            language === 'es' ? 'Auditamos a los socios locales potenciales, revisando capacidades de almacenamiento y redes de ventas.' :
            language === 'fr' ? 'Nous auditons les partenaires potentiels, vérifions les entrepôts et les réseaux de vente.' :
            language === 'de' ? 'Wir prüfen potenzielle Partner vor Ort, analysieren Lagerkapazitäten und Vertriebsnetzwerke.' :
            language === 'ru' ? 'Мы проводим аудит потенциальных партнеров, проверяя их складские мощности и сеть продаж.' :
            'We audit potential local candidate partners, reviewing warehouse capacities and sales networks.' 
    },
    { 
      num: '04', 
      title: language === 'ko' ? '실질 상업 조건 계약 협상' :
             language === 'ja' ? '最終商業契約の締結交渉' :
             language === 'zh' ? '实质性销售契约与条款谈判' :
             language === 'ar' ? 'المفاوضات التجارية وإبرام العقود' :
             language === 'es' ? 'Negociación Comercial Final' :
             language === 'fr' ? 'Négociation Commerciale Finale' :
             language === 'de' ? 'Kommerzielle Verhandlungen' :
             language === 'ru' ? 'Согласование коммерческих условий' :
             'Commercial Negotiation', 
      desc: language === 'ko' ? '수수료 구조, 마진율, 보증 조건 등 상업 계약서 초안을 조율하고 최종 유통 계약 체결을 지원합니다.' :
            language === 'ja' ? 'ロイヤリティ価格、マージン体系、最小発注量（MOQ）などを精査・交渉し、正式な契約締結をまとめます。' :
            language === 'zh' ? '设计完备的本土价格与毛利分配体系，协商首期订货额，敲定并草拟最终的官方销售合同。' :
            language === 'ar' ? 'تحديد شروط الأسعار المحلية، هوامش الربح للمحافظات، وصياغة العقود التجارية النهائية.' :
            language === 'es' ? 'Estructuramos acuerdos de precios locales, márgenes regionales y finalizamos los borradores de contratos.' :
            language === 'fr' ? 'Nous structurons les accords tarifaires, les marges régionales et finalisons les contrats.' :
            language === 'de' ? 'Wir strukturieren lokale Preisvereinbarungen, Margen und finalisieren die Vertragsentwürfe.' :
            language === 'ru' ? 'Мы формируем ценовые соглашения, региональные наценки и готовим проекты контрактов.' :
            'We structure local pricing agreements, regional margins, and finalize draft contracts.' 
    },
    { 
      num: '05', 
      title: language === 'ko' ? '인도 시장 전역 사업 확장' :
             language === 'ja' ? 'インド全国へのビジネス拡張' :
             language === 'zh' ? '多层级市场梯次拓展' :
             language === 'ar' ? 'التوسع والنمو في السوق' :
             language === 'es' ? 'Expansión de Mercado' :
             language === 'fr' ? 'Expansion du Marché' :
             language === 'de' ? 'Marktexpansion' :
             language === 'ru' ? 'Расширение присутствия на рынке' :
             'Market Expansion', 
      desc: language === 'ko' ? '초기 거점 지역의 실적을 기반으로 인도 전역의 주요 경제 도시로 매출 스트림을 다각화합니다.' :
            language === 'ja' ? '初期ターゲット都市での実績を皮切りに、インド全土の主要ティア1・ティア2都市へと販売網をダイナミックに拡大します。' :
            language === 'zh' ? '将业务网络从初始的一级核心城市快速复制到全印多层级二线消费市场，拉升订货额（PO）。' :
            language === 'ar' ? 'توسيع نطاق المبيعات من المناطق التجريبية الأولى إلى شبكة تجارية تغطي الهند بالكامل.' :
            language === 'es' ? 'Escalamos las operaciones de las regiones de prueba iniciales a una corriente de negocios a nivel nacional.' :
            language === 'fr' ? 'Nous développons les opérations des régions tests vers un flux commercial national.' :
            language === 'de' ? 'Wir skalieren Ihre Aktivitäten von den ersten Testregionen auf ein landesweites Vertriebsnetz.' :
            language === 'ru' ? 'Мы масштабируем продажи с пилотных регионов на общенациональный индийский рынок.' :
            'We scale your operations from the initial test regions to a nationwide business stream.' 
    }
  ];

  const currentCategoryData = localizedMiceCategories.find(cat => cat.id === activeCategory) || localizedMiceCategories[0];

  return (
    <div className="bg-white min-h-screen py-12 md:py-16 text-left" dir={language === 'ar' ? 'rtl' : 'ltr'}>
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header Section */}
        <div className="max-w-3xl mb-16">
          <span className="uppercase tracking-[2.5px] text-[10px] font-bold text-gold-500 block mb-2">{t('miceLabel')}</span>
          <h1 className="heading-serif text-4xl md:text-5xl text-navy-900 tracking-tight leading-none">
            {t('miceTitle')}
          </h1>
          <p className="text-slate-600 mt-4 text-base font-light leading-relaxed">
            {t('miceDesc')}
          </p>
        </div>

        {/* SECTION 1: INTERACTIVE MICE ECOSYSTEM BENTO GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-20 items-start">
          
          {/* Left panel: Category buttons (Bento Grid Style) */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {localizedMiceCategories.map((cat, index) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`p-6 rounded-2xl text-left border cursor-pointer transition-all duration-300 relative overflow-hidden flex flex-col justify-between min-h-[140px] group ${
                    isActive 
                      ? 'bg-navy-900 border-gold-500 text-white shadow shadow-navy-900/10' 
                      : 'bg-slate-50 border-slate-100 hover:border-slate-300 text-slate-800'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className={`text-[10px] font-bold uppercase tracking-widest ${isActive ? 'text-gold-500' : 'text-slate-400'}`}>
                      {cat.id === 'beyond' 
                        ? (language === 'ko' ? '사후 관리' : language === 'ja' ? '実務追跡' : language === 'zh' ? '战略拓展' : language === 'ar' ? 'استراتيجي' : 'STRATEGIC')
                        : (language === 'ko' ? 'MICE 카테고리' : language === 'ja' ? 'MICEカテゴリー' : language === 'zh' ? 'MICE 门类' : language === 'ar' ? 'فئة المعارض' : 'MICE CATEGORY')}
                    </span>
                    <span className="text-xs opacity-30 font-mono">0{index + 1}</span>
                  </div>

                  <div className="mt-4">
                    <div className="font-serif text-lg font-bold leading-tight">{cat.title}</div>
                    <p className={`text-[10.5px] font-light mt-1 leading-snug ${isActive ? 'text-slate-300' : 'text-slate-500'}`}>
                      {cat.subtitle}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right panel: Detail Display */}
          <div className="lg:col-span-7 bg-slate-50 rounded-2xl p-8 border border-slate-200/40 relative min-h-[300px] flex flex-col justify-between">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCategory}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="text-left"
              >
                <div className="flex items-center justify-between border-b border-slate-200 pb-4 mb-6">
                  <div>
                    <span className="font-mono text-xs font-bold text-gold-500 uppercase tracking-widest">{t('miceElem')}</span>
                    <h2 className="font-serif text-2xl font-bold text-navy-900 mt-1">{currentCategoryData.title}</h2>
                  </div>
                  <span className="px-2 py-0.5 bg-navy-900 text-white text-[9px] font-mono tracking-widest rounded uppercase">
                    {currentCategoryData.subtitle}
                  </span>
                </div>

                <p className="text-xs text-slate-500 leading-relaxed font-light mb-6">
                  {activeCategory === 'beyond' 
                    ? (language === 'ko' ? '행사가 종료된 이후에 행해지는 긴밀한 온그라운드 밀착 관리가 성패와 ROI를 완전히 결정합니다. BRIDGYX는 해외 교류회, 비즈니스 서밋, 바이어 매칭 등의 이벤트를 통해 형성된 초기 연결점을 실질 계약으로 장악해 나갑니다.' :
                       language === 'ja' ? 'イベント閉幕後に展開する実務追跡こそが、最終的なROIと現地進出の成否を決定づけます。BRIDGYXはサミットや招待ミッションで獲得した初期の接点を、確実にオングランドで本格取引へと成熟させます。' :
                       language === 'zh' ? '会展闭幕后所采取的实地深耕决定了整项投资的最终回报率 (ROI)。BRIDGYX 确保在峰会、考察团、大展中所取得的初步客户建立，均能在地面得到系统性的开发、转化与巩固。' :
                       language === 'ar' ? 'ما يحدث بعد انتهاء المعارض هو الذي يحدد عائد الاستثمار. تضمن BRIDGYX رعاية وتطوير الاتصالات التي تمت خلال القمم والبعثات التجارية بشكل منهجي على الأرض.' :
                       'What happens after the event determines the entire investment ROI. BRIDGYX ensures that the connections made during summits, trade missions, or incentive trips are systematically matured on-ground.')
                    : (language === 'ko' ? `당사는 인도 주요 비즈니스 권역에서 체계적인 ${currentCategoryData.title} 비즈니스 이벤트를 실행 및 운영하여, 귀사의 우수한 제품, 기술, 서비스가 실질 구매 결정권을 가진 병원장, 리테일 MD, OEM 바이어들에게 다이렉트로 피칭되도록 보장합니다.` :
                       language === 'ja' ? `私たちはインド国内における組織的な ${currentCategoryData.title} 活動を設計・指揮し、貴社の持つプロダクトや革新技術が、実質的な購買決定権を持つ主要購買部門長へ直接届くようにします。` :
                       language === 'zh' ? `我们在印度全境精心筹备并策划体系化的 ${currentCategoryData.title} 商务会展活动，确保您的核心技术、产品与服务能直观、高效地展现在拥有核心决策权的采购总监与大客户面前。` :
                       language === 'ar' ? `نحن ننظم فعاليات ${currentCategoryData.title} المنهجية في جميع أنحاء الهند، مما يضمن عرض التكنولوجيا والمنتجات الخاصة بك مباشرة أمام مسؤولي الشراء الفعليين.` :
                       `We orchestrate structured ${currentCategoryData.title.toLowerCase()} events across India, ensuring your technology, products, or services are showcased directly to active purchasing heads.`)}
                </p>

                <div className="space-y-3">
                  <span className="text-[9px] font-bold uppercase tracking-widest text-slate-400 block">
                    {language === 'ko' ? '핵심 비즈니스 채널 및 터치포인트' :
                     language === 'ja' ? '中核アプローチチャネル & タッチポイント' :
                     language === 'zh' ? '核心沟通管道与商务接触点' :
                     language === 'ar' ? 'القنوات الرئيسية ونقاط الاتصال' :
                     'KEY CHANNELS & TOUCHPOINTS'}
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    {currentCategoryData.items.map((item, idx) => (
                      <div key={idx} className="bg-white rounded-xl p-3.5 border border-slate-200/50 flex items-start gap-x-2.5">
                        <span className="w-1.5 h-1.5 bg-gold-500 rounded-full mt-1.5 flex-shrink-0"></span>
                        <span className="text-slate-700 leading-normal font-light">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="mt-8 pt-4 border-t border-slate-200/60 text-xs text-slate-400 flex items-center justify-between">
              <span>
                {language === 'ko' ? '실질 바이어 발굴 및 매출 가속 파이프라인' :
                 language === 'ja' ? '大口取引獲得のための販売エンジン' :
                 language === 'zh' ? '会展作为强转化商业开发渠道' :
                 language === 'ar' ? 'قناة مبيعات عالية التحويل' :
                 'MICE as a pipeline engine'}
              </span>
              <span>
                {language === 'ko' ? '100% 현지 비즈니스 실적 보장' :
                 language === 'ja' ? '100% 現地商談実績にコミット' :
                 language === 'zh' ? '100% 聚焦于落地业务实绩' :
                 language === 'ar' ? 'مرتبط 100% بالنتائج على الأرض' :
                 '100% focused on business traction'}
              </span>
            </div>
          </div>

        </div>

        {/* SECTION 2: BEYOND MICE - WHAT HAPPENS AFTER THE EVENT */}
        <div className="bg-navy-900 text-white rounded-3xl p-8 md:p-12 border border-gold-500/20 relative overflow-hidden mb-20 shadow-xl shadow-navy-950/20">
          <div className="absolute top-0 right-0 w-64 h-64 bg-gold-500/5 rounded-full blur-3xl"></div>
          
          <div className="text-left border-b border-slate-800 pb-8 mb-10">
            <span className="uppercase tracking-[2px] text-[10px] font-bold text-gold-500 block mb-2">
              {language === 'ko' ? '포스트 MICE 파이프라인 프로세스' :
               language === 'ja' ? 'アフターMICE実務追跡プロセス' :
               language === 'zh' ? '会展后的商业合同闭环工作流' :
               language === 'ar' ? 'مخطط تدفق ما بعد المعارض MICE' :
               'BEYOND MICE WORKFLOW'}
            </span>
            <h2 className="heading-serif text-3xl text-white tracking-tight">
              {language === 'ko' ? '체계적인 사후 비즈니스 계약 계약 전환 파이프라인' :
               language === 'ja' ? '一過性の出会いを本格成約へ導く「実務パイプライン」' :
               language === 'zh' ? '系统性的会展后商业合同转化闭环' :
               language === 'ar' ? 'منظومة تحويل اتصالات المعارض لتعاقدات مستمرة' :
               'Systematic Post-Event Conversion Pipeline'}
            </h2>
            <p className="text-slate-400 text-xs mt-3 font-light leading-relaxed max-w-2xl">
              {language === 'ko' ? '대부분의 무역 사절단은 명함만 한 보따리 쥐고 귀국할 뿐 정작 성과가 없습니다. BRIDGYX는 인도 현지에 그대로 상주하여 확보된 모든 바이어 리스트를 지속적으로 가동, 최종 총판 공급 계약 조율까지 관철해 냅니다.' :
               language === 'ja' ? '多くの視察団は名刺だけを手に帰国し、実質的な進展を生まないのが現実です。私たちはインドに留まり、イベントで創出されたすべての引き合いを実直に追跡し、最終供給・ディストリビューター合意まで交渉し抜きます。' :
               language === 'zh' ? '绝大多数代表团在会展闭幕后，带回了满箱的名刺却在执行端彻底脱钩。我们留在印度本地市场，对展会中获取的每一条销售线索进行高频、执着的跟进落实，直至签署最终贸易合同。' :
               language === 'ar' ? 'تعود معظم الوفود التجارية ببطاقات العمل فقط ودون تنفيذ فعلي. نحن نبقى في السوق، ونتابع كل عميل محتمل تم الحصول عليه أثناء الفعالية لتأمين الاتفاقيات التجارية النهائية.' :
               'Most delegations return home with business cards but zero execution. We stay in the market, following up relentlessly on every lead generated during the event to secure final agreements.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 text-left">
            {workflowSteps.map((step) => (
              <div key={step.num} className="bg-navy-850/50 p-5 rounded-xl border border-slate-800 flex flex-col justify-between">
                <div>
                  <span className="font-mono text-xs font-bold text-gold-500 bg-gold-500/10 px-2 py-0.5 rounded">
                    {language === 'ko' ? `제 ${step.num} 단계` :
                     language === 'ja' ? `フェーズ ${step.num}` :
                     language === 'zh' ? `第 ${step.num} 阶段` :
                     language === 'ar' ? `المرحلة ${step.num}` :
                     `STAGE ${step.num}`}
                  </span>
                  <h3 className="font-sans font-bold text-white text-sm mt-4 mb-2">{step.title}</h3>
                  <p className="text-[11px] text-slate-400 leading-relaxed font-light">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* SECTION 3: TARGET INDUSTRIES & COUNTRIES WE CONNECT */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          
          {/* Target Industries */}
          <div className="bg-slate-50 rounded-2xl p-8 border border-slate-100 text-left">
            <span className="uppercase tracking-[2px] text-[9px] font-bold text-slate-400 block mb-1">
              {language === 'ko' ? '대행 수행 가능 핵심 대상군' :
               language === 'ja' ? '代表代行・重点カバー分野' :
               language === 'zh' ? '代表处重点覆盖产业群' :
               language === 'ar' ? 'القطاعات الرئيسية المغطاة' :
               'TARGET COHORTS'}
            </span>
            <h2 className="font-serif text-xl text-navy-900 mb-6">{t('miceScope')}</h2>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {industries.map((ind, i) => (
                <div key={i} className="bg-white rounded-xl p-4 border border-slate-200/50 flex items-center gap-x-3 shadow-xs">
                  <div className="w-8 h-8 bg-gold-50 rounded-lg flex items-center justify-center text-gold-500 flex-shrink-0">
                    <Building className="w-4 h-4" />
                  </div>
                  <span className="text-xs font-semibold text-navy-900">{ind.name}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Countries We Connect */}
          <div className="bg-slate-50 rounded-2xl p-8 border border-slate-100 text-left">
            <span className="uppercase tracking-[2px] text-[9px] font-bold text-slate-400 block mb-1">
              {language === 'ko' ? '글로벌 연결 네트워크' :
               language === 'ja' ? 'グローバル事業展開マップ' :
               language === 'zh' ? '亚太及国际业务版图' :
               language === 'ar' ? 'قنوات المشترين العالمية' :
               'GLOBAL REACH'}
            </span>
            <h2 className="font-serif text-xl text-navy-900 mb-6">{t('miceCountryLabel')}</h2>
            
            <div className="space-y-4">
              {countries.map((country, i) => (
                <div key={i} className="bg-white rounded-xl p-4 border border-slate-200/50 flex flex-col sm:flex-row sm:items-center justify-between gap-2 shadow-xs">
                  <div>
                    <h3 className="font-sans font-bold text-xs text-navy-900">{country.name}</h3>
                    <p className="text-[11px] text-slate-500 font-light mt-0.5">{country.desc}</p>
                  </div>
                  <span className="px-2 py-0.5 bg-gold-50 text-gold-700 text-[9px] font-mono tracking-wider font-bold rounded uppercase self-start sm:self-auto flex-shrink-0">
                    {country.status}
                  </span>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
