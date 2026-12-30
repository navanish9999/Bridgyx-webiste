import type { LanguageCode } from "../../translations";

export interface LocalizedMiceCategory {
  id: string;
  title: string;
  subtitle: string;
  items: string[];
}

export interface MiceIndustryItem {
  name: string;
  icon: string;
}

export interface MiceCountryItem {
  name: string;
  status: string;
  desc: string;
}

export interface MiceWorkflowStep {
  num: string;
  title: string;
  desc: string;
}

export interface MiceEcosystemTranslations {
  miceLabel: string;
  miceTitle: string;
  miceDesc: string;
  miceElem: string;
  miceScope: string;
  miceCountryLabel: string;
  categoryBadgeStrategic: string;
  categoryBadgeMice: string;
  beyondDesc: string;
  categoryDescTemplate: string;
  keyChannelsLabel: string;
  footerLeft: string;
  footerRight: string;
  workflowEyebrow: string;
  workflowTitle: string;
  workflowDesc: string;
  stagePrefix: string;
  targetCohortsLabel: string;
  globalReachLabel: string;
  industries: MiceIndustryItem[];
  countries: MiceCountryItem[];
  workflowSteps: MiceWorkflowStep[];
}

const miceCategoriesByLanguage: Record<string, LocalizedMiceCategory[]> = {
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

const miceContentByLanguage: Record<LanguageCode, MiceEcosystemTranslations> = {
  "en": {
    "miceLabel": "COMMERCIAL ACCELERATION ENGINE",
    "miceTitle": "The BRIDGYX MICE Ecosystem",
    "miceDesc": "MICE (Meetings, Incentives, Conferences, Exhibitions) is not just about organizing event logistics. At BRIDGYX, we deploy MICE as a high-conversion sales vehicle to initiate, nurture, and secure massive long-term contracts.",
    "miceElem": "ECOSYSTEM ELEMENT",
    "miceScope": "ACTIVE SECTOR SCOPE",
    "miceCountryLabel": "Operational Corridor",
    "categoryBadgeStrategic": "STRATEGIC",
    "categoryBadgeMice": "MICE CATEGORY",
    "beyondDesc": "What happens after the event determines the entire investment ROI. BRIDGYX ensures that the connections made during summits, trade missions, or incentive trips are systematically matured on-ground.",
    "categoryDescTemplate": "We orchestrate structured {category} events across India, ensuring your technology, products, or services are showcased directly to active purchasing heads.",
    "keyChannelsLabel": "KEY CHANNELS & TOUCHPOINTS",
    "footerLeft": "MICE as a pipeline engine",
    "footerRight": "100% focused on business traction",
    "workflowEyebrow": "BEYOND MICE WORKFLOW",
    "workflowTitle": "Systematic Post-Event Conversion Pipeline",
    "workflowDesc": "Most delegations return home with business cards but zero execution. We stay in the market, following up relentlessly on every lead generated during the event to secure final agreements.",
    "stagePrefix": "STAGE {num}",
    "targetCohortsLabel": "TARGET COHORTS",
    "globalReachLabel": "GLOBAL REACH",
    "industries": [
      {
        "name": "Healthcare & Lifesciences",
        "icon": "hospital"
      },
      {
        "name": "Beauty & Cosmetics",
        "icon": "sparkles"
      },
      {
        "name": "Advanced Manufacturing",
        "icon": "factory"
      },
      {
        "name": "Industrial Products",
        "icon": "cpu"
      },
      {
        "name": "Technology & Enterprise SaaS",
        "icon": "code"
      },
      {
        "name": "Consumer Packaged Goods",
        "icon": "shopping-bag"
      }
    ],
    "countries": [
      {
        "name": "South Korea",
        "status": "Established pipeline",
        "desc": "Core operational trade missions & corporate delegations"
      },
      {
        "name": "India",
        "status": "Domestic Hub",
        "desc": "Headquarters, regulatory conduits & regional network distribution"
      },
      {
        "name": "Future Expansion Markets",
        "status": "Strategic scoping",
        "desc": "Active trade desk scoping for Japan, UAE & Western Europe"
      }
    ],
    "workflowSteps": [
      {
        "num": "01",
        "title": "On-Ground Representation",
        "desc": "We act as your immediate domestic liaison, managing early communications and coordinating requirements."
      },
      {
        "num": "02",
        "title": "Sustained Local Follow-Up",
        "desc": "We deliver customized product samples, resolve technical queries, and keep negotiations active."
      },
      {
        "num": "03",
        "title": "Partner Development",
        "desc": "We audit potential local candidate partners, reviewing warehouse capacities and sales networks."
      },
      {
        "num": "04",
        "title": "Commercial Negotiation",
        "desc": "We structure local pricing agreements, regional margins, and finalize draft contracts."
      },
      {
        "num": "05",
        "title": "Market Expansion",
        "desc": "We scale your operations from the initial test regions to a nationwide business stream."
      }
    ]
  },
  "es": {
    "miceLabel": "MOTOR DE ACELERACIÓN COMERCIAL",
    "miceTitle": "El Ecosistema MICE de BRIDGYX",
    "miceDesc": "MICE (Reuniones, Incentivos, Conferencias, Exhibiciones) no es solo logística. En BRIDGYX, lo usamos como un canal de ventas de alta conversión para asegurar contratos a largo plazo.",
    "miceElem": "ELEMENTO DEL ECOSISTEMA",
    "miceScope": "ÁMBITO DEL SECTOR ACTIVO",
    "miceCountryLabel": "Corredor Operativo",
    "categoryBadgeStrategic": "STRATEGIC",
    "categoryBadgeMice": "MICE CATEGORY",
    "beyondDesc": "What happens after the event determines the entire investment ROI. BRIDGYX ensures that the connections made during summits, trade missions, or incentive trips are systematically matured on-ground.",
    "categoryDescTemplate": "We orchestrate structured {category} events across India, ensuring your technology, products, or services are showcased directly to active purchasing heads.",
    "keyChannelsLabel": "KEY CHANNELS & TOUCHPOINTS",
    "footerLeft": "MICE as a pipeline engine",
    "footerRight": "100% focused on business traction",
    "workflowEyebrow": "BEYOND MICE WORKFLOW",
    "workflowTitle": "Systematic Post-Event Conversion Pipeline",
    "workflowDesc": "Most delegations return home with business cards but zero execution. We stay in the market, following up relentlessly on every lead generated during the event to secure final agreements.",
    "stagePrefix": "STAGE {num}",
    "targetCohortsLabel": "TARGET COHORTS",
    "globalReachLabel": "GLOBAL REACH",
    "industries": [
      {
        "name": "Salud y Ciencias de la Vida",
        "icon": "hospital"
      },
      {
        "name": "Belleza y Cosméticos",
        "icon": "sparkles"
      },
      {
        "name": "Manufactura Avanzada",
        "icon": "factory"
      },
      {
        "name": "Productos Industriales",
        "icon": "cpu"
      },
      {
        "name": "Tecnología y SaaS Corporativo",
        "icon": "code"
      },
      {
        "name": "Bienes de Consumo Envasados (CPG)",
        "icon": "shopping-bag"
      }
    ],
    "countries": [
      {
        "name": "Corea del Sur",
        "status": "Canal establecido",
        "desc": "Misiones comerciales operativas principales y delegaciones corporativas"
      },
      {
        "name": "India",
        "status": "Sede nacional",
        "desc": "Sede central, conductos regulatorios y distribución de redes regionales"
      },
      {
        "name": "Mercados de Expansión Futura",
        "status": "Evaluación estratégica",
        "desc": "Análisis de mercado de oficinas comerciales para Japón, Emiratos Árabes y Europa Occidental"
      }
    ],
    "workflowSteps": [
      {
        "num": "01",
        "title": "Representación en el Terreno",
        "desc": "Actuamos como su enlace nacional inmediato, gestionando las primeras comunicaciones y coordinando los requisitos."
      },
      {
        "num": "02",
        "title": "Seguimiento Local Continuo",
        "desc": "Entregamos muestras de productos personalizadas, resolvemos consultas técnicas y mantenemos activas las negociaciones."
      },
      {
        "num": "03",
        "title": "Desarrollo de Socios",
        "desc": "Auditamos a los socios locales potenciales, revisando capacidades de almacenamiento y redes de ventas."
      },
      {
        "num": "04",
        "title": "Negociación Comercial Final",
        "desc": "Estructuramos acuerdos de precios locales, márgenes regionales y finalizamos los borradores de contratos."
      },
      {
        "num": "05",
        "title": "Expansión de Mercado",
        "desc": "Escalamos las operaciones de las regiones de prueba iniciales a una corriente de negocios a nivel nacional."
      }
    ]
  },
  "fr": {
    "miceLabel": "MOTEUR D'ACCÉLÉRATION COMMERCIALE",
    "miceTitle": "L'Écosystème MICE de BRIDGYX",
    "miceDesc": "Le MICE (Réunions, Incentives, Conférences, Expositions) n'est pas qu'une affaire de logistique. Chez BRIDGYX, c'est un canal de vente performant pour initier et signer de grands contrats.",
    "miceElem": "ÉLÉMENT DE L'ÉCOSYSTEME",
    "miceScope": "SECTEURS ACTIFS COUVERTS",
    "miceCountryLabel": "Couloir Opérationnel",
    "categoryBadgeStrategic": "STRATEGIC",
    "categoryBadgeMice": "MICE CATEGORY",
    "beyondDesc": "What happens after the event determines the entire investment ROI. BRIDGYX ensures that the connections made during summits, trade missions, or incentive trips are systematically matured on-ground.",
    "categoryDescTemplate": "We orchestrate structured {category} events across India, ensuring your technology, products, or services are showcased directly to active purchasing heads.",
    "keyChannelsLabel": "KEY CHANNELS & TOUCHPOINTS",
    "footerLeft": "MICE as a pipeline engine",
    "footerRight": "100% focused on business traction",
    "workflowEyebrow": "BEYOND MICE WORKFLOW",
    "workflowTitle": "Systematic Post-Event Conversion Pipeline",
    "workflowDesc": "Most delegations return home with business cards but zero execution. We stay in the market, following up relentlessly on every lead generated during the event to secure final agreements.",
    "stagePrefix": "STAGE {num}",
    "targetCohortsLabel": "TARGET COHORTS",
    "globalReachLabel": "GLOBAL REACH",
    "industries": [
      {
        "name": "Santé et Sciences de la Vie",
        "icon": "hospital"
      },
      {
        "name": "Beauté et Cosmétiques",
        "icon": "sparkles"
      },
      {
        "name": "Fabrication de Pointe",
        "icon": "factory"
      },
      {
        "name": "Produits Industriels",
        "icon": "cpu"
      },
      {
        "name": "Technologie et SaaS d'Entreprise",
        "icon": "code"
      },
      {
        "name": "Biens de Consommation Courante (CPG)",
        "icon": "shopping-bag"
      }
    ],
    "countries": [
      {
        "name": "Corée du Sud",
        "status": "Pipeline établi",
        "desc": "Missions commerciales opérationnelles et délégations d'entreprises"
      },
      {
        "name": "Inde",
        "status": "Hub national",
        "desc": "Siège social, démarches réglementaires et distribution régionale"
      },
      {
        "name": "Marchés d'Expansion Future",
        "status": "Évaluation stratégique",
        "desc": "Analyse de marché active pour le Japon, les Émirats Arabes Unis et l'Europe de l'Ouest"
      }
    ],
    "workflowSteps": [
      {
        "num": "01",
        "title": "Représentation sur le Terrain",
        "desc": "Nous agissons comme votre liaison nationale directe, gérant les premières communications."
      },
      {
        "num": "02",
        "title": "Suivi Local Régulier",
        "desc": "Nous livrons des échantillons, résolvons les questions techniques et maintenons les négociations actives."
      },
      {
        "num": "03",
        "title": "Développement de Partenaires",
        "desc": "Nous auditons les partenaires potentiels, vérifions les entrepôts et les réseaux de vente."
      },
      {
        "num": "04",
        "title": "Négociation Commerciale Finale",
        "desc": "Nous structurons les accords tarifaires, les marges régionales et finalisons les contrats."
      },
      {
        "num": "05",
        "title": "Expansion du Marché",
        "desc": "Nous développons les opérations des régions tests vers un flux commercial national."
      }
    ]
  },
  "de": {
    "miceLabel": "KOMMERZIELLER BESCHLEUNIGER",
    "miceTitle": "Das BRIDGYX MICE-Ökosystem",
    "miceDesc": "MICE (Meetings, Incentives, Conferences, Exhibitions) ist nicht nur Eventlogistik. Bei BRIDGYX nutzen wir MICE als hochkonvertierendes Vertriebsinstrument, um Großverträge zu sichern.",
    "miceElem": "ÖKOSYSTEM-ELEMENT",
    "miceScope": "AKTIVE BRANCHEN",
    "miceCountryLabel": "Operativer Korridor",
    "categoryBadgeStrategic": "STRATEGIC",
    "categoryBadgeMice": "MICE CATEGORY",
    "beyondDesc": "What happens after the event determines the entire investment ROI. BRIDGYX ensures that the connections made during summits, trade missions, or incentive trips are systematically matured on-ground.",
    "categoryDescTemplate": "We orchestrate structured {category} events across India, ensuring your technology, products, or services are showcased directly to active purchasing heads.",
    "keyChannelsLabel": "KEY CHANNELS & TOUCHPOINTS",
    "footerLeft": "MICE as a pipeline engine",
    "footerRight": "100% focused on business traction",
    "workflowEyebrow": "BEYOND MICE WORKFLOW",
    "workflowTitle": "Systematic Post-Event Conversion Pipeline",
    "workflowDesc": "Most delegations return home with business cards but zero execution. We stay in the market, following up relentlessly on every lead generated during the event to secure final agreements.",
    "stagePrefix": "STAGE {num}",
    "targetCohortsLabel": "TARGET COHORTS",
    "globalReachLabel": "GLOBAL REACH",
    "industries": [
      {
        "name": "Gesundheitswesen & Lebenswissenschaften",
        "icon": "hospital"
      },
      {
        "name": "Schönheit & Kosmetik",
        "icon": "sparkles"
      },
      {
        "name": "Fortgeschrittene Fertigung",
        "icon": "factory"
      },
      {
        "name": "Industrieprodukte",
        "icon": "cpu"
      },
      {
        "name": "Technologie & Enterprise SaaS",
        "icon": "code"
      },
      {
        "name": "Konsumgüter (CPG)",
        "icon": "shopping-bag"
      }
    ],
    "countries": [
      {
        "name": "Südkorea",
        "status": "Etablierte Pipeline",
        "desc": "Operative Handelsmissionen & Unternehmensdelegationen"
      },
      {
        "name": "Indien",
        "status": "Hauptquartier vor Ort",
        "desc": "Hauptsitz, Koordination regulatorischer Fragen und regionaler Vertrieb"
      },
      {
        "name": "Zukünftige Expansionsmärkte",
        "status": "Strategische Prüfung",
        "desc": "Aktive Marktprüfung für Japan, die VAE und Westeuropa"
      }
    ],
    "workflowSteps": [
      {
        "num": "01",
        "title": "Vertretung vor Ort",
        "desc": "Wir agieren als Ihr direkter lokaler Partner, verwalten erste Anfragen und koordinieren Anforderungen."
      },
      {
        "num": "02",
        "title": "Kontinuierliche Nachverfolgung",
        "desc": "Wir übergeben Produktmuster, klären technische Detailfragen und halten die Verhandlungen aktiv."
      },
      {
        "num": "03",
        "title": "Partnerentwicklung",
        "desc": "Wir prüfen potenzielle Partner vor Ort, analysieren Lagerkapazitäten und Vertriebsnetzwerke."
      },
      {
        "num": "04",
        "title": "Kommerzielle Verhandlungen",
        "desc": "Wir strukturieren lokale Preisvereinbarungen, Margen und finalisieren die Vertragsentwürfe."
      },
      {
        "num": "05",
        "title": "Marktexpansion",
        "desc": "Wir skalieren Ihre Aktivitäten von den ersten Testregionen auf ein landesweites Vertriebsnetz."
      }
    ]
  },
  "ko": {
    "miceLabel": "상업적 세일즈 가속 엔진",
    "miceTitle": "BRIDGYX MICE 비즈니스 에코시스템",
    "miceDesc": "MICE (회의, 인센티브, 컨퍼런스, 전시회)는 단순한 행사 대행이나 관광이 아닙니다. BRIDGYX는 MICE를 초고화질 비즈니스 수단으로 활용하여 글로벌 바이어들을 초청하고 대형 장기 계약을 확실히 매듭짓는 영업 도구로 사용합니다.",
    "miceElem": "에코시스템 요소",
    "miceScope": "대리 영업 가동 중인 산업군",
    "miceCountryLabel": "성장 거점 국가",
    "categoryBadgeStrategic": "사후 관리",
    "categoryBadgeMice": "MICE 카테고리",
    "beyondDesc": "행사가 종료된 이후에 행해지는 긴밀한 온그라운드 밀착 관리가 성패와 ROI를 완전히 결정합니다. BRIDGYX는 해외 교류회, 비즈니스 서밋, 바이어 매칭 등의 이벤트를 통해 형성된 초기 연결점을 실질 계약으로 장악해 나갑니다.",
    "categoryDescTemplate": "당사는 인도 주요 비즈니스 권역에서 체계적인 {category} 비즈니스 이벤트를 실행 및 운영하여, 귀사의 우수한 제품, 기술, 서비스가 실질 구매 결정권을 가진 병원장, 리테일 MD, OEM 바이어들에게 다이렉트로 피칭되도록 보장합니다.",
    "keyChannelsLabel": "핵심 비즈니스 채널 및 터치포인트",
    "footerLeft": "실질 바이어 발굴 및 매출 가속 파이프라인",
    "footerRight": "100% 현지 비즈니스 실적 보장",
    "workflowEyebrow": "포스트 MICE 파이프라인 프로세스",
    "workflowTitle": "체계적인 사후 비즈니스 계약 계약 전환 파이프라인",
    "workflowDesc": "대부분의 무역 사절단은 명함만 한 보따리 쥐고 귀국할 뿐 정작 성과가 없습니다. BRIDGYX는 인도 현지에 그대로 상주하여 확보된 모든 바이어 리스트를 지속적으로 가동, 최종 총판 공급 계약 조율까지 관철해 냅니다.",
    "stagePrefix": "제 {num} 단계",
    "targetCohortsLabel": "대행 수행 가능 핵심 대상군",
    "globalReachLabel": "글로벌 연결 네트워크",
    "industries": [
      {
        "name": "헬스케어 및 생명과학",
        "icon": "hospital"
      },
      {
        "name": "뷰티 및 화장품",
        "icon": "sparkles"
      },
      {
        "name": "첨단 제조업",
        "icon": "factory"
      },
      {
        "name": "산업용 제품",
        "icon": "cpu"
      },
      {
        "name": "테크 및 엔터프라이즈 SaaS",
        "icon": "code"
      },
      {
        "name": "소비재 (CPG)",
        "icon": "shopping-bag"
      }
    ],
    "countries": [
      {
        "name": "대한민국",
        "status": "구축된 비즈니스 라인",
        "desc": "핵심 비즈니스 대표단 수임 및 다국적 바이어 협력 교류 운영"
      },
      {
        "name": "인도",
        "status": "현지 총괄 본부",
        "desc": "BRIDGYX 인도 본사, 인허가 규제 대응 실무 및 지역 총판망 통제"
      },
      {
        "name": "글로벌 예비 시장",
        "status": "전략적 타당성 검토 중",
        "desc": "일본, UAE 및 서유럽 시장을 타깃으로 하는 대외 무역 데스크 검토 진행"
      }
    ],
    "workflowSteps": [
      {
        "num": "01",
        "title": "현지 온그라운드 대리 개시",
        "desc": "BRIDGYX가 즉각적인 국내 비즈니스 채널로 역할하여 초기 소통과 인허가 세부 조건을 조율합니다."
      },
      {
        "num": "02",
        "title": "집요한 현지 밀착 팔로우업",
        "desc": "제품 샘플을 직접 배송하고, 규제 기술 문의를 해결하여 협상 흐름을 긴밀히 유지합니다."
      },
      {
        "num": "03",
        "title": "유력 후보 유통사 현장 실사",
        "desc": "인도 현지 후보 파트너사의 물류 창고 실사, 유통망 커버리지 및 자금력을 직접 분석합니다."
      },
      {
        "num": "04",
        "title": "실질 상업 조건 계약 협상",
        "desc": "수수료 구조, 마진율, 보증 조건 등 상업 계약서 초안을 조율하고 최종 유통 계약 체결을 지원합니다."
      },
      {
        "num": "05",
        "title": "인도 시장 전역 사업 확장",
        "desc": "초기 거점 지역의 실적을 기반으로 인도 전역의 주요 경제 도시로 매출 스트림을 다각화합니다."
      }
    ]
  },
  "ja": {
    "miceLabel": "営業加速のためのMICEエコシステム",
    "miceTitle": "BRIDGYX MICEビジネスエコシステム",
    "miceDesc": "MICE (会議、インセンティブ、国際学会、展示会)は単なるイベント手配や旅行ではありません。BRIDGYXはMICEを、大口バイヤーを組織的に集め、最終契約調印を確実に成立させるための「極めて高度なセールス活動」としてフルに動員します。",
    "miceElem": "エコシステム要素",
    "miceScope": "大行アプローチ中の重点産業",
    "miceCountryLabel": "実地営業拠点国",
    "categoryBadgeStrategic": "実務追跡",
    "categoryBadgeMice": "MICEカテゴリー",
    "beyondDesc": "イベント閉幕後に展開する実務追跡こそが、最終的なROIと現地進出の成否を決定づけます。BRIDGYXはサミットや招待ミッションで獲得した初期の接点を、確実にオングランドで本格取引へと成熟させます。",
    "categoryDescTemplate": "私たちはインド国内における組織的な {category} 活動を設計・指揮し、貴社の持つプロダクトや革新技術が、実質的な購買決定権を持つ主要購買部門長へ直接届くようにします。",
    "keyChannelsLabel": "中核アプローチチャネル & タッチポイント",
    "footerLeft": "大口取引獲得のための販売エンジン",
    "footerRight": "100% 現地商談実績にコミット",
    "workflowEyebrow": "アフターMICE実務追跡プロセス",
    "workflowTitle": "一過性の出会いを本格成約へ導く「実務パイプライン」",
    "workflowDesc": "多くの視察団は名刺だけを手に帰国し、実質的な進展を生まないのが現実です。私たちはインドに留まり、イベントで創出されたすべての引き合いを実直に追跡し、最終供給・ディストリビューター合意まで交渉し抜きます。",
    "stagePrefix": "フェーズ {num}",
    "targetCohortsLabel": "代表代行・重点カバー分野",
    "globalReachLabel": "グローバル事業展開マップ",
    "industries": [
      {
        "name": "医療・ライフサイエンス",
        "icon": "hospital"
      },
      {
        "name": "美容・化粧品",
        "icon": "sparkles"
      },
      {
        "name": "先進製造業",
        "icon": "factory"
      },
      {
        "name": "産業用機器",
        "icon": "cpu"
      },
      {
        "name": "テクノロジー・企業向けSaaS",
        "icon": "code"
      },
      {
        "name": "消費財（CPG）",
        "icon": "shopping-bag"
      }
    ],
    "countries": [
      {
        "name": "韓国",
        "status": "確固たる実績パイプライン",
        "desc": "中核営業団の招集・招待派遣および企業交渉の実地調整"
      },
      {
        "name": "インド",
        "status": "アジア統括ハブ拠点",
        "desc": "現地統括本社、許認可プロセスの統制、および地方の販売代理網管理"
      },
      {
        "name": "将来的な拡大予定市場",
        "status": "戦略的市場調査フェーズ",
        "desc": "日本、UAE（ドバイ）、および西欧市場をターゲットとする実務デスク調整"
      }
    ],
    "workflowSteps": [
      {
        "num": "01",
        "title": "実地オングランド代表代行",
        "desc": "インドでの最初の公式な相談窓口として、現地バイヤーからの初期対応と法規制などの条件整合を行います。"
      },
      {
        "num": "02",
        "title": "執拗なローカルフォロー",
        "desc": "製品サンプルの配送と検証、薬事技術面の質疑解決を迅速に行い、交渉プロセ스를能動的に維持します。"
      },
      {
        "num": "03",
        "title": "有力候補パートナーの開発",
        "desc": "販売代理候補企業の流通倉庫や物流体制、資金力および販売網を現地で詳細に実地監査します。"
      },
      {
        "num": "04",
        "title": "最終商業契約の締結交渉",
        "desc": "ロイヤリティ価格、マージン体系、最小発注量（MOQ）などを精査・交渉し、正式な契約締結をまとめます。"
      },
      {
        "num": "05",
        "title": "インド全国へのビジネス拡張",
        "desc": "初期ターゲット都市での実績を皮切りに、インド全土の主要ティア1・ティア2都市へと販売網をダイナミックに拡大します。"
      }
    ]
  },
  "ru": {
    "miceLabel": "ДВИГАТЕЛЬ УСКОРЕНИЯ ПРОДАЖ",
    "miceTitle": "MICE-экосистема BRIDGYX",
    "miceDesc": "MICE (Встречи, Инсентивы, Конференции, Выставки) — это не просто логистика мероприятий. В BRIDGYX мы используем MICE как инструмент продаж с высокой конверсией для обеспечения долгосрочных контрактов.",
    "miceElem": "ЭЛЕМЕНТ ЭКОСИСТЕМЫ",
    "miceScope": "АКТИВНЫЕ СЕКТОРЫ",
    "miceCountryLabel": "Операционный коридор",
    "categoryBadgeStrategic": "STRATEGIC",
    "categoryBadgeMice": "MICE CATEGORY",
    "beyondDesc": "What happens after the event determines the entire investment ROI. BRIDGYX ensures that the connections made during summits, trade missions, or incentive trips are systematically matured on-ground.",
    "categoryDescTemplate": "We orchestrate structured {category} events across India, ensuring your technology, products, or services are showcased directly to active purchasing heads.",
    "keyChannelsLabel": "KEY CHANNELS & TOUCHPOINTS",
    "footerLeft": "MICE as a pipeline engine",
    "footerRight": "100% focused on business traction",
    "workflowEyebrow": "BEYOND MICE WORKFLOW",
    "workflowTitle": "Systematic Post-Event Conversion Pipeline",
    "workflowDesc": "Most delegations return home with business cards but zero execution. We stay in the market, following up relentlessly on every lead generated during the event to secure final agreements.",
    "stagePrefix": "STAGE {num}",
    "targetCohortsLabel": "TARGET COHORTS",
    "globalReachLabel": "GLOBAL REACH",
    "industries": [
      {
        "name": "Здравоохранение и биологические науки",
        "icon": "hospital"
      },
      {
        "name": "Красота и косметика",
        "icon": "sparkles"
      },
      {
        "name": "Передовое производство",
        "icon": "factory"
      },
      {
        "name": "Промышленные товары",
        "icon": "cpu"
      },
      {
        "name": "Технологии и корпоративный SaaS",
        "icon": "code"
      },
      {
        "name": "Потребительские товары (CPG)",
        "icon": "shopping-bag"
      }
    ],
    "countries": [
      {
        "name": "Южная Корея",
        "status": "Налаженный канал",
        "desc": "Проведение торговых миссий и визитов делегаций"
      },
      {
        "name": "Индия",
        "status": "Локальный центр",
        "desc": "Штаб-квартира, регуляторные согласования и региональная дистрибуция"
      },
      {
        "name": "Перспективные рынки",
        "status": "Стратегический анализ",
        "desc": "Активный анализ рынков Японии, ОАЭ и Западной Европы"
      }
    ],
    "workflowSteps": [
      {
        "num": "01",
        "title": "Представительство на месте",
        "desc": "Мы выступаем в качестве вашего представителя, координируя требования и ранние коммуникации."
      },
      {
        "num": "02",
        "title": "Регулярная локальная работа",
        "desc": "Мы доставляем тестовые образцы, решаем технические вопросы и поддерживаем ход переговоров."
      },
      {
        "num": "03",
        "title": "Развитие партнерской сети",
        "desc": "Мы проводим аудит потенциальных партнеров, проверяя их складские мощности и сеть продаж."
      },
      {
        "num": "04",
        "title": "Согласование коммерческих условий",
        "desc": "Мы формируем ценовые соглашения, региональные наценки и готовим проекты контрактов."
      },
      {
        "num": "05",
        "title": "Расширение присутствия на рынке",
        "desc": "Мы масштабируем продажи с пилотных регионов на общенациональный индийский рынок."
      }
    ]
  },
  "zh": {
    "miceLabel": "商业销售加能加速器",
    "miceTitle": "BRIDGYX MICE 商业会展生态",
    "miceDesc": "MICE (会议、奖励旅游、国际会议、展览) 不仅是活动物流和旅行。在 BRIDGYX，我们将其作为极具商业转化率的高级销售载体，用以召集买家，确保大宗长期订单的最终调签与锁定。",
    "miceElem": "生态系统要素",
    "miceScope": "重点覆盖产业",
    "miceCountryLabel": "业务运作国家",
    "categoryBadgeStrategic": "战略拓展",
    "categoryBadgeMice": "MICE 门类",
    "beyondDesc": "会展闭幕后所采取的实地深耕决定了整项投资的最终回报率 (ROI)。BRIDGYX 确保在峰会、考察团、大展中所取得的初步客户建立，均能在地面得到系统性的开发、转化与巩固。",
    "categoryDescTemplate": "我们在印度全境精心筹备并策划体系化的 {category} 商务会展活动，确保您的核心技术、产品与服务能直观、高效地展现在拥有核心决策权的采购总监与大客户面前。",
    "keyChannelsLabel": "核心沟通管道与商务接触点",
    "footerLeft": "会展作为强转化商业开发渠道",
    "footerRight": "100% 聚焦于落地业务实绩",
    "workflowEyebrow": "会展后的商业合同闭环工作流",
    "workflowTitle": "系统性的会展后商业合同转化闭环",
    "workflowDesc": "绝大多数代表团在会展闭幕后，带回了满箱的名刺却在执行端彻底脱钩。我们留在印度本地市场，对展会中获取的每一条销售线索进行高频、执着的跟进落实，直至签署最终贸易合同。",
    "stagePrefix": "第 {num} 阶段",
    "targetCohortsLabel": "代表处重点覆盖产业群",
    "globalReachLabel": "亚太及国际业务版图",
    "industries": [
      {
        "name": "医疗与生命科学",
        "icon": "hospital"
      },
      {
        "name": "美容与化妆品",
        "icon": "sparkles"
      },
      {
        "name": "先进制造",
        "icon": "factory"
      },
      {
        "name": "工业产品",
        "icon": "cpu"
      },
      {
        "name": "技术与企业级 SaaS",
        "icon": "code"
      },
      {
        "name": "消费品 (CPG)",
        "icon": "shopping-bag"
      }
    ],
    "countries": [
      {
        "name": "韩国",
        "status": "熟成业务渠道",
        "desc": "核心会展招商引资及企业高级商务代表团"
      },
      {
        "name": "印度",
        "status": "本地核心执行枢纽",
        "desc": "亚太综合总部、法规通道协调以及印全境销售通路调控"
      },
      {
        "name": "未来战略布局市场",
        "status": "战略评估阶段",
        "desc": "针对日本、阿联酋和西欧市场的正式商业可行性论证"
      }
    ],
    "workflowSteps": [
      {
        "num": "01",
        "title": "本土驻点商业代办起跑",
        "desc": "充当直接的国内商业联络窗口，管控前期的企业沟通并锁定首期战略指标。"
      },
      {
        "num": "02",
        "title": "执着精细的本地追踪",
        "desc": "投递定制化的产品样品包，解决对口的技术法规咨询，确保商业洽谈流程始终高频活跃。"
      },
      {
        "num": "03",
        "title": "对口销售伙伴甄选与审计",
        "desc": "实地审计具有实力和意向的总代候选，精细核查其仓储物流、销售团队和分销网络。"
      },
      {
        "num": "04",
        "title": "实质性销售契约与条款谈判",
        "desc": "设计完备的本土价格与毛利分配体系，协商首期订货额，敲定并草拟最终的官方销售合同。"
      },
      {
        "num": "05",
        "title": "多层级市场梯次拓展",
        "desc": "将业务网络从初始的一级核心城市快速复制到全印多层级二线消费市场，拉升订货额（PO）。"
      }
    ]
  },
  "ar": {
    "miceLabel": "محرك لتسريع المبيعات",
    "miceTitle": "منظومة MICE للنمو التجاري من BRIDGYX",
    "miceDesc": "منظومة MICE (الاجتماعات، الحوافز، المؤتمرات، المعارض) ليست مجرد خدمات لوجستية. في BRIDGYX، نستخدم MICE كقناة مبيعات عالية التحويل لجمع كبار المشترين وتأمين عقود طويلة الأجل ومؤكدة.",
    "miceElem": "عنصر المنظومة",
    "miceScope": "القطاعات الرئيسية المغطاة",
    "miceCountryLabel": "دول العمليات والنمو",
    "categoryBadgeStrategic": "استراتيجي",
    "categoryBadgeMice": "فئة المعارض",
    "beyondDesc": "ما يحدث بعد انتهاء المعارض هو الذي يحدد عائد الاستثمار. تضمن BRIDGYX رعاية وتطوير الاتصالات التي تمت خلال القمم والبعثات التجارية بشكل منهجي على الأرض.",
    "categoryDescTemplate": "نحن ننظم فعاليات {category} المنهجية في جميع أنحاء الهند، مما يضمن عرض التكنولوجيا والمنتجات الخاصة بك مباشرة أمام مسؤولي الشراء الفعليين.",
    "keyChannelsLabel": "القنوات الرئيسية ونقاط الاتصال",
    "footerLeft": "قناة مبيعات عالية التحويل",
    "footerRight": "مرتبط 100% بالنتائج على الأرض",
    "workflowEyebrow": "مخطط تدفق ما بعد المعارض MICE",
    "workflowTitle": "منظومة تحويل اتصالات المعارض لتعاقدات مستمرة",
    "workflowDesc": "تعود معظم الوفود التجارية ببطاقات العمل فقط ودون تنفيذ فعلي. نحن نبقى في السوق، ونتابع كل عميل محتمل تم الحصول عليه أثناء الفعالية لتأمين الاتفاقيات التجارية النهائية.",
    "stagePrefix": "المرحلة {num}",
    "targetCohortsLabel": "القطاعات الرئيسية المغطاة",
    "globalReachLabel": "قنوات المشترين العالمية",
    "industries": [
      {
        "name": "الرعاية الصحية وعلوم الحياة",
        "icon": "hospital"
      },
      {
        "name": "الجمال ومستحضرات التجميل",
        "icon": "sparkles"
      },
      {
        "name": "التصنيع المتقدم",
        "icon": "factory"
      },
      {
        "name": "المنتجات الصناعية",
        "icon": "cpu"
      },
      {
        "name": "التكنولوجيا والبرمجيات المؤسسية SaaS",
        "icon": "code"
      },
      {
        "name": "السلع الاستهلاكية المعبأة (CPG)",
        "icon": "shopping-bag"
      }
    ],
    "countries": [
      {
        "name": "كوريا الجنوبية",
        "status": "مسار تجاري نشط",
        "desc": "تنظيم البعثات التجارية والوفود المؤسسية"
      },
      {
        "name": "الهند",
        "status": "المقر الإقليمي",
        "desc": "مقر الشركة، تنسيقات الموافقات، وإدارة شبكات التوزيع"
      },
      {
        "name": "أسواق التوسع المستقبلية",
        "status": "دراسة استراتيجية جارية",
        "desc": "مراجعة المكاتب التجارية النشطة لليابان، الإمارات، وغرب أوروبا"
      }
    ],
    "workflowSteps": [
      {
        "num": "01",
        "title": "التمثيل المباشر على الأرض",
        "desc": "نعمل كحلقة وصل محلية فورية، لإدارة اتصالات المرحلة المبكرة وتنسيق المتطلبات."
      },
      {
        "num": "02",
        "title": "متابعة محلية مستمرة",
        "desc": "توصيل عينات المنتجات المخصصة للمشترين، وتذليل الصعاب الفنية واستمرار نشاط المفاوضات."
      },
      {
        "num": "03",
        "title": "تطوير واختيار الشركاء",
        "desc": "تدقيق وتدقيق الموزعين والشركاء المحليين المحتملين، ومراجعة قدرات المستودعات والتوزيع."
      },
      {
        "num": "04",
        "title": "المفاوضات التجارية وإبرام العقود",
        "desc": "تحديد شروط الأسعار المحلية، هوامش الربح للمحافظات، وصياغة العقود التجارية النهائية."
      },
      {
        "num": "05",
        "title": "التوسع والنمو في السوق",
        "desc": "توسيع نطاق المبيعات من المناطق التجريبية الأولى إلى شبكة تجارية تغطي الهند بالكامل."
      }
    ]
  }
};

export function getLocalizedMiceCategories(
  language: LanguageCode
): LocalizedMiceCategory[] {
  return miceCategoriesByLanguage[language] || miceCategoriesByLanguage.en;
}

export function getMiceEcosystemTranslations(
  language: LanguageCode
): MiceEcosystemTranslations {
  return miceContentByLanguage[language] || miceContentByLanguage.en;
}

export function formatMiceCategoryDesc(
  template: string,
  categoryTitle: string,
  language: LanguageCode
): string {
  const value = language === "en" ? categoryTitle.toLowerCase() : categoryTitle;
  return template.replace("{category}", value);
}

export function formatMiceStageLabel(template: string, num: string): string {
  return template.replace("{num}", num);
}
