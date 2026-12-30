import type { LanguageCode } from '../../translations';

export interface HomeHubCardItem {
  id: 'whoWeAre' | 'whatWeDo' | 'whyExists' | 'premium';
  title: string;
  desc: string;
}

export interface HomeHubPillarItem {
  number: string;
  title: string;
  desc: string;
  tag: string;
}

export interface InitiativeTranslation {
  industry: string;
  subType: string;
  description: string;
  phase: string;
}

export interface HomeHubTranslations {
  heroBadge: string;
  heroTitle1: string;
  heroTitle2: string;
  heroDesc: string;
  btnStartConversation: string;
  btnExplorePrograms: string;
  quickTrustText: string;
  whoWeAreLabel: string;
  whoWeAreTitle: string;
  whoWeAreDesc1: string;
  whoWeAreDesc2: string;
  whoWeAreQuote: string;
  coreCards: HomeHubCardItem[];
  pillarsLabel: string;
  pillarsTitle: string;
  pillarsDesc: string;
  pillars: HomeHubPillarItem[];
  pipelineLabel: string;
  pipelineTitle: string;
  pipelineDesc: string;
  btnRepCase: string;
  industriesSectionLabel: string;
  industriesSectionTitle: string;
  industriesSectionDesc: string;
  btnViewAllIndustries: string;
  industryGuideLabel: string;
  ctaTitle: string;
  ctaDesc: string;
  btnContactOurDesk: string;
  btnWhyRep: string;
}

export const homeHubTranslations: Record<LanguageCode, HomeHubTranslations> = {
  en: {
    heroBadge: 'India Growth Partner • Established 2026',
    heroTitle1: 'Markets are not entered.',
    heroTitle2: 'Markets are built.',
    heroDesc:
      'Enter the Indian market with BRIDGYX — your India market entry consulting and business development execution partner. We execute distributor identification, buyer outreach, and local representation on the ground with real accountability.',
    btnStartConversation: 'Discuss Your India Market Entry',
    btnExplorePrograms: 'Explore Programs',
    quickTrustText:
      'Representing international manufacturers, exporters, and B2B suppliers across South Korea, Japan, Germany, the UK, France, Italy, the Netherlands, Sweden, Switzerland, Singapore, and the USA.',
    whoWeAreLabel: 'WHO WE ARE',
    whoWeAreTitle: 'Business development is a profession, not just a corporate function.',
    whoWeAreDesc1:
      'Most companies attempting to enter India suffer from scattered advisory, disconnected agency vendor networks, and lack of accountability. They receive thick reports but fail on execution.',
    whoWeAreDesc2:
      'BRIDGYX represents your single source of truth and execution on the ground. We work under your brand banner, deploying proven local commercial networks to scale distribution and build OEM accounts.',
    whoWeAreQuote:
      'Our positioning is clear: we are a dedicated Global Business Development Firm, serving as your in-house commercial team in India.',
    coreCards: [
      {
        id: 'whoWeAre',
        title: 'Who We Are',
        desc: 'An India market entry consulting and global business development firm. We operate on the ground, turning market opportunities into durable Indian business partnerships.',
      },
      {
        id: 'whatWeDo',
        title: 'What We Do',
        desc: 'We execute the full commercial lifecycle: India market research, industry and competitor analysis, Indian distributor and importer identification, buyer outreach, B2B meeting arrangement, and contract negotiation.',
      },
      {
        id: 'whyExists',
        title: 'Why BRIDGYX Exists',
        desc: 'Because advice is cheap, but execution is rare. India is highly fragmented; we eliminate agency layers by acting as your local business development partner with hospitals, OEMs, importers, and retail networks.',
      },
      {
        id: 'premium',
        title: 'Our Premium Stature',
        desc: 'We commit to extreme ownership. We are not a digital marketing agency, recruitment firm, or general trading company — we represent your brand directly to establish lasting sales channels in India.',
      },
    ],
    pillarsLabel: 'THE CORE PILLARS',
    pillarsTitle: 'Why Representation Matters',
    pillarsDesc:
      'We operate strictly according to four core commitments that differentiate BRIDGYX from consultants.',
    pillars: [
      {
        number: '01',
        title: 'Direct Accountability',
        desc: 'No nested vendors. Your designated manager works solely for you under our secure executive compliance framework.',
        tag: 'OUTPUT-DRIVEN',
      },
      {
        number: '02',
        title: 'Regulatory Integrity',
        desc: 'Fast-tracked CDSCO and custom audits. We coordinate certifications directly with central regulators without brokerage loops.',
        tag: 'ACTIVE ADVOCACY',
      },
      {
        number: '03',
        title: 'Commercial Penetration',
        desc: 'On-the-ground enterprise outreach. Direct access to hospitals, multi-brand retail doors, and major OEMs.',
        tag: 'WARM TRUST NETWORK',
      },
      {
        number: '04',
        title: 'Revenue Realization',
        desc: 'We do not deliver reports. We deliver executed distributor agreements, purchase orders, and commercial contracts.',
        tag: 'STABLE ROADMAPS',
      },
    ],
    pipelineLabel: 'ACTIVE MARKET EXECUTION',
    pipelineTitle: 'Current In-Market Initiatives',
    pipelineDesc:
      'Live commercial representation mandates advancing across core Indian sectors.',
    btnRepCase: 'Why Representation',
    industriesSectionLabel: 'INDIA MARKET ENTRY BY SECTOR',
    industriesSectionTitle: 'Priority Industries We Represent',
    industriesSectionDesc:
      'Explore dedicated India distributor identification, importer outreach, and market-entry strategies across core international B2B sectors.',
    btnViewAllIndustries: 'View All Industries',
    industryGuideLabel: 'India Market Entry Guide',
    ctaTitle: 'Ready to Build Your Commercial Presence in India?',
    ctaDesc:
      'Deploy BRIDGYX on-the-ground representation. We execute your growth strategy, secure key distributors, and establish your permanent market footprint.',
    btnContactOurDesk: 'Contact Our Desk',
    btnWhyRep: 'Why Representation Works',
  },
  es: {
    heroBadge: 'Socio de Crecimiento en India • Est. 2026',
    heroTitle1: 'A los mercados no se ingresa.',
    heroTitle2: 'Los mercados se construyen.',
    heroDesc:
      'Inicie su representación de crecimiento comercial con BRIDGYX. No asesoramos desde lejos — representamos su marca sobre el terreno con responsabilidad real, ejecución y profunda confianza corporativa.',
    btnStartConversation: 'Iniciar una Conversación',
    btnExplorePrograms: 'Explorar Programas',
    quickTrustText:
      'Con la confianza de empresas ambiciosas en salud, consumo, manufactura, belleza, cosmética y tecnología en Corea del Sur, Japón, Europa, Asia y EE. UU.',
    whoWeAreLabel: 'QUIÉNES SOMOS',
    whoWeAreTitle: 'El desarrollo de negocios es una profesión, no solo una función corporativa.',
    whoWeAreDesc1:
      'La mayoría de las empresas que intentan ingresar a la India sufren de asesoría dispersa, redes de agencias desconectadas y falta de responsabilidad. Reciben informes extensos pero fallan en la ejecución.',
    whoWeAreDesc2:
      'BRIDGYX representa su única fuente de verdad y ejecución sobre el terreno. Trabajamos bajo el estandarte de su marca, desplegando redes comerciales locales probadas para escalar la distribución.',
    whoWeAreQuote:
      'Nuestra posición es clara: somos una firma dedicada de Desarrollo de Negocios Globales, actuando como su equipo comercial interno en India.',
    coreCards: [
      {
        id: 'whoWeAre',
        title: 'Quiénes Somos',
        desc: 'Una firma líder en desarrollo de negocios globales y representación de mercado en India. Operamos sobre el terreno para traducir oportunidades en alianzas comerciales sostenibles.',
      },
      {
        id: 'whatWeDo',
        title: 'Qué Hacemos',
        desc: 'Gestionamos todo el ciclo comercial: mapeo local de mercado, contacto corporativo, posicionamiento de producto, auditoría de distribuidores, negociación de contratos y cumplimiento.',
      },
      {
        id: 'whyExists',
        title: 'Por qué Existe BRIDGYX',
        desc: 'Porque la asesoría es barata, pero la ejecución es rara. India está muy fragmentada; eliminamos intermediarios actuando como su defensor ejecutivo directo con hospitales y redes de distribución.',
      },
      {
        id: 'premium',
        title: 'Nuestra Estatura Premium',
        desc: 'Creemos en la propiedad extrema. Cuando nos comprometemos a representar su marca, sus logros son los nuestros. Mantenemos un enfoque de cero compromisos en representación ejecutiva.',
      },
    ],
    pillarsLabel: 'PILARES FUNDAMENTALES',
    pillarsTitle: 'Por Qué Importa la Representación',
    pillarsDesc:
      'Operamos estrictamente según cuatro compromisos clave que diferencian a BRIDGYX de los consultores.',
    pillars: [
      {
        number: '01',
        title: 'Responsabilidad Directa',
        desc: 'Sin subcontrataciones. Su gerente designado trabaja exclusivamente para usted bajo nuestro marco de cumplimiento ejecutivo.',
        tag: 'RESPONSABILIDAD',
      },
      {
        number: '02',
        title: 'Integridad Regulatoria',
        desc: 'Auditorías personalizadas y CDSCO aceleradas. Coordinamos certificaciones directamente con reguladores centrales.',
        tag: 'INTEGRIDAD',
      },
      {
        number: '03',
        title: 'Penetración Comercial',
        desc: 'Alcance empresarial sobre el terreno. Acceso directo a hospitales, tiendas minoristas y fabricantes de equipos originales (OEM).',
        tag: 'PENETRACIÓN',
      },
      {
        number: '04',
        title: 'Realización de Ingresos',
        desc: 'No entregamos informes. Entregamos acuerdos de distribución ejecutados, órdenes de compra y contratos comerciales.',
        tag: 'REALIZACIÓN',
      },
    ],
    pipelineLabel: 'EJECUCIÓN ACTIVA EN EL MERCADO',
    pipelineTitle: 'Iniciativas Actuales en el Mercado',
    pipelineDesc: 'Mandatos activos de representación comercial avanzando en sectores clave de la India.',
    btnRepCase: 'Por Qué Representación',
    industriesSectionLabel: 'ENTRADA AL MERCADO DE INDIA POR SECTOR',
    industriesSectionTitle: 'Industrias Prioritarias que Representamos',
    industriesSectionDesc:
      'Explore estrategias dedicadas de identificación de distribuidores, contacto con importadores y entrada al mercado en sectores B2B clave.',
    btnViewAllIndustries: 'Ver Todas las Industrias',
    industryGuideLabel: 'Guía de Entrada al Mercado de India',
    ctaTitle: '¿Listo para establecer su presencia comercial en la India?',
    ctaDesc:
      'Despliegue la representación sobre el terreno de BRIDGYX. Ejecutamos su estrategia de crecimiento, aseguramos distribuidores clave y establecemos su presencia permanente en el mercado.',
    btnContactOurDesk: 'Contactar a Nuestra Mesa',
    btnWhyRep: 'Por Qué Funciona la Representación',
  },
  fr: {
    heroBadge: 'Partenaire de Croissance en Inde • Établi en 2026',
    heroTitle1: 'On ne pénètre pas les marchés.',
    heroTitle2: 'On les construit.',
    heroDesc:
      'Démarrez votre représentation de croissance commerciale avec BRIDGYX. Nous ne conseillons pas de loin — nous représentons votre marque sur le terrain avec responsabilité, exécution et une profonde confiance.',
    btnStartConversation: 'Démarrer une Conversation',
    btnExplorePrograms: 'Explorer les Programmes',
    quickTrustText:
      "Approuvé par des entreprises ambitieuses de la santé, de la consommation, de l'industrie, de la beauté et de la technologie en Corée du Sud, au Japon, en Europe, en Asie et aux États-Unis.",
    whoWeAreLabel: 'QUI SOMMES-NOUS',
    whoWeAreTitle: "Le développement commercial est un métier, pas seulement une fonction d'entreprise.",
    whoWeAreDesc1:
      "La plupart des entreprises qui tentent d'entrer en Inde souffrent de conseils dispersés, de réseaux d'agences déconnectés et d'un manque de responsabilité. Elles reçoivent des rapports épais mais échouent dans l'exécution.",
    whoWeAreDesc2:
      'BRIDGYX représente votre unique source de vérité et d’exécution sur le terrain. Nous travaillons sous votre marque, déployant des réseaux commerciaux locaux éprouvés pour accroître la distribution.',
    whoWeAreQuote:
      'Notre positionnement est clair : nous sommes un cabinet dédié au développement commercial mondial, agissant en tant que votre équipe commerciale interne en Inde.',
    coreCards: [
      {
        id: 'whoWeAre',
        title: 'Qui Sommes-Nous',
        desc: 'Un cabinet de premier plan en développement commercial mondial et représentation de marché en Inde. Nous opérons sur le terrain pour traduire vos opportunités en partenariats durables.',
      },
      {
        id: 'whatWeDo',
        title: 'Ce Que Nous Faisons',
        desc: "Nous gérons l'ensemble du cycle commercial : cartographie locale du marché, démarchage, positionnement du produit, audit des distributeurs, négociation de contrats et conformité.",
      },
      {
        id: 'whyExists',
        title: 'Pourquoi BRIDGYX Existe',
        desc: "Parce que les conseils ne coûtent rien, mais l'exécution est rare. L'Inde est très fragmentée ; nous éliminons les intermédiaires en agissant comme votre défenseur exécutif direct auprès des hôpitaux et réseaux.",
      },
      {
        id: 'premium',
        title: 'Notre Stature Premium',
        desc: 'Nous croyons en la responsabilité absolue. Lorsque nous nous engageons à représenter votre marque, vos jalons deviennent les nôtres. Nous maintenons une approche sans compromis.',
      },
    ],
    pillarsLabel: 'PILLES ESSENTIELS',
    pillarsTitle: 'Pourquoi la Représentation Importe',
    pillarsDesc:
      'Nous opérons strictement selon quatre engagements clés qui différencient BRIDGYX des simples consultants.',
    pillars: [
      {
        number: '01',
        title: 'Responsabilité Directe',
        desc: 'Pas de sous-traitance. Votre responsable dédié travaille exclusivement pour vous sous notre charte de conformité exécutive.',
        tag: 'RESPONSABILITÉ',
      },
      {
        number: '02',
        title: 'Intégrité Réglementaire',
        desc: 'Audits personnalisés et CDSCO accélérés. Nous coordonnons les certifications directement avec les régulateurs centraux.',
        tag: 'INTÉGRITÉ',
      },
      {
        number: '03',
        title: 'Pénétration Commerciale',
        desc: 'Démarchage sur le terrain. Accès direct aux hôpitaux, à la vente au détail multimarque et aux principaux équipementiers.',
        tag: 'PÉNÉTRATION',
      },
      {
        number: '04',
        title: 'Réalisation des Revenus',
        desc: 'Nous ne livrons pas de rapports. Nous livrons des accords de distribution signés, des bons de commande et des contrats commerciaux.',
        tag: 'RÉALISATION',
      },
    ],
    pipelineLabel: 'EXÉCUTION ACTIVE SUR LE MARCHÉ',
    pipelineTitle: 'Initiatives Actuelles sur le Terrain',
    pipelineDesc: 'Mandats de représentation commerciale actifs progressant dans les secteurs clés en Inde.',
    btnRepCase: 'Pourquoi la Représentation',
    industriesSectionLabel: 'ENTRÉE SUR LE MARCHÉ INDIEN PAR SECTEUR',
    industriesSectionTitle: 'Industries Prioritaires Représentées',
    industriesSectionDesc:
      'Découvrez nos stratégies dédiées d’identification de distributeurs, de prospection d’importateurs et d’entrée sur le marché indien.',
    btnViewAllIndustries: 'Voir Toutes les Industries',
    industryGuideLabel: 'Guide d’Entrée en Inde',
    ctaTitle: 'Prêt à établir votre présence commerciale en Inde ?',
    ctaDesc:
      'Déployez la représentation sur le terrain de BRIDGYX. Nous exécutons votre stratégie de croissance, sécurisons les distributeurs clés et établissons votre présence permanente sur le marché.',
    btnContactOurDesk: 'Contacter Notre Bureau',
    btnWhyRep: 'Pourquoi la Représentation Fonctionne',
  },
  de: {
    heroBadge: 'Wachstumspartner für Indien • Gegründet 2026',
    heroTitle1: 'Märkte betritt man nicht.',
    heroTitle2: 'Märkte werden gebaut.',
    heroDesc:
      'Starten Sie Ihre kommerzielle Vertretung mit BRIDGYX. Wir beraten nicht aus der Ferne — wir vertreten Ihre Marke vor Ort mit echter Verantwortung, Umsetzung und tiefem Vertrauen.',
    btnStartConversation: 'Gespräch beginnen',
    btnExplorePrograms: 'Programme erkunden',
    quickTrustText:
      'Vertraut von ambitionierten Unternehmen aus Gesundheit, Konsum, Fertigung, Kosmetik und Tech in Südkorea, Japan, Europa, Asien und den USA.',
    whoWeAreLabel: 'WER WIR SIND',
    whoWeAreTitle: 'Geschäftsentwicklung ist ein Beruf, nicht nur eine Unternehmensfunktion.',
    whoWeAreDesc1:
      'Die meisten Unternehmen, die versuchen, in Indien Fuß zu fassen, leiden unter zerstreuter Beratung, unkoordinierten Agenturnetzwerken und mangelnder Verantwortung. Sie erhalten dicke Berichte, scheitern aber an der Ausführung.',
    whoWeAreDesc2:
      'BRIDGYX ist Ihre einzige Quelle für Wahrheit und Umsetzung vor Ort. Wir arbeiten unter Ihrer Marke und nutzen bewährte lokale Netzwerke, um den Vertrieb zu skalieren.',
    whoWeAreQuote:
      'Unsere Positionierung ist klar: Wir sind ein dediziertes globales Geschäftsentwicklungsunternehmen, das als Ihr internes Vertriebsteam in Indien agiert.',
    coreCards: [
      {
        id: 'whoWeAre',
        title: 'Wer Wir Sind',
        desc: 'Ein führendes Unternehmen für globale Geschäftsentwicklung und Marktvertretung in Indien. Wir arbeiten vor Ort, um Kundenchancen in nachhaltige Partnerschaften umzuwandeln.',
      },
      {
        id: 'whatWeDo',
        title: 'Was Wir Tun',
        desc: 'Wir verwalten den gesamten kommerziellen Lebenszyklus: lokale Marktanalysen, Kundenansprache, Produktpositionierung, Händler-Audits, Vertragsverhandlungen und Compliance.',
      },
      {
        id: 'whyExists',
        title: 'Warum es BRIDGYX gibt',
        desc: 'Weil Ratschläge billig sind, aber Umsetzung selten ist. Indien ist stark fragmentiert; wir beseitigen Zwischenstufen, indem wir direkt für Sie bei Krankenhäusern, OEMs oder Handelsnetzwerken eintreten.',
      },
      {
        id: 'premium',
        title: 'Unser Premium-Anspruch',
        desc: 'Wir glauben an kompromisslose Verantwortung. Wenn wir uns verpflichten, Ihre Marke zu vertreten, sind Ihre Meilensteine auch unsere. Wir machen keine Kompromisse bei der Vertretung.',
      },
    ],
    pillarsLabel: 'KERNPFEILER',
    pillarsTitle: 'Warum Vertretung entscheidend ist',
    pillarsDesc:
      'Wir arbeiten streng nach vier Kernverpflichtungen, die BRIDGYX von klassischen Beratern unterscheiden.',
    pillars: [
      {
        number: '01',
        title: 'Direkte Verantwortung',
        desc: 'Keine Subunternehmer. Ihr dedizierter Manager arbeitet ausschließlich für Sie unter unserem strengen Compliance-Rahmen.',
        tag: 'RECHENSCHAFTSPFLICHT',
      },
      {
        number: '02',
        title: 'Regulatorische Integrität',
        desc: 'Beschleunigte CDSCO- und Zoll-Audits. Wir koordinieren Zertifizierungen direkt mit den zentralen Behörden ohne Zwischenhändler.',
        tag: 'INTEGRITÄT',
      },
      {
        number: '03',
        title: 'Marktdurchdringung',
        desc: 'Aktiver Vertrieb vor Ort. Direkter Zugang zu Krankenhäusern, Einzelhandelsketten und führenden Industrie-OEMs.',
        tag: 'DURCHDRINGUNG',
      },
      {
        number: '04',
        title: 'Umsatzrealisierung',
        desc: 'Wir liefern keine Berichte. Wir liefern unterzeichnete Händlerverträge, Bestellungen und kommerzielle Abschlüsse.',
        tag: 'REALISIERUNG',
      },
    ],
    pipelineLabel: 'AKTIVE MARKTUMSETZUNG',
    pipelineTitle: 'Aktuelle Initiativen im Markt',
    pipelineDesc: 'Laufende Vertretungsmandate in zentralen indischen Wachstumsbranchen.',
    btnRepCase: 'Warum Vertretung',
    industriesSectionLabel: 'MARKTEINTRITT IN INDIEN NACH BRANCHE',
    industriesSectionTitle: 'Prioritätsbranchen, die wir vertreten',
    industriesSectionDesc:
      'Entdecken Sie spezialisierte Strategien zur Händlersuche, Importeur-Akquise und zum Markteintritt in Indien.',
    btnViewAllIndustries: 'Alle Branchen ansehen',
    industryGuideLabel: 'Indien-Markteintrittsleitfaden',
    ctaTitle: 'Bereit, Ihre kommerzielle Präsenz in Indien aufzubauen?',
    ctaDesc:
      'Nutzen Sie die Vor-Ort-Vertretung von BRIDGYX. Wir führen Ihre Wachstumsstrategie aus, sichern wichtige Vertriebspartner und etablieren Ihre dauerhafte Marktpräsenz.',
    btnContactOurDesk: 'Kontaktieren Sie unseren Desk',
    btnWhyRep: 'Warum Repräsentanz funktioniert',
  },
  ko: {
    heroBadge: '인도 비즈니스 성장 파트너 • 2026년 설립',
    heroTitle1: '시장은 진입하는 것이 아닙니다.',
    heroTitle2: '시장은 구축하는 것입니다.',
    heroDesc:
      'BRIDGYX와 함께 인도 시장 내 상업적 대리 성장을 시작하십시오. 당사는 멀리서 자문만 제공하지 않습니다. 철저한 책임감, 강한 실행력, 깊은 신뢰를 바탕으로 현장에서 직접 귀사의 브랜드를 대리합니다.',
    btnStartConversation: '비즈니스 상담 시작',
    btnExplorePrograms: '프로그램 둘러보기',
    quickTrustText:
      '대한민국, 일본, 유럽, 아시아, 미국 전역의 헬스케어, 소비재, 제조업, 뷰티, 화장품, 테크 분야 기업들이 신뢰하는 비즈니스 대리 파트너.',
    whoWeAreLabel: '회사 소개',
    whoWeAreTitle: '비즈니스 개발은 단순한 직무가 아닌, 전문 지식과 네트워크를 요하는 전문직입니다.',
    whoWeAreDesc1:
      '인도 시장 진입을 시도하는 대다수 기업들은 산발적인 자문, 현지 대행사 간의 소통 부재, 불분명한 책임 소재로 난항을 겪고 있습니다. 두꺼운 보고서만 받아볼 뿐, 정작 실행 단계에서 실패합니다.',
    whoWeAreDesc2:
      'BRIDGYX는 인도 현지에서 귀사의 단일 실행 파트너로 기능합니다. 귀사의 브랜드 이름으로 현지에서 직접 활동하며, 검증된 영업 네트워크를 가동하여 유통 및 위탁생산(OEM) 실적을 끌어올립니다.',
    whoWeAreQuote:
      '당사의 포지셔닝은 명확합니다. 당사는 귀사의 인도 현지 법인 또는 비즈니스 개발 팀 역할을 완전히 대체하는 글로벌 사업 개발 전문 기업입니다.',
    coreCards: [
      {
        id: 'whoWeAre',
        title: '회사 개요',
        desc: '인도 내 최고의 글로벌 비즈니스 개발 및 시장 대리 기업입니다. 현장에서 발로 뛰며 고객사 기회를 지속 가능한 실질 계약 및 매출로 전환합니다.',
      },
      {
        id: 'whatWeDo',
        title: '핵심 역할',
        desc: '인도 시장 조사, 타깃 바이어 발굴 및 피칭, 제품 현지화 포지셔닝, 1차 유통망 실사, 판매 계약 협상 및 컴플라이언스 감사 등 비즈니스 개발의 전 과정을 총괄합니다.',
      },
      {
        id: 'whyExists',
        title: 'BRIDGYX의 가치',
        desc: '말뿐인 컨설팅은 흔하지만 책임 있는 실행은 드뭅니다. 복잡하고 파편화된 인도 시장에서 의료기관, OEM 제조사, 대형 유통 채널과 직접 소통해 성과를 만듭니다.',
      },
      {
        id: 'premium',
        title: '최상급 비즈니스 품격',
        desc: '당사는 철저한 책임 의식을 추구합니다. 귀사 브랜드 대리를 수임하는 즉시 귀사의 마일스톤은 곧 당사의 실적이 됩니다. 타협 없는 전문 비즈니스 개발 서비스를 보장합니다.',
      },
    ],
    pillarsLabel: '핵심 4대 필러',
    pillarsTitle: '현지 비즈니스 대리가 필수적인 이유',
    pillarsDesc:
      '컨설팅사들과 명확히 차별화되는 BRIDGYX의 4가지 핵심 가치와 이행 조항입니다.',
    pillars: [
      {
        number: '01',
        title: '일원화된 직접 책임',
        desc: '하청 대행사를 쓰지 않습니다. 배정된 전담 매니저가 당사의 철저한 준법 프레임워크 아래 오직 귀사만을 위해 일합니다.',
        tag: '책임경영',
      },
      {
        number: '02',
        title: '신속한 인허가 조율',
        desc: 'CDSCO 의료기기 등록 및 통관 감사 처리 속도를 극대화합니다. 중간 브로커 없이 중앙 규제 기관과 직접 인증 업무를 조율합니다.',
        tag: '규제 준수',
      },
      {
        number: '03',
        title: '인도 전역 유통망 장악',
        desc: '온그라운드 기업 아웃리치를 수행합니다. 종합병원, 대형 뷰티/H&B 리테일 스토어, 대형 OEM 제조사와의 다이렉트 컨택트.',
        tag: '시장 개척',
      },
      {
        number: '04',
        title: '실질적 매출 창출',
        desc: '단순 시장 조사 보고서가 아닌, 서명된 총판 계약서, 공식 발주서(PO), 대형 공급 계약 실적을 직접 인도해 드립니다.',
        tag: '매출 실현',
      },
    ],
    pipelineLabel: '현장 비즈니스 실행 현황',
    pipelineTitle: '진행 중인 인도 시장 프로젝트',
    pipelineDesc: '주요 인도 산업군 전반에서 활발히 진행 중인 상업 대리 프로젝트입니다.',
    btnRepCase: '현지 대리 모델 보기',
    industriesSectionLabel: '산업별 인도 시장 진입',
    industriesSectionTitle: '주요 전담 산업 분야',
    industriesSectionDesc:
      '글로벌 B2B 공급사를 위한 인도 유통사 발굴, 수입사 아웃리치 및 산업별 맞춤 시장 진입 전략을 확인하십시오.',
    btnViewAllIndustries: '전체 산업 보기',
    industryGuideLabel: '인도 시장 진입 가이드',
    ctaTitle: '인도 내 상업적 입지를 구축할 준비가 되셨습니까?',
    ctaDesc:
      'BRIDGYX의 현지 밀착형 대행을 가동하십시오. 당사는 귀사의 성장 전략을 실행하고, 핵심 유통망을 확보하며, 영구적인 시장 입지를 수립합니다.',
    btnContactOurDesk: '당사 데스크에 문의',
    btnWhyRep: '현지 대행이 작동하는 이유',
  },
  ja: {
    heroBadge: 'インド市場 専任成長パートナー • 2026年創立',
    heroTitle1: '市場は参入するものではない。',
    heroTitle2: '市場は「構築」するものだ。',
    heroDesc:
      'BRIDGYXとともに、インドでの持続的な事業代表グロースを開始してください。私たちは遠くから提言するだけのコンサルタントではありません。高い責任感、迅速な実行、深い信頼に基づき、現地で貴社ブランドの事業活動を直接代行します。',
    btnStartConversation: '商談を開始する',
    btnExplorePrograms: 'プログラムを探る',
    quickTrustText:
      '韓国、日本、欧州、アジア、米国全域のヘルスケア、消費財、製造業、ビューティー、化粧品、ITテクノロジー企業のインド進出を支える信頼のパートナー。',
    whoWeAreLabel: '私たちについて',
    whoWeAreTitle: 'ビジネス開発は単なる企業の機能ではなく、高度な専門職です。',
    whoWeAreDesc1:
      'インド進出を試みる企業の多くは、バラバラの助言、連携のない代理店ネットワーク、そして現地での当事者意識の欠如に苦しんでいます。分厚い報告書は受け取っても、実行段階で失敗するのが現実です。',
    whoWeAreDesc2:
      'BRIDGYXは、インド現地における貴社の「唯一の実行機関」です。貴社のブランド名のもと現地で直接活動し、確立された独自の営業・物流網を稼働させて総代理店開拓やOEM契約を早期に獲得します。',
    whoWeAreQuote:
      '私たちの立ち位置は極めてシンプルです。私たちは、貴社のインハウス営業部・現地法人として機能する、実務特化型のビジネス開発・大口販路開拓企業です。',
    coreCards: [
      {
        id: 'whoWeAre',
        title: '会社概要',
        desc: 'インド国内における高水準のグローバル事業開発・営業大行会社です。現地に常駐し、クライアント企業の持つ商機を安定的かつ継続的な売上・パートナーシップへと変換します。',
      },
      {
        id: 'whatWeDo',
        title: '主要業務',
        desc: '現地市場の精緻な分析、キーマン・バイヤー選定、バリュープロポジション構築、有力代理店の実地監査、取引契約交渉、各種規制コンプライアンス等、進出実務の全工程をリードします。',
      },
      {
        id: 'whyExists',
        title: '私たちの存在意義',
        desc: '提言だけの助言は容易ですが、当事者としての泥臭い実務実行は極めて希有です。複雑多岐にわたるインド市場で、医療機関、大手OEMメーカー、大型小売網と直接渡り合います。',
      },
      {
        id: 'premium',
        title: '最高峰のビジネス品格',
        desc: '私たちは「極限の当事者意識」を追求します。貴社ブランドの代理業務を受託した瞬間、貴社の事業目標は私たちの目標になります。妥協のない専任のビジネス開発を提供します。',
      },
    ],
    pillarsLabel: '4大コアピラー',
    pillarsTitle: '現地大行組織が選ばれる理由',
    pillarsDesc:
      '従来のコンサルタントとBRIDGYXを明確に隔てる4つの約束とイージング条項です。',
    pillars: [
      {
        number: '01',
        title: '一元化された直接責任',
        desc: '下請け代理店に丸投げしません。貴社専任のマネージャーが、当社の厳格なガバナンス枠組みのもと、貴社の利益のみに焦点を当てて実務を遂行します。',
        tag: '直接の責任',
      },
      {
        number: '02',
        title: '迅速な薬事・インハザ調律',
        desc: 'CDSCO医療機器登録や税関審査の処理速度を極大化します。仲介ブローカーを一切排除し、中央規制当局とダイレクトに交渉します。',
        tag: '規制の整合性',
      },
      {
        number: '03',
        title: 'インド主要網へのアクセス',
        desc: '徹底した実地アプローチを日々実行。主要総合病院群、大型マルチブランド小売網、各産業の最大手OEMメーカーとのダイレクトパス。',
        tag: '商業的な浸透',
      },
      {
        number: '04',
        title: '確実な契約成果',
        desc: '単なる調査報告に留まりません。調印済みの代理店契約書、バイヤーからの正式発注書（PO）、供給合意書を貴社にお届けします。',
        tag: '収益の実現',
      },
    ],
    pipelineLabel: '現地での実行状況',
    pipelineTitle: '進行中のインド市場イニシアチブ',
    pipelineDesc: 'インド国内の主要セクターで推進中の実務代表案件です。',
    btnRepCase: '現地代表モデルを見る',
    industriesSectionLabel: 'セクター別インド市場参入',
    industriesSectionTitle: '重点対応産業セクター',
    industriesSectionDesc:
      '主要B2Bセクターにおけるインド代理店発掘、輸入業者アプローチ、市場参入戦略をご紹介します。',
    btnViewAllIndustries: 'すべての産業を見る',
    industryGuideLabel: 'インド市場参入ガイド',
    ctaTitle: 'インドにおける商業的プレゼンスを構築する準備はできていますか？',
    ctaDesc:
      'BRIDGYXの現地密着型マーケット代表を配備してください。私たちは貴社の成長戦略を実行し、主要なディストリビューターを確保し、永続的な市場基盤を確立します。',
    btnContactOurDesk: '担当デスクに問い合わせる',
    btnWhyRep: '現地代表が機能する理由',
  },
  ru: {
    heroBadge: 'Партнер по росту в Индии • Основано в 2026 году',
    heroTitle1: 'На рынки не выходят.',
    heroTitle2: 'Рынки строят.',
    heroDesc:
      'Начните свое коммерческое представительство в Индии вместе с BRIDGYX. Мы не консультируем издалека — мы представляем ваш бренд на месте с полной ответственностью, исполнением и глубоким доверием.',
    btnStartConversation: 'Начать разговор',
    btnExplorePrograms: 'Изучить программы',
    quickTrustText:
      'Нам доверяют амбициозные медицинские, потребительские, производственные, косметические и технологические компании из Южной Кореи, Японии, Европы, Азии и США.',
    whoWeAreLabel: 'КТО МЫ',
    whoWeAreTitle: 'Развитие бизнеса — это профессия, а не просто корпоративная функция.',
    whoWeAreDesc1:
      'Большинство компаний, пытающихся выйти на рынок Индии, страдают от разрозненных консультаций, разобщенных агентских сетей и отсутствия ответственности. Они получают объемные отчеты, но терпят неудачу в исполнении.',
    whoWeAreDesc2:
      'BRIDGYX представляет собой ваш единственный источник истины и исполнения на месте. Мы работаем под вашим брендом, задействуя проверенные локальные коммерческие сети для масштабирования.',
    whoWeAreQuote:
      'Наша позиция ясна: мы — специализированная международная компания по развитию бизнеса, выполняющая роль вашего внутреннего коммерческого отдела в Индии.',
    coreCards: [
      {
        id: 'whoWeAre',
        title: 'Кто Мы',
        desc: 'Ведущая международная компания по развитию бизнеса и представительству на рынке Индии. Мы работаем на месте, превращая возможности клиентов в устойчивые партнерства.',
      },
      {
        id: 'whatWeDo',
        title: 'Что Мы Делаем',
        desc: 'Мы управляем всем коммерческим циклом: локальный анализ рынка, корпоративные контакты, позиционирование продукта, аудит дистрибьюторов, переговоры и соответствие стандартам.',
      },
      {
        id: 'whyExists',
        title: 'Почему Существует BRIDGYX',
        desc: 'Потому что советы стоят дешево, а исполнение — редкость. Рынок Индии фрагментирован; мы устраняем посредников, выступая вашим прямым адвокатом перед больницами и дистрибьюторами.',
      },
      {
        id: 'premium',
        title: 'Наш Премиальный Статус',
        desc: 'Мы верим в абсолютную ответственность. Когда мы берем обязательство представлять ваш бренд, ваши цели становятся нашими целями. Мы поддерживаем бескомпромиссный подход.',
      },
    ],
    pillarsLabel: 'ОСНОВНЫЕ СТОЛПЫ',
    pillarsTitle: 'Почему важно представительство',
    pillarsDesc:
      'Мы работаем строго в соответствии с четырьмя обязательствами, которые отличают BRIDGYX от обычных консультантов.',
    pillars: [
      {
        number: '01',
        title: 'Прямая Ответственность',
        desc: 'Никаких субподрядов. Ваш назначенный менеджер работает только на вас в рамках нашей строгой корпоративной комплаенс-системы.',
        tag: 'ОТВЕТСТВЕННОСТЬ',
      },
      {
        number: '02',
        title: 'Регуляторная Целостность',
        desc: 'Ускоренный CDSCO и таможенный аудит. Мы координируем сертификацию напрямую с центральными регуляторами.',
        tag: 'ЦЕЛОСТНОСТЬ',
      },
      {
        number: '03',
        title: 'Коммерческое Проникновение',
        desc: 'Активный охват рынка на месте. Прямой доступ к больницам, мультибрендовым розничным сетям и крупным производителям.',
        tag: 'ПРОНИКНОВЕНИЕ',
      },
      {
        number: '04',
        title: 'Получение Дохода',
        desc: 'Мы не предоставляем отчеты. Мы предоставляем подписанные дистрибьюторские соглашения, заказы на покупку и контракты.',
        tag: 'РЕАЛИЗАЦИЯ',
      },
    ],
    pipelineLabel: 'АКТИВНАЯ РЕАЛИЗАЦИЯ',
    pipelineTitle: 'Текущие проекты на рынке',
    pipelineDesc: 'Активные проекты коммерческого представительства в ключевых секторах Индии.',
    btnRepCase: 'Почему представительство',
    industriesSectionLabel: 'ВЫХОД НА РЫНОК ИНДИИ ПО ОТРАСЛЯМ',
    industriesSectionTitle: 'Приоритетные отрасли',
    industriesSectionDesc:
      'Изучите стратегии поиска дистрибьюторов, работы с импортерами и выхода на рынок Индии в ключевых B2B-секторах.',
    btnViewAllIndustries: 'Все отрасли',
    industryGuideLabel: 'Гид по выходу на рынок Индии',
    ctaTitle: 'Готовы установить свое коммерческое присутствие в Индии?',
    ctaDesc:
      'Задействуйте локальное представительство BRIDGYX. Мы реализуем вашу стратегию роста, закрепим ключевых дистрибьюторов и создадим постоянное присутствие на рынке.',
    btnContactOurDesk: 'Связаться с Нашим Отделом',
    btnWhyRep: 'Почему Работает Представительство',
  },
  zh: {
    heroBadge: '印度市场增长战略伙伴 • 始于 2026',
    heroTitle1: '市场绝非仅仅是准入。',
    heroTitle2: '市场乃是扎实“构建”而成。',
    heroDesc:
      '在印度启动您的商业增长代办代表。我们不进行远距离的纸上谈兵 — 而是代表您的品牌，以真实的责任、执行力和深厚的企业互信在本地现场耕耘。',
    btnStartConversation: '启动商业对话',
    btnExplorePrograms: '探索合作计划',
    quickTrustText:
      '深受韩国、日本、欧洲、亚洲和美国雄心勃勃的医疗健康、消费品、先进制造、美容化妆品和科技公司的信任。',
    whoWeAreLabel: '我们是谁',
    whoWeAreTitle: '业务开发是一项高度专业的执业，而不仅仅是一项企业职能。',
    whoWeAreDesc1:
      '大多数试图进入印度的公司都饱受分散的咨询、脱节的代理商网络和缺乏责任担当的困扰。他们拿到了厚重的报告，但在实际执行中却举步维艰。',
    whoWeAreDesc2:
      'BRIDGYX 是您在印度当地的单一事实和执行来源。我们在您的品牌旗下工作，部署成熟的本地商业和销售网络，以扩大分销并建立 OEM 账户。',
    whoWeAreQuote:
      '我们的定位非常明确：我们是一家专业的全球业务开发公司，充当您在印度市场的内部核心商业团队。',
    coreCards: [
      {
        id: 'whoWeAre',
        title: '我们是谁',
        desc: '印度首屈一指的全球业务开发和市场代表机构。我们在地面进行实体运营，将客户的机会转化为可持续的商业伙伴关系。',
      },
      {
        id: 'whatWeDo',
        title: '我们做什么',
        desc: '我们管理整个商业生命周期：本地化市场制图、企业外联对接、产品重新定位、一级分销商审计、销售合同谈判以及法规合规性审计。',
      },
      {
        id: 'whyExists',
        title: 'BRIDGYX 为何存在',
        desc: '因为建议很廉价，但执行却很稀缺。印度市场高度碎片化；我们通过在医院、OEM 或零售网络中担任您的直接执行倡导者，从而消除中间壁垒。',
      },
      {
        id: 'premium',
        title: '我们的卓越声誉',
        desc: '我们崇尚极端的所有权理念。当我们承诺代表您的品牌时，您的里程碑就是我们的里程碑。我们在高管代表事务上保持零妥协态度。',
      },
    ],
    pillarsLabel: '四大核心支柱',
    pillarsTitle: '为什么实地代办代理至关重要',
    pillarsDesc:
      '我们严格按照四项核心承诺开展工作，这也是 BRIDGYX 与普通咨询公司的本质区别。',
    pillars: [
      {
        number: '01',
        title: '直接责任担当',
        desc: '绝不转包代理。您指定的专属经理在我们严格的高管合规框架下专门为您工作，确保商业安全。',
        tag: '直接问责',
      },
      {
        number: '02',
        title: '快速法规准入',
        desc: '加速 CDSCO 医疗器械注册及海关审计。我们直接与中央监管机构调配认证事宜，剔除中间商经纪环节。',
        tag: '监管合规',
      },
      {
        number: '03',
        title: '实地商业渗透',
        desc: '在印度本土执行企业外联。直接对接顶级综合医院、多品牌零售实体以及各行业的大型 OEM 巨头。',
        tag: '商业渗透',
      },
      {
        number: '04',
        title: '实现实际营收',
        desc: '我们不只提供市场报告。我们为您提供已签署的分销协议、正式采购订单 (PO) 以及实际商业成交合同。',
        tag: '营收实现',
      },
    ],
    pipelineLabel: '实地市场执行进展',
    pipelineTitle: '当前印度市场推进项目',
    pipelineDesc: '在印度核心产业领域持续推进的实地商业代理项目。',
    btnRepCase: '了解实地代理模式',
    industriesSectionLabel: '按行业划分的印度市场准入',
    industriesSectionTitle: '我们重点代理的优先行业',
    industriesSectionDesc:
      '探索核心国际 B2B 行业的印度分销商筛选、进口商对接及市场准入策略。',
    btnViewAllIndustries: '查看全部行业',
    industryGuideLabel: '印度市场准入指南',
    ctaTitle: '准备好在印度建立您的商业版图了吗？',
    ctaDesc:
      '部署 BRIDGYX 实地商业代表。我们执行您的增长战略，锁定核心分销渠道，并确立您在当地的永久性市场地位。',
    btnContactOurDesk: '联系我们的服务台',
    btnWhyRep: '为何商业代表机制能够行之有效',
  },
  ar: {
    heroBadge: 'شريك النمو في الهند • تأسس عام 2026',
    heroTitle1: 'الأسواق لا تُدخل.',
    heroTitle2: 'الأسواق تُبنى.',
    heroDesc:
      'ابدأ تمثيل نموك التجاري مع BRIDGYX. نحن لا نقدم المشورة من بعيد — بل نمثل علامتك التجارية على الأرض بمسؤولية حقيقية وتنفيذ موثوق.',
    btnStartConversation: 'ابدأ محادثة',
    btnExplorePrograms: 'استكشف البرامج',
    quickTrustText:
      'موضع ثقة الشركات الطموحة في قطاعات الرعاية الصحية والاستهلاك والتصنيع والتجميل والتكنولوجيا في كوريا الجنوبية واليابان وأوروبا وآسيا والولايات المتحدة الأمريكية.',
    whoWeAreLabel: 'من نحن',
    whoWeAreTitle: 'تطوير الأعمال هو مهنة، وليس مجرد وظيفة مؤسسية.',
    whoWeAreDesc1:
      'تعاني معظم الشركات التي تحاول دخول الهند من الاستشارات المتشتتة، وشبكات الوكالات غير المترابطة، وغياب المسؤولية. يتلقون تقارير مفصلة لكنهم يفشلون في التنفيذ.',
    whoWeAreDesc2:
      'تمثل BRIDGYX مصدرك الوحيد للحقيقة والتنفيذ على الأرض. نعمل تحت اسم علامتك التجارية، وننشط شبكات تجارية محلية معتمدة لتوسيع التوزيع.',
    whoWeAreQuote:
      'موقعنا واضح: نحن شركة متخصصة في تطوير الأعمال العالمية، ونعمل كفريق تجاري داخلي لك في الهند.',
    coreCards: [
      {
        id: 'whoWeAre',
        title: 'من نحن',
        desc: 'شركة رائدة في تطوير الأعمال التجارية الدولية والتمثيل التجاري في الهند. نعمل على الأرض لتحويل فرص العملاء إلى شراكات مستدامة.',
      },
      {
        id: 'whatWeDo',
        title: 'ماذا نفعل',
        desc: 'ندير الدورة التجارية بالكامل: تحليل السوق المحلي، التواصل المؤسسي، تموضع المنتج، تدقيق الموزعين، وتنسيق العقود والامتثال.',
      },
      {
        id: 'whyExists',
        title: 'لماذا توجد BRIDGYX',
        desc: 'لأن النصيحة رخيصة، لكن التنفيذ نادر. السوق الهندي مجزأ للغاية؛ نحن نلغي الوسطاء بالعمل كمدافع تنفيذي مباشر لك مع المستشفيات والشركات.',
      },
      {
        id: 'premium',
        title: 'مكانتنا الرفيعة',
        desc: 'نؤمن بالمسؤولية الكاملة والمباشرة. عندما نلتزم بتمثيل علامتك التجارية، تصبح أهدافك أهدافنا. نحافظ على نهج خالٍ من التنازلات.',
      },
    ],
    pillarsLabel: 'الركائز الأساسية',
    pillarsTitle: 'لماذا التمثيل ضروري',
    pillarsDesc:
      'نعمل بصرامة وفقًا لأربعة التزامات أساسية تميز BRIDGYX عن المستشارين التقليديين.',
    pillars: [
      {
        number: '01',
        title: 'المسؤولية المباشرة',
        desc: 'لا يوجد مقاولون من الباطن. يعمل مديرك المخصص لك حصريًا تحت إطار الامتثال التنفيذي الصارم الخاص بنا.',
        tag: 'المسؤولية المباشرة',
      },
      {
        number: '02',
        title: 'النزاهة التنظيمية',
        desc: 'تسريع الموافقات من CDSCO والتدقيق الجمركي. ننسق الشهادات مباشرة مع المنظمين المركزيين دون وسطاء.',
        tag: 'النزاهة التنظيمية',
      },
      {
        number: '03',
        title: 'الاختراق التجاري',
        desc: 'التواصل التجاري على الأرض. وصول مباشر للمستشفيات، ومحلات التجزئة الكبرى، والمصنعين الأصليين (OEM).',
        tag: 'التغلغل التجاري',
      },
      {
        number: '04',
        title: 'تحقيق الإيرادات',
        desc: 'نحن لا نقدم تقارير ورقية. نحن نقدم اتفاقيات توزيع موقعة، وطلبات شراء فعلية، وعقود تجارية ناجحة.',
        tag: 'تحقيق الإيرادات',
      },
    ],
    pipelineLabel: 'التنفيذ الميداني النشط',
    pipelineTitle: 'المبادرات الحالية في السوق',
    pipelineDesc: 'مهام تمثيل تجاري نشطة تتقدم عبر القطاعات الهندية الرئيسية.',
    btnRepCase: 'لماذا التمثيل التجاري',
    industriesSectionLabel: 'دخول السوق الهندي حسب القطاع',
    industriesSectionTitle: 'القطاعات ذات الأولوية التي نمثلها',
    industriesSectionDesc:
      'استكشف استراتيجيات تحديد الموزعين والتواصل مع المستوردين ودخول السوق الهندي عبر قطاعات B2B الرئيسية.',
    btnViewAllIndustries: 'عرض جميع القطاعات',
    industryGuideLabel: 'دليل دخول السوق الهندي',
    ctaTitle: 'هل أنت مستعد لتأسيس حضورك التجاري في الهند؟',
    ctaDesc:
      'انشر تمثيل BRIDGYX على الأرض. نحن ننفذ استراتيجية النمو الخاصة بك، ونؤمن الموزعين الرئيسيين، ونؤسس حضورك الدائم في السوق.',
    btnContactOurDesk: 'اتصل بمكتبنا',
    btnWhyRep: 'لماذا ينجح التمثيل التجاري',
  },
};

export const initiativeTranslations: Record<
  string,
  Record<LanguageCode, InitiativeTranslation>
> = {
  healthcare: {
    en: {
      industry: 'Healthcare & Life Sciences',
      subType: 'Medical Devices',
      description:
        'A leading South Korean medical device manufacturer establishing a premium distributor network and regulatory compliance pathway across Tier-1 and Tier-2 Indian cities.',
      phase: 'Phase 3 of 4: Distributor Onboarding',
    },
    es: {
      industry: 'Salud y Ciencias de la Vida',
      subType: 'Dispositivos Médicos',
      description:
        'Un fabricante líder de dispositivos médicos de Corea del Sur que establece una red de distribuidores premium y una vía de cumplimiento regulatorio en ciudades de nivel 1 y 2 en India.',
      phase: 'Fase 3 de 4: Incorporación de Distribuidores',
    },
    fr: {
      industry: 'Santé & Sciences de la Vie',
      subType: 'Dispositifs Médicaux',
      description:
        'Un fabricant de premier plan de dispositifs médicaux sud-coréens établissant un réseau de distributeurs premium et une voie de conformité réglementaire dans les villes indiennes de niveau 1 et 2.',
      phase: 'Phase 3 sur 4 : Intégration des Distributeurs',
    },
    de: {
      industry: 'Gesundheitswesen & Biowissenschaften',
      subType: 'Medizinische Geräte',
      description:
        'Ein führender südkoreanischer Medizinproduktehersteller baut ein Premium-Händlernetz und einen regulatorischen Compliance-Pfad in indischen Tier-1- und Tier-2-Städten auf.',
      phase: 'Phase 3 von 4: Onboarding der Händler',
    },
    ko: {
      industry: '의료 및 생명과학',
      subType: '의료 기기',
      description:
        '인도의 주요 Tier-1 및 Tier-2 도시에서 프리미엄 유통망 및 규제 준수 경로를 구축하고 있는 한국의 선도적인 의료 기기 제조업체.',
      phase: '4단계 중 3단계: 유통업체 온보딩',
    },
    ja: {
      industry: 'ヘルスケア＆ライフサイエンス',
      subType: '医療機器',
      description:
        'インドの主要なTier-1およびTier-2都市において、プレミアムディストリビューターネットワークおよび規制コンプライアンスパスを構築している韓国の主要医療機器メーカー。',
      phase: 'フェーズ3（全4フェーズ）：ディストリビューターのオンボーディング',
    },
    ru: {
      industry: 'Здравоохранение и науки о жизни',
      subType: 'Медицинское оборудование',
      description:
        'Ведущий южнокорейский производитель медицинского оборудования, создающий дистрибьюторскую сеть премиум-класса и путь соблюдения регуляторных требований в индийских городах уровней 1 и 2.',
      phase: 'Этап 3 из 4: Онбординг дистрибьюторов',
    },
    zh: {
      industry: '医疗与生命科学',
      subType: '医疗设备',
      description:
        '一家领先 South Korea 医疗设备制造商在印度一级和二级城市建立优质经销商网络和合规监管路径。',
      phase: '第 3 阶段（共 4 阶段）：经销商入驻',
    },
    ar: {
      industry: 'الرعاية الصحية وعلوم الحياة',
      subType: 'الأجهزة الطبية',
      description:
        'شركة رائدة في تصنيع الأجهزة الطبية من كوريا الجنوبية تعمل على إنشاء شبكة موزعين متميزة ومسار امتثال تنظيمي عبر المدن الهندية من الفئتين الأولى والثانية.',
      phase: 'المرحلة 3 من 4: تأهيل الموزعين',
    },
  },
  beauty: {
    en: {
      industry: 'Beauty & Personal Care',
      subType: 'Premium K-Beauty',
      description:
        'Premium K-Beauty brand entering modern trade, department stores, and direct-to-consumer e-commerce. First 40+ retail doors secured within 5 months on-ground.',
      phase: 'Phase 4: Retail Scaling & Marketing',
    },
    es: {
      industry: 'Belleza y Cuidado Personal',
      subType: 'K-Beauty Premium',
      description:
        'Marca premium de K-Beauty que ingresa al comercio moderno, grandes almacenes y comercio electrónico directo al consumidor. Primeras 40+ puertas minoristas aseguradas en 5 meses.',
      phase: 'Fase 4: Escalamiento Minorista y Marketing',
    },
    fr: {
      industry: 'Beauté & Soins Personnels',
      subType: 'K-Beauty Premium',
      description:
        'Marque premium de K-Beauty entrant dans le commerce moderne, les grands magasins et le commerce électronique D2C. Plus de 40 points de vente sécurisés en 5 mois sur le terrain.',
      phase: 'Phase 4 : Expansion du Commerce de Détail & Marketing',
    },
    de: {
      industry: 'Schönheit & Körperpflege',
      subType: 'Premium K-Beauty',
      description:
        'Premium K-Beauty-Marke erobert den modernen Handel, Kaufhäuser und D2C-E-Commerce. Erste 40+ Einzelhandelsgeschäfte innerhalb von 5 Monaten vor Ort gesichert.',
      phase: 'Phase 4: Skalierung des Einzelhandels & Marketing',
    },
    ko: {
      industry: '뷰티 및 퍼스널 케어',
      subType: '프리미엄 K-뷰티',
      description:
        '현대 무역, 백화점 및 소비자 직접 판매(D2C) 전자상거래에 진출하는 프리미엄 K-뷰티 브랜드. 현장 진출 5개월 만에 최초 40개 이상의 소매 매장 확보.',
      phase: '4단계: 소매 확장 및 마케팅',
    },
    ja: {
      industry: 'ビューティー＆パーソナルケア',
      subType: 'プレミアムK-Beauty',
      description:
        'モダン・トレード、百貨店、D2C Eコマースに参入するプレミアムK-Beautyブランド。現地進出からわずか5ヶ月で最初の40以上の小売り店舗を確保。',
      phase: 'フェーズ4：小売りスケーリング＆マーケティング',
    },
    ru: {
      industry: 'Красота и личная гигиена',
      subType: 'Премиальная K-Beauty',
      description:
        'Премиальный бренд K-Beauty, выходящий на рынок современной торговли, универмагов и электронной коммерции D2C. Первые 40+ розничных точек открыты за 5 месяцев работы на месте.',
      phase: 'Этап 4: Розничное масштабирование и маркетинг',
    },
    zh: {
      industry: '美容与个人护理',
      subType: '优质韩国美妆 (K-Beauty)',
      description:
        '优质韩国美妆品牌进入现代贸易、百货商店和直接面向消费者（D2C）的电子商务。在实地进驻 5 个月内成功锁定首批 40 多家零售门店。',
      phase: '第 4 阶段：零售规模化与市场推广',
    },
    ar: {
      industry: 'الجمال والعناية الشخصية',
      subType: 'كي-بيوتي متميزة',
      description:
        'علامة تجارية متميزة لمستحضرات التجميل الكورية تدخل التجارة الحديثة والمتاجر الكبرى والتجارة الإلكترونية الموجهة للمستهلك مباشرة. تأمين أول 40+ منفذ بيع بالتجزئة خلال 5 أشهر على الأرض.',
      phase: 'المرحلة 4: التوسع في التجزئة والتسويق',
    },
  },
  manufacturing: {
    en: {
      industry: 'Advanced Manufacturing',
      subType: 'Precision Auto Components',
      description:
        'European precision component supplier developing deep, long-term OEM contracts with Indian automotive, aerospace, and industrial conglomerates.',
      phase: 'Phase 2 of 4: OEM Technical Audits',
    },
    es: {
      industry: 'Manufactura Avanzada',
      subType: 'Componentes de Precisión',
      description:
        'Proveedor europeo de componentes de precisión que desarrolla contratos OEM a largo plazo con conglomerados automotrices, aeroespaciales e industriales indios.',
      phase: 'Fase 2 de 4: Auditorías Técnicas de OEM',
    },
    fr: {
      industry: 'Fabrication Avancée',
      subType: 'Composants Auto de Précision',
      description:
        "Fournisseur européen de composants de précision développant des contrats OEM à long terme avec des conglomérats indiens de l'automobile, de l'aérospatiale et de l'industrie.",
      phase: 'Phase 2 sur 4 : Audits Techniques des Équipementiers',
    },
    de: {
      industry: 'Fortgeschrittene Fertigung',
      subType: 'Präzisions-Autokomponenten',
      description:
        'Europäischer Lieferant von Präzisionskomponenten baut langfristige OEM-Verträge mit indischen Automobil-, Luft- und Raumfahrt- und Industriekonglomeraten auf.',
      phase: 'Phase 2 von 4: Technische OEM-Audits',
    },
    ko: {
      industry: '첨단 제조업',
      subType: '정밀 자동차 부품',
      description:
        '인도의 자동차, 항공우주 및 산업 대기업들과 장기적인 OEM 계약을 개발 중인 유럽의 정밀 부품 공급업체.',
      phase: '4단계 중 2단계: OEM 기술 감사',
    },
    ja: {
      industry: '先進製造業',
      subType: '精密自動車部品',
      description:
        'インドの自動車、宇宙航空、産業コングロマリットと、長期的かつ深いOEM契約を開発している欧州의精密部品サプライヤー。',
      phase: 'フェーズ2（全4フェーズ）：OEM技術監査',
    },
    ru: {
      industry: 'Передовое производство',
      subType: 'Прецизионные автокомпоненты',
      description:
        'Европейский поставщик прецизионных компонентов разрабатывает крупные долгосрочные контракты с индийскими автомобильными, аэрокосмическими и промышленными конгломератами.',
      phase: 'Этап 2 из 4: Технические аудиты OEM',
    },
    zh: {
      industry: '先进制造业',
      subType: '精密汽车零部件',
      description:
        '欧洲精密零部件供应商与印度汽车、航空航天和工业集团建立深度的长期 OEM 合作合同。',
      phase: '第 2 阶段（共 4 阶段）：OEM 技术审计',
    },
    ar: {
      industry: 'التصنيع المتقدم',
      subType: 'مكونات السيارات الدقيقة',
      description:
        'مورد أوروبي للمكونات الدقيقة يطور عقود تصنيع أصلي (OEM) طويلة الأجل مع تكتلات السيارات والفضاء والصناعة الهندية.',
      phase: 'المرحلة 2 من 4: عمليات التدقيق الفني للمصنعين',
    },
  },
  technology: {
    en: {
      industry: 'Technology & SaaS',
      subType: 'Enterprise B2B',
      description:
        'Enterprise workflow SaaS company from Singapore building its first Indian enterprise customer pipeline through structured executive introductions and pilots.',
      phase: 'Phase 1 of 4: Executive Proof-of-Concepts',
    },
    es: {
      industry: 'Tecnología y SaaS',
      subType: 'B2B Empresarial',
      description:
        'Compañía de SaaS de flujo de trabajo empresarial de Singapur construyendo su primera cartera de clientes en India mediante introducciones ejecutivas estructuradas.',
      phase: 'Fase 1 de 4: Pruebas de Concepto Ejecutivas',
    },
    fr: {
      industry: 'Technologie & SaaS',
      subType: 'B2B Entreprise',
      description:
        'Entreprise de SaaS de flux de travail de Singapour construisant son premier portefeuille de clients indiens grâce à des présentations exécutives structurées.',
      phase: 'Phase 1 sur 4 : Preuves de Concept Exécutives',
    },
    de: {
      industry: 'Technologie & SaaS',
      subType: 'Enterprise B2B',
      description:
        'SaaS-Unternehmen für Unternehmens-Workflows aus Singapur baut seine erste Pipeline indischer Unternehmenskunden durch strukturierte Einführungen auf.',
      phase: 'Phase 1 von 4: Executive Proof-of-Concepts',
    },
    ko: {
      industry: '기술 및 SaaS',
      subType: '엔터프라이즈 B2B',
      description:
        '구조화된 임원 소개 및 파일럿 프로젝트를 통해 최초의 인도 엔터프라이즈 고객 파이프라인을 구축하고 있는 싱가포르의 엔터프라이즈 워크플로우 SaaS 기업.',
      phase: '4단계 중 1단계: 경영진 개념 증명(PoC)',
    },
    ja: {
      industry: 'テクノロジー＆SaaS',
      subType: 'エンタープライズB2B',
      description:
        '構造化されたエグゼクティブ紹介やパイロットプロジェクトを通じて、最初のインド企業顧客パイプラインを構築しているシンガポールの企業向けワークフローSaaS企業。',
      phase: 'フェーズ1（全4フェーズ）：エグゼクティブ向け概念実証',
    },
    ru: {
      industry: 'Технологии и SaaS',
      subType: 'Корпоративный B2B',
      description:
        'Сингапурская SaaS-компания по управлению корпоративными рабочими процессами выстраивает свой первый пул индийских корпораческих клиентов через структурированные пилотные проекты.',
      phase: 'Этап 1 из 4: Подтверждение концепции (PoC) для руководства',
    },
    zh: {
      industry: '技术与 SaaS',
      subType: '企业级 B2B',
      description:
        '来自新加坡的企业级工作流 SaaS 公司通过结构化的决策层引入和试点项目，建立其首个印度企业客户群管道。',
      phase: '第 1 阶段（共 4 阶段）：决策层概念验证',
    },
    ar: {
      industry: 'التكنولوجيا والبرمجيات',
      subType: 'B2B للمؤسسات',
      description:
        'شركة برمجيات سير العمل للمؤسسات من سنغافورة تبني أول خط أنابيب لعملاء المؤسسات في الهند من خلال مقدمات تنفيذية مهيكلة ومشاريع تجريبية.',
      phase: 'المرحلة 1 من 4: إثبات المفاهيم التنفيذية',
    },
  },
};

export function getHomeHubTranslations(language: LanguageCode): HomeHubTranslations {
  return homeHubTranslations[language] || homeHubTranslations.en;
}

export function getInitiativeTranslation(
  id: string,
  language: LanguageCode
): InitiativeTranslation {
  return initiativeTranslations[id]?.[language] || initiativeTranslations[id]?.en;
}
