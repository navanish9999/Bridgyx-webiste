import type { LanguageCode } from "../../translations";

export interface LocalizedProgram {
  id: string;
  name: string;
  tagline: string;
  objective: string;
  bestSuitedFor: string;
  deliverables: string[];
  timeline: string;
  badge: string;
}

export interface GrowthProgramsLabels {
  progLabel: string;
  progTitle: string;
  progDesc: string;
  progObjective: string;
  progBestSuited: string;
  progDeliverables: string;
  progTimeline: string;
  btnAccessProgram: string;
  btnPartnerProgram: string;
  calcLabel: string;
  calcTitle: string;
  calcDesc: string;
  calcSector: string;
  calcStage: string;
  calcRec: string;
  calcTimeline: string;
  calcDelLabel: string;
  calcOutcomeLabel: string;
}

export const growthProgramsLabels: Record<LanguageCode, GrowthProgramsLabels> = {
  "en": {
    "progLabel": "ENGAGEMENT MODELS",
    "progTitle": "Commercial Growth Programs",
    "progDesc": "BRIDGYX delivers two structured India market entry services — engineered to validate demand, find distributors in India, and build recurring B2B sales channels.",
    "progObjective": "OBJECTIVE",
    "progBestSuited": "BEST SUITED FOR",
    "progDeliverables": "CORE WORKFLOW DELIVERABLES",
    "progTimeline": "ENGAGEMENT TIMELINE",
    "btnAccessProgram": "Enquire: Market Access",
    "btnPartnerProgram": "Enquire: Growth Partner",
    "calcLabel": "FEASIBILITY MODELER",
    "calcTitle": "Configure Your Entry Framework",
    "calcDesc": "Select your industry sector and deployment stage to calculate suggested engagement pathways and localized timeline expectations.",
    "calcSector": "Select Industry Sector",
    "calcStage": "Select Entry Stage",
    "calcRec": "Recommended Pathway",
    "calcTimeline": "Target Timeline",
    "calcDelLabel": "Custom Core Deliverables",
    "calcOutcomeLabel": "Projected 12-Month Outcomes"
  },
  "es": {
    "progLabel": "MODELOS DE COMPROMISO",
    "progTitle": "Programas de Crecimiento Comercial",
    "progDesc": "BRIDGYX ofrece dos programas operativos diseñados para establecer, proteger y escalar sus operaciones comerciales en India.",
    "progObjective": "OBJETIVO",
    "progBestSuited": "ADECUADO PARA",
    "progDeliverables": "ENTREGABLES CLAVE DEL TRABAJO",
    "progTimeline": "TIEMPO DE COMPROMISO",
    "btnAccessProgram": "Consultar: Acceso de Mercado",
    "btnPartnerProgram": "Consultar: Socio de Crecimiento",
    "calcLabel": "MODELADOR DE VIABILIDAD",
    "calcTitle": "Configure Su Marco de Entrada",
    "calcDesc": "Seleccione su sector de la industria y etapa de implementación para calcular las rutas de compromiso sugeridas.",
    "calcSector": "Seleccionar Sector",
    "calcStage": "Seleccionar Etapa de Entrada",
    "calcRec": "Ruta Recomendada",
    "calcTimeline": "Cronograma Objetivo",
    "calcDelLabel": "Entregables Personalizados",
    "calcOutcomeLabel": "Resultados Proyectados a 12 Meses"
  },
  "fr": {
    "progLabel": "MODÈLES D'ENGAGEMENT",
    "progTitle": "Programmes de Croissance Commerciale",
    "progDesc": "BRIDGYX propose deux programmes opérationnels haut de gamme conçus pour établir, sécuriser et développer vos activités commerciales en Inde.",
    "progObjective": "OBJECTIF",
    "progBestSuited": "ADAPTÉ POUR",
    "progDeliverables": "LIVRABLES CLÉS DE LA MISSION",
    "progTimeline": "DURÉE DE L'ENGAGEMENT",
    "btnAccessProgram": "S'enquérir : Accès Marché",
    "btnPartnerProgram": "S'enquérir : Partenaire Croissance",
    "calcLabel": "SIMULATEUR DE FAISABILITÉ",
    "calcTitle": "Configurez Votre Cadre d'Entrée",
    "calcDesc": "Sélectionnez votre secteur industriel et l'étape de votre déploiement pour calculer vos opportunités d'implantation.",
    "calcSector": "Sélectionner le Secteur",
    "calcStage": "Sélectionner l'Étape d'Entrée",
    "calcRec": "Parcours Recommandé",
    "calcTimeline": "Calendrier Cible",
    "calcDelLabel": "Livrables Personnalisés",
    "calcOutcomeLabel": "Résultats Projetés sur 12 Mois"
  },
  "de": {
    "progLabel": "ENGAGEMENT-MODELLE",
    "progTitle": "Kommerzielle Wachstumsprogramme",
    "progDesc": "BRIDGYX bietet zwei operative Programme an, um Ihre Geschäftsaktivitäten in Indien aufzubauen, zu schützen und zu skalieren.",
    "progObjective": "ZIELSETZUNG",
    "progBestSuited": "IDEAL GEEIGNET FÜR",
    "progDeliverables": "KERN-ERGEBNISSE",
    "progTimeline": "LAUFZEIT",
    "btnAccessProgram": "Anfragen: Marktzugang",
    "btnPartnerProgram": "Anfragen: Wachstumspartner",
    "calcLabel": "MACHBARKEITS-MODELLIERER",
    "calcTitle": "Konfigurieren Sie Ihr Markteintritts-Framework",
    "calcDesc": "Wählen Sie Ihre Branche und Einstiegsphase aus, um empfohlene Pfade und zeitliche Erwartungen zu berechnen.",
    "calcSector": "Branche auswählen",
    "calcStage": "Einstiegsphase auswählen",
    "calcRec": "Empfohlener Pfad",
    "calcTimeline": "Ziel-Zeitplan",
    "calcDelLabel": "Spezifische Ergebnisse",
    "calcOutcomeLabel": "Projizierte 12-Monats-Ergebnisse"
  },
  "ko": {
    "progLabel": "비즈니스 협업 모델",
    "progTitle": "인도 시장 진출 프로그램",
    "progDesc": "BRIDGYX는 인도 현지에서 귀사의 비즈니스를 안착시키고 안전하게 확장할 수 있는 최적의 두 가지 프로그램을 제공합니다.",
    "progObjective": "협업 목표",
    "progBestSuited": "권장 대상 기업",
    "progDeliverables": "프로그램 핵심 과업",
    "progTimeline": "협업 기간",
    "btnAccessProgram": "문의하기: 시장 진입 프로그램",
    "btnPartnerProgram": "문의하기: 전담 성장 파트너십",
    "calcLabel": "맞춤형 진출 진단",
    "calcTitle": "인도 진출 구조 구성기",
    "calcDesc": "귀사의 타깃 산업군과 현재 진출 준비 단계를 선택하여 가장 최적화된 비즈니스 대리 프로세스와 예상 소요 기간을 확인하십시오.",
    "calcSector": "타깃 산업 선택",
    "calcStage": "준비 단계 선택",
    "calcRec": "추천 협업 프로그램",
    "calcTimeline": "소요 예상 기간",
    "calcDelLabel": "맞춤형 핵심 과업",
    "calcOutcomeLabel": "12개월 목표 예상 성과"
  },
  "ja": {
    "progLabel": "協業モデル",
    "progTitle": "インド市場進出プログラム",
    "progDesc": "BRIDGYXは、インド国内で貴社ブランドの立場を早期に確立し、確実な事業拡大を果たすためのシンプルな2つのプログラムを提供します。",
    "progObjective": "協業目的",
    "progBestSuited": "推奨される対象企業",
    "progDeliverables": "プログラム主要成果",
    "progTimeline": "協業期間",
    "btnAccessProgram": "問い合わせ: 市場アクセス・プログラム",
    "btnPartnerProgram": "問い合わせ: 専任グローカル・パートナーシップ",
    "calcLabel": "進出設計モデル",
    "calcTitle": "インド進出ロードマップ・シミュレータ",
    "calcDesc": "貴社の業種セクターと現在の進出準備段階を選択することで、最もお勧めの協業プロセスと目標期間をシミュレーションします。",
    "calcSector": "対象の業種を選択",
    "calcStage": "現在の準備段階を選択",
    "calcRec": "推奨されるアプローチ",
    "calcTimeline": "想定される所要期間",
    "calcDelLabel": "オーダーメイド主要実務",
    "calcOutcomeLabel": "12ヶ月経過後の見込み目標成果"
  },
  "ru": {
    "progLabel": "МОДЕЛИ СОТРУДНИЧЕСТВА",
    "progTitle": "Программы коммерческого роста",
    "progDesc": "BRIDGYX предлагает две эффективные программы, разработанные для создания, защиты и масштабирования вашего бизнеса в Индии.",
    "progObjective": "ЦЕЛЬ",
    "progBestSuited": "ПОДХОДИТ ДЛЯ",
    "progDeliverables": "ОСНОВНЫЕ РЕЗУЛЬТАТЫ",
    "progTimeline": "СРОК СОТРУДНИЧЕСТВА",
    "btnAccessProgram": "Запрос: Доступ к рынку",
    "btnPartnerProgram": "Запрос: Партнер по росту",
    "calcLabel": "МОДЕЛИРОВАНИЕ ДОСТУПНОСТИ",
    "calcTitle": "Настройте параметры выхода на рынок",
    "calcDesc": "Выберите отрасль и этап выхода, чтобы рассчитать оптимальные пути интеграции и прогнозируемые сроки.",
    "calcSector": "Выберите отрасль",
    "calcStage": "Выберите этап выхода",
    "calcRec": "Рекомендуемый путь",
    "calcTimeline": "Целевой срок",
    "calcDelLabel": "Ключевые результаты",
    "calcOutcomeLabel": "Прогнозируемые результаты за 12 месяцев"
  },
  "zh": {
    "progLabel": "商业合作模式",
    "progTitle": "商业准入和增长计划",
    "progDesc": "BRIDGYX 交付两套清晰、高规格的实地运作计划，旨在建立、保护并持续扩展您在印度市场的商业地位。",
    "progObjective": "合作目的",
    "progBestSuited": "推荐适用的企业",
    "progDeliverables": "程序核心交付物",
    "progTimeline": "合作期限",
    "btnAccessProgram": "业务咨询：市场接入计划",
    "btnPartnerProgram": "业务咨询：专属增长伙伴计划",
    "calcLabel": "可行性评估器",
    "calcTitle": "配置您的印度进入架构",
    "calcDesc": "选择您的目标行业领域以及当前准备阶段，计算建议的实地代办流程及目标周期期望值。",
    "calcSector": "选择目标行业",
    "calcStage": "选择当前准备阶段",
    "calcRec": "建议的实地合作途径",
    "calcTimeline": "预计所需周期",
    "calcDelLabel": "定制化核心工作交付",
    "calcOutcomeLabel": "12 个月后预期目标成果"
  },
  "ar": {
    "progLabel": "نماذج التعاون",
    "progTitle": "برامج النمو التجاري في الهند",
    "progDesc": "تقدم BRIDGYX برنامجين تشغيليين متميزين لتأسيس وحماية وتوسيع عملياتك التجارية في الهند.",
    "progObjective": "هدف البرنامج",
    "progBestSuited": "مناسب للشركات التالية",
    "progDeliverables": "المخرجات والمهام الرئيسية للمرحلة",
    "progTimeline": "مدة التعاون",
    "btnAccessProgram": "الاستفسار: برنامج دخول السوق",
    "btnPartnerProgram": "الاستفسار: شراكة النمو المخصصة",
    "calcLabel": "نموذج الجدوى",
    "calcTitle": "قم بتهيئة إطار دخولك للسوق",
    "calcDesc": "حدد قطاع عملك ومرحلة استعدادك الحالية لحساب مسارات العمل المقترحة والجدول الزمني المتوقع.",
    "calcSector": "اختر قطاع العمل",
    "calcStage": "اختر مرحلة الاستعداد",
    "calcRec": "المسار التشغيلي الموصى به",
    "calcTimeline": "الجدول الزمني المستهدف",
    "calcDelLabel": "المخرجات والمهام المخصصة لك",
    "calcOutcomeLabel": "النتائج المتوقعة بعد 12 شهرًا"
  }
};

export function getGrowthProgramsLabels(language: LanguageCode): GrowthProgramsLabels {
  return growthProgramsLabels[language] || growthProgramsLabels.en;
}

const localizedProgramsData: Record<string, LocalizedProgram[]> = {
    en: [
      {
        id: 'market-access',
        name: 'Market Access Program',
        tagline: 'Establish your foothold in India',
        objective: 'To test the Indian market, validate product demand, and secure initial distributor or buyer interest within a compressed timeframe.',
        bestSuitedFor: 'SMEs and international brands looking to evaluate India\'s market potential and regulatory landscape before committing to full-scale operations.',
        deliverables: [
          'Tailored India market positioning analysis and regulatory feasibility check',
          'Identification and profiling of top 10 potential buyers or distributors',
          'Curated mission with 5 to 8 highly qualified, pre-vetted face-to-face meetings',
          'Senior BRIDGYX executive accompanying you during all on-ground meetings',
          'Comprehensive follow-up report with commercial recommendations'
        ],
        timeline: '3 to 4 Months (Preparation + Active Mission + Follow-up)',
        badge: 'TEST & FIT CHECK'
      },
      {
        id: 'growth-partner',
        name: 'Growth Partner Program',
        tagline: 'Your permanent commercial engine in India',
        objective: 'To establish a dedicated, long-term commercial presence in India, scale distribution networks, and drive continuous sales growth.',
        bestSuitedFor: 'Established international companies committed to capturing a significant share of the rapidly growing Indian market.',
        deliverables: [
          'A dedicated business development professional in India representing your brand full-time',
          'Continuous, proactive lead generation, follow-ups, and negotiation support',
          'Strategic alignment with government bodies, trade channels, and corporate buyers',
          'Monthly operational review meetings and comprehensive executive progress reporting',
          'In-country warehouse coordination, logistics, and localized marketing support'
        ],
        timeline: '12-Month Ongoing Engagement (Renewable)',
        badge: 'RECOMMENDED • FULL CAPABILITY'
      }
    ],
    es: [
      {
        id: 'market-access',
        name: 'Programa de Acceso al Mercado',
        tagline: 'Establezca su base en la India',
        objective: 'Probar el mercado indio, validar la demanda de productos y asegurar el interés inicial de distribuidores o compradores en un plazo comprimido.',
        bestSuitedFor: 'Pymes y marcas internacionales que buscan evaluar el potencial del mercado indio y el panorama regulatorio antes de comprometerse con operaciones a gran escala.',
        deliverables: [
          'Análisis de posicionamiento en el mercado de la India a medida y verificación de viabilidad regulatoria',
          'Identificación y perfilado de los 10 principales compradores o distribuidores potenciales',
          'Misión curada con 5 a 8 reuniones cara a cara altamente calificadas y previamente evaluadas',
          'Un ejecutivo senior de BRIDGYX que lo acompañe durante todas las reuniones sobre el terreno',
          'Informe de seguimiento exhaustivo con recomendaciones comerciales'
        ],
        timeline: '3 a 4 Meses (Preparación + Misión Activa + Seguimiento)',
        badge: 'PRUEBA Y COMPROBACIÓN'
      },
      {
        id: 'growth-partner',
        name: 'Programa de Socio de Crecimiento',
        tagline: 'Su motor comercial permanente en la India',
        objective: 'Establecer una presencia comercial dedicada y a largo plazo en la India, escalar las redes de distribución e impulsar el crecimiento continuo de las ventas.',
        bestSuitedFor: 'Empresas internacionales establecidas comprometidas con la captura de una parte significativa del mercado indio en rápido crecimiento.',
        deliverables: [
          'Un profesional dedicado al desarrollo de negocios en la India que representa a su marca a tiempo completo',
          'Generación continua y proactiva de clientes potenciales, seguimientos y soporte de negociación',
          'Alineación estratégica con organismos gubernamentales, canales comerciales y compradores corporativos',
          'Reuniones mensuales de revisión operativa e informes detallados de progreso ejecutivo',
          'Coordinación de almacén en el país, logística y soporte de marketing localizado'
        ],
        timeline: 'Ciclo continuo de 12 meses (Renovable)',
        badge: 'RECOMENDADO • CAPACIDAD COMPLETA'
      }
    ],
    fr: [
      {
        id: 'market-access',
        name: 'Programme d\'Accès au Marché',
        tagline: 'Établissez votre présence en Inde',
        objective: 'Tester le marché indien, valider la demande et obtenir l\'intérêt initial des distributeurs ou acheteurs dans un délai restreint.',
        bestSuitedFor: 'PME et marques internationales souhaitant évaluer le potentiel du marché indien avant de s\'engager dans des opérations à grande échelle.',
        deliverables: [
          'Analyse de positionnement sur mesure et vérification de la faisabilité réglementaire',
          'Identification et profilage des 10 meilleurs acheteurs ou distributeurs potentiels',
          'Mission personnalisée de 5 à 8 rendez-vous face à face hautement qualifiés',
          'Accompagnement par un cadre dirigeant de BRIDGYX lors des rendez-vous physiques',
          'Rapport de suivi complet avec recommandations commerciales détaillées'
        ],
        timeline: '3 à 4 Mois (Préparation + Mission Active + Suivi)',
        badge: 'TEST & DIAGNOSTIC'
      },
      {
        id: 'growth-partner',
        name: 'Programme de Partenariat de Croissance',
        tagline: 'Votre moteur commercial permanent en Inde',
        objective: 'Établir une présence commerciale dédiée à long terme, développer les réseaux de distribution et générer une croissance continue des ventes.',
        bestSuitedFor: 'Entreprises internationales établies déterminées à conquérir une part importante du marché indien en forte croissance.',
        deliverables: [
          'Un professionnel du développement commercial dédié en Inde représentant votre marque à temps plein',
          'Génération de prospects continue, relances proactives et aide à la négociation',
          'Alignement avec les ministères, canaux commerciaux et acheteurs institutionnels',
          'Réunions mensuelles de revue opérationnelle et rapports d\'avancement réguliers',
          'Coordination logistique, entreposage local et soutien marketing personnalisé'
        ],
        timeline: 'Engagement continu de 12 mois (Renouvelable)',
        badge: 'RECOMMANDÉ • CAPACITÉ COMPLÈTE'
      }
    ],
    de: [
      {
        id: 'market-access',
        name: 'Marktzugangsprogramm',
        tagline: 'Etablieren Sie Ihr Fundament in Indien',
        objective: 'Testen des indischen Marktes, Validierung der Produktnachfrage und Sicherung des ersten Händlerinteresses in kurzer Zeit.',
        bestSuitedFor: 'KMU und internationale Marken, die das Marktpotenzial und regulatorische Hürden in Indien vor einem vollständigen Einstieg prüfen wollen.',
        deliverables: [
          'Maßgeschneiderte Positionierungsanalyse für Indien und regulatorische Prüfung',
          'Identifizierung und Profilierung der Top 10 potenziellen Käufer oder Händler',
          'Kuratierte Handelsreise mit 5 bis 8 qualifizierten, geprüften persönlichen Treffen',
          'Begleitung durch eine erfahrene BRIDGYX-Führungskraft bei allen Treffen vor Ort',
          'Umfassender Nachbereitungsbericht mit konkreten Handlungsempfehlungen'
        ],
        timeline: '3 bis 4 Monate (Vorbereitung + Mission + Nachbereitung)',
        badge: 'TEST & MARKTANPASSUNG'
      },
      {
        id: 'growth-partner',
        name: 'Wachstumspartner-Programm',
        tagline: 'Ihr permanenter Vertriebsmotor in Indien',
        objective: 'Aufbau einer langfristigen kommerziellen Präsenz in Indien, Skalierung von Vertriebsnetzwerken und kontinuierliches Umsatzwachstum.',
        bestSuitedFor: 'Etablierte internationale Unternehmen, die einen signifikanten Anteil am indischen Zukunftsmarkt erobern möchten.',
        deliverables: [
          'Ein engagierter Experte für Geschäftsentwicklung, der Ihre Marke in Indien vollzeit vertritt',
          'Kontinuierliche, proaktive Lead-Generierung, Nachfassaktionen und Verhandlungsführung',
          'Strategische Abstimmung mit Behörden, Handelskanälen und Großabnehmern',
          'Monatliche operative Abstimmungstreffen und transparenter Fortschrittsbericht',
          'Lagerkoordination im Land, Zollabwicklung und lokalisierte Marketingunterstützung'
        ],
        timeline: '12 Monate fortlaufende Kooperation (Verlängerbar)',
        badge: 'EMPFOHLEN • VOLLE LEISTUNGSFÄHIGKEIT'
      }
    ],
    ko: [
      {
        id: 'market-access',
        name: '시장 진입 프로그램 (Market Access Program)',
        tagline: '인도 비즈니스의 첫 단추를 채우다',
        objective: '단기간에 인도 현지 시장의 반응을 파악하고, 제품 수요를 검증하며, 유력 유통사 및 바이어의 초기 관심을 확보합니다.',
        bestSuitedFor: '인도 시장에 대한 본격적인 대규모 투자 이전에 잠재력 및 인허가 장벽을 합리적으로 평가하고자 하는 중소기업 및 글로벌 브랜드.',
        deliverables: [
          '고객사 맞춤형 인도 시장 포지셔닝 분석 및 수입 인허가 타당성 보고서',
          '인도 현지 10대 유력 타깃 바이어 및 대형 총판 데이터 프로파일링',
          'BRIDGYX가 사전 조율하고 주선하는 5~8회 유력 바이어 오프라인 미팅',
          'BRIDGYX의 고위 임원이 온그라운드 미팅의 모든 과정을 현장 동행 밀착 지원',
          '실제 영업 피드백 및 후속 상업적 권고사항을 담은 종합 성과 보고서'
        ],
        timeline: '3~4개월 (사전 준비 + 현지 미팅 투어 + 사후 팔로우업)',
        badge: '시장 반응 및 적합성 실지 검증'
      },
      {
        id: 'growth-partner',
        name: '성장 파트너 프로그램 (Growth Partner Program)',
        tagline: '인도 현지 전담 상설 상업 엔진 구축',
        objective: '인도 현지에서 독자적이고 전담적인 장기 상업 채널을 구축하고, 대규모 유통망을 확장하며, 지속적인 매출 창출을 주도합니다.',
        bestSuitedFor: '폭발적으로 성장하는 인도 시장에서 의미 있는 점유율을 차지하기 위해 장기적인 파트너십을 맺고자 하는 글로벌 우수 기업.',
        deliverables: [
          '인도 현지에서 고객사 브랜드 이름으로 100% 전업 활동하는 전담 사업 개발 매니저 배정',
          '지속적이고 적극적인 바이어 영업 발굴, 후속 추적 및 최종 계약 체결 협상 상시 지원',
          '중앙 규제 기관(CDSCO), 주요 산업 판매망 및 대기업 구매 결정권자와의 전략적 제휴',
          '매월 정례적인 영업 분석 회의 및 상세한 임원 보고서(Executive Progress) 발급',
          '인도 국내 물류 창고(Warehouse) 연계, 화물 유통 관리 및 로컬 마케팅 대행'
        ],
        timeline: '12개월 단위 지속 계약 운영 (연장 가능)',
        badge: '인도 전담支社 수임 • 적극 추천'
      }
    ],
    ja: [
      {
        id: 'market-access',
        name: '市場アクセス・プログラム',
        tagline: 'インド市場進出の足がかりを築く',
        objective: '短期間でインド現地市場の受容性を測り、製品需要を実証し、最初の販売代理店候補やバイヤーからの関心を確実に確保します。',
        bestSuitedFor: '本格的な事業展開に投資する前に、インド市場の潜在力や薬事規制などのクリアランス要件をスピーディに見極めたい中小企業やグローバルブランド。',
        deliverables: [
          '貴社専用のインド市場参入位置づけ分析および薬事許認可プロセスの整合確認',
          '現地有力バイヤーおよびディストリビューター上位10社のリスト編纂・詳細分析',
          '事前調整された確度の高いバイヤーとの5〜8回の現地個別対面ミーティング実施',
          'BRIDGYXの実務役員が現地商談のすべてに同席し、交渉および調整を密着サポート',
          '実地での引き合いに基づく、商談フォローアップおよび商業的推奨報告書の提供'
        ],
        timeline: '3〜4ヶ月（事前準備 + 実地営業活動 + 追跡調査）',
        badge: '市場反応・適合性の実地検証'
      },
      {
        id: 'growth-partner',
        name: '専任グローカル・パートナーシップ',
        tagline: 'インド国内における常設の強力な販売エンジン',
        objective: 'インド国内に専用かつ長期的な販売体制を確立し、ディストリビューション網を拡大、持続的かつ最大規模の売上成長を牽引します。',
        bestSuitedFor: '急成長を遂げる巨大なインド市場において、主導的なシェアを奪いに行くコミットメントを持った国際的リーディングカンパニー。',
        deliverables: [
          '貴社の名義・ブランドの専任担当としてインド現地でフルタイム稼働する事業開発マネージャーの配属',
          '定常的かつ能動的なリード創出、日々の営業フォローアップ、および成約に向けた商談代行',
          '政府・薬事規制当局、主要流通チャネル、および大手コーポレートバ이어との関係性強化',
          '月次の業務プロセス定例会議の開催と、透明性の高い詳細な実績進捗レポート of 提供',
          '現地提携倉庫（ロジスティクス）の手配調整、納品・配送の監査、およびローカルマーケティング代行'
        ],
        timeline: '12ヶ月継続契約（定常更新型）',
        badge: 'インド専任支社・事業部門としてのフル稼働（強く推奨）'
      }
    ],
    ru: [
      {
        id: 'market-access',
        name: 'Программа доступа к рынку',
        tagline: 'Обоснование ваших позиций в Индии',
        objective: 'Тестирование индийского рынка, подтверждение спроса и обеспечение первоначального интереса дистрибьюторов в сжатые сроки.',
        bestSuitedFor: 'МСП и международные бренды, желающие оценить потенциал индийского рынка и регуляторную среду перед полномасштабными инвестициями.',
        deliverables: [
          'Индивидуальный анализ позиционирования и оценка регуляторной осуществимости проекта в Индии',
          'Выявление и профилирование топ-10 потенциальных покупателей или дистрибьюторов',
          'Организация поездки с проведением от 5 до 8 высококвалифицированных личных встреч',
          'Сопровождение старшим руководителем BRIDGYX во время всех очных встреч в стране',
          'Подробный отчет по результатам встреч с коммерческими рекомендациями'
        ],
        timeline: '3–4 месяца (Подготовка + Активные встречи + Сопровождение)',
        badge: 'ТЕСТ И ПРОВЕРКА СООТВЕТСТВИЯ'
      },
      {
        id: 'growth-partner',
        name: 'Программа «Партнер по росту»',
        tagline: 'Ваш постоянный коммерческий двигатель в Индии',
        objective: 'Создание выделенного долгосрочного присутствия в Индии, масштабирование дистрибьюторской сети и стабильное увеличение продаж.',
        bestSuitedFor: 'Крупные международные компании, ориентированные на завоевание значительной доли быстрорастущего индийского рынка.',
        deliverables: [
          'Выделенный специалист по развитию бизнеса в Индии, представляющий ваш бренд на полную ставку',
          'Непрерывное и проактивное привлечение клиентов, регулярное взаимодействие и переговоры',
          'Стратегическое взаимодействие с государственными органами, торговыми сетями и закупщиками',
          'Ежемесячные отчетные встречи и детальные прогресс-отчеты для руководства',
          'Координация складирования внутри страны, логистическое обеспечение и локальный маркетинг'
        ],
        timeline: '12 месяцев непрерывного сотрудничества (С продлением)',
        badge: 'РЕКОМЕНДОВАНО • ПОЛНЫЙ НАБОР ВОЗМОЖНОСТЕЙ'
      }
    ],
    zh: [
      {
        id: 'market-access',
        name: '市场接入计划 (Market Access Program)',
        tagline: '在印度建立您的商业立足点',
        objective: '在极度压缩的时间周期内，对印度本土 market 展开实地测试，验证产品硬性需求，并锁定第一批核心代理与买家意向。',
        bestSuitedFor: '计划在投入全套驻点和高额投资前，合理论证印度市场商机、关税与法规合规壁垒的中小企业与国际品牌。',
        deliverables: [
          '定制化的印度本土产品定位分析及药事注册/法规可行性双重评估报告',
          '锁定、核实并详细剖析全印最对口的 10 家潜在核心买家 or 总代候选',
          '精心组织的赴印商务行程，保障 5 至 8 场预审合格的、高管面对面实质谈判',
          'BRIDGYX 的高级业务开发合伙人全程现场同席陪同，协助商务博弈与对焦',
          '详尽的实地成交跟进反馈报告，附带本土价格模型与操作路径方案'
        ],
        timeline: '3 至 4 个月 (前期准备 + 赴印实地对接 + 会展跟进与成果交付)',
        badge: '市场可行性与买家反应验证'
      },
      {
        id: 'growth-partner',
        name: '专属增长伙伴计划 (Growth Partner Program)',
        tagline: '您在印度当地的常设商业销售引擎',
        objective: '在印度建立全天候专属、长期的实体商业体系，梯次拉升销售网络版图，保障出货金额与回购订单的定常攀升。',
        bestSuitedFor: '致力于在高速成长且庞大的印度整体消费市场中，夺取核心分销份额和建立战略护城河的优秀国际企业。',
        deliverables: [
          '一位在印度当地代表贵司品牌、100% 全职工作的专属业务拓展高管',
          '日复一日、高度主动的主动式潜在大客户发掘、样品落地追踪与合同调签',
          '直接对接中央与地方监管部门(CDSCO)、全印最大连锁零售商和顶级综合医院',
          '每月召开业务对焦审查例会，提供全程透明、结构严整的高管工作日志',
          '负责印度境内的保税仓、分仓物流配送监察以及高水准的本土化营销代办'
        ],
        timeline: '12 个月期定常合作周期 (可滚动续约)',
        badge: '承担印度办事处/全套销售部门职责（强烈推荐）'
      }
    ],
    ar: [
      {
        id: 'market-access',
        name: 'برنامج دخول السوق (Market Access)',
        tagline: 'تأسيس موطئ قدم لشركتك في الهند',
        objective: 'اختبار السوق الهندي وتأكيد الطلب على منتجاتك والحصول على اهتمام الموزعين أو كبار المشترين الأوائل في إطار زمني مضغوط.',
        bestSuitedFor: 'الشركات الصغيرة والمتوسطة والعلامات التجارية العالمية التي تسعى لتقييم إمكانات السوق الهندية والقوانين قبل الاستثمار بفرع كامل.',
        deliverables: [
          'تحليل مخصص للتموضع في السوق الهندية وتقييم الجدوى التنظيمية والموافقات',
          'تحديد وتدقيق قائمة لأكبر 10 مشترين وموزعين محتملين لمنتجات شركتك',
          'بعثة تجارية منسقة تتضمن من 5 إلى 8 اجتماعات وجهاً لوجه مؤهلة ومدروسة مسبقًا',
          'مرافقة مسؤول تنفيذي أول من BRIDGYX لك خلال جميع الاجتماعات على الأرض في الهند',
          'تقرير متابعة شامل يتضمن التوصيات العملية والمسارات التجارية المقترحة'
        ],
        timeline: '3 إلى 4 أشهر (التجهيز + البعثة النشطة + المتابعة)',
        badge: 'اختبار الجدوى وتفاعل السوق'
      },
      {
        id: 'growth-partner',
        name: 'برنامج شريك النمو المخصص (Growth Partner)',
        tagline: 'محرك مبيعاتك التجاري والداخلي المستمر في الهند',
        objective: 'تأسيس حضور تجاري متفرغ وطويل الأجل في الهند، وتوسيع نطاق شبكات التوزيع والمبيعات وتأمين تكرار طلبات التوريد بشكل مستمر.',
        bestSuitedFor: 'الشركات العالمية القائمة الملتزمة باكتساب حصة سوقية كبيرة من السوق الهندية سريعة النمو والضخمة.',
        deliverables: [
          'مدير تطوير أعمال متفرغ وذو خبرة يمثل علامتك التجارية في الهند بدوام كامل',
          'توليد عملاء محتملين مستمر ونشط، والمتابعات المستمرة، ودعم المفاوضات والتعاقد',
          'التحالف الاستراتيجي مع الجهات الحكومية والرقابية وقنوات البيع كبار المشترين',
          'اجتماعات مراجعة تشغيلية شهرية وتقارير تقدم شاملة تسلم للإدارة العليا للشركة',
          'تنسيق المستودعات اللوجستية داخل الهند، الجمارك، ودعم التسويق الموطن'
        ],
        timeline: 'تعاون مستمر على مدار 12 شهرًا (قابل للتجديد دوريًا)',
        badge: 'تمثيل كامل كفرع مخصص لشركتك (موصى به بشدة)'
      }
    ]
  };

export function getLocalizedPrograms(language: string): LocalizedProgram[] {
  return localizedProgramsData[language] || localizedProgramsData.en;
}

export interface EstimatesData {
  recommended: string;
  timeline: string;
  deliverables: string[];
  outcomes: string[];
}

export const extraTranslations: Record<string, Record<string, string>> = {
  en: {
    progCompHeader: "PROGRAM COMPARISON",
    progCompTitle: "Side-by-Side Scope Analysis",
    progCompDimension: "DIMENSION",
    progCompMarketAccess: "MARKET ACCESS PROGRAM",
    progCompGrowthPartner: "GROWTH PARTNER PROGRAM",
    progCompDimObjective: "Primary Objective",
    progCompDimTimeline: "Engagement Timeline",
    progCompDimSupport: "Execution Support",
    progCompDimPipeline: "Deliverable Pipeline",
    progCompDimLifecycle: "Ideal Lifecycle Stage",
    progCompMADescObjective: "Validate product demand & regulatory hurdles in India.",
    progCompMADescTimeline: "3 to 4 Months (Preparation + Active Mission).",
    progCompMADescSupport: "BRIDGYX executive coordinates initial outreach and guides on-ground mission.",
    progCompMADescPipeline: "5 to 8 qualified direct buyer meetings + comprehensive mission logs.",
    progCompMADescLifecycle: "Feasibility evaluation & market check stage.",
    progCompGPDescObjective: "Establish ongoing commercial sales and distributor network scale.",
    progCompGPDescTimeline: "12-Month Ongoing Cycle (Renewable).",
    progCompGPDescSupport: "Dedicated on-ground BD professional representing your company daily.",
    progCompGPDescPipeline: "Active sales funnel, warehousing, monthly audit, local marketing representation.",
    progCompGPDescLifecycle: "Ready to deploy sustained regional and commercial scale in India.",
    configFootnote: "Estimates are generated dynamically based on active commercial benchmarks and CDSCO/Custom regulations in India as of 2026.",
    configMethodologyOnGround: "On-Ground Representation",
    configClientSide: "100% Client-Side Rendered Setup",
    configLockScope: "Lock in This Scope"
  },
  es: {
    progCompHeader: "COMPARACIÓN DE PROGRAMAS",
    progCompTitle: "Análisis Detallado del Alcance",
    progCompDimension: "DIMENSIÓN",
    progCompMarketAccess: "PROGRAMA DE ACCESO AL MERCADO",
    progCompGrowthPartner: "PROGRAMA DE SOCIO DE CRECIMIENTO",
    progCompDimObjective: "Objetivo Principal",
    progCompDimTimeline: "Cronograma de Compromiso",
    progCompDimSupport: "Soporte de Ejecución",
    progCompDimPipeline: "Canal de Entregables",
    progCompDimLifecycle: "Etapa Ideal del Ciclo de Vida",
    progCompMADescObjective: "Validar la demanda del producto y los obstáculos regulatorios en la India.",
    progCompMADescTimeline: "3 a 4 meses (preparación y misión activa).",
    progCompMADescSupport: "El ejecutivo de BRIDGYX coordina el contacto inicial y guía la misión sobre el terreno.",
    progCompMADescPipeline: "5 a 8 reuniones calificadas con compradores directos y registros de misión completos.",
    progCompMADescLifecycle: "Etapa de evaluación de viabilidad y control de mercado.",
    progCompGPDescObjective: "Establecer ventas comerciales continuas y escala de red de distribuidores.",
    progCompGPDescTimeline: "Ciclo continuo de 12 meses (renovable).",
    progCompGPDescSupport: "Profesional de desarrollo de negocios dedicado sobre el terreno que representa a su empresa diariamente.",
    progCompGPDescPipeline: "Embudo de ventas activo, almacenamiento, auditoría mensual y representación de marketing local.",
    progCompGPDescLifecycle: "Listo para desplegar una escala regional y comercial sostenida en la India.",
    configFootnote: "Las estimaciones se generan dinámicamente según los puntos de referencia comerciales activos y las regulaciones de aduanas/CDSCO en la India a partir de 2026.",
    configMethodologyOnGround: "Representación sobre el terreno",
    configClientSide: "Configuración 100% renderizada del lado del cliente",
    configLockScope: "Fijar este alcance"
  },
  fr: {
    progCompHeader: "COMPARAISON DES PROGRAMMES",
    progCompTitle: "Analyse Comparative de Portée",
    progCompDimension: "DIMENSION",
    progCompMarketAccess: "PROGRAMME D'ACCÈS AU MARCHÉ",
    progCompGrowthPartner: "PROGRAMME DE PARTENARIAT DE CROISSANCE",
    progCompDimObjective: "Objectif Principal",
    progCompDimTimeline: "Calendrier d'Engagement",
    progCompDimSupport: "Soutien à l'Exécution",
    progCompDimPipeline: "Livrables Attendus",
    progCompDimLifecycle: "Étape Idéale du Cycle de Vie",
    progCompMADescObjective: "Valider la demande de produits et les obstacles réglementaires en Inde.",
    progCompMADescTimeline: "3 à 4 mois (préparation et mission active).",
    progCompMADescSupport: "Un cadre de BRIDGYX coordonne la prise de contact initiale et guide la mission sur le terrain.",
    progCompMADescPipeline: "5 à 8 rendez-vous qualifiés avec des acheteurs directs et rapports de mission complets.",
    progCompMADescLifecycle: "Étape d'évaluation de la faisabilité et d'étude de marché.",
    progCompGPDescObjective: "Établir des ventes commerciales régulières et développer le réseau de distribution.",
    progCompGPDescTimeline: "Cycle continu de 12 mois (renouvelable).",
    progCompGPDescSupport: "Un professionnel du développement commercial dédié sur le terrain représentant votre entreprise quotidiennement.",
    progCompGPDescPipeline: "Tunnel de vente actif, entreposage, audit mensuel et représentation marketing locale.",
    progCompGPDescLifecycle: "Prêt à déployer une présence régionale et commerciale durable en Inde.",
    configFootnote: "Les estimations sont générées de manière dynamique sur la base des repères commerciaux actifs et des réglementations douanières/CDSCO en Inde en 2026.",
    configMethodologyOnGround: "Représentation sur le terrain",
    configClientSide: "Configuration 100% rendue côté client",
    configLockScope: "Valider cette portée"
  },
  de: {
    progCompHeader: "PROGRAMMVERGLEICH",
    progCompTitle: "Detaillierter Leistungsumfang-Vergleich",
    progCompDimension: "DIMENSION",
    progCompMarketAccess: "MARKTZUGANGSPROGRAMM",
    progCompGrowthPartner: "WACHSTUMSPARTNER-PROGRAMM",
    progCompDimObjective: "Hauptziel",
    progCompDimTimeline: "Laufzeit des Engagements",
    progCompDimSupport: "Unterstützung bei der Umsetzung",
    progCompDimPipeline: "Pipeline der Ergebnisse",
    progCompDimLifecycle: "Ideale Lebenszyklusphase",
    progCompMADescObjective: "Validierung der Produktnachfrage und regulatorischer Hürden in Indien.",
    progCompMADescTimeline: "3 bis 4 Monate (Vorbereitung + Mission).",
    progCompMADescSupport: "BRIDGYX-Führungskraft koordiniert die erste Kontaktaufnahme und leitet die Mission vor Ort.",
    progCompMADescPipeline: "5 bis 8 qualifizierte Direktkundentreffen + umfassende Missionsprotokolle.",
    progCompMADescLifecycle: "Phase der Machbarkeitsprüfung und Marktanalyse.",
    progCompGPDescObjective: "Aufbau eines kontinuierlichen Vertriebs und Skalierung des Händlernetzes.",
    progCompGPDescTimeline: "Fortlaufender 12-Monats-Zyklus (verlängerbar).",
    progCompGPDescSupport: "Engagierter BD-Experte vor Ort, der Ihr Unternehmen täglich vertritt.",
    progCompGPDescPipeline: "Aktiver Vertriebstrichter, Lagerung, monatliches Audit, lokale Marketingvertretung.",
    progCompGPDescLifecycle: "Bereit für den dauerhaften regionalen und kommerziellen Ausbau in Indien.",
    configFootnote: "Schätzungen werden dynamisch auf der Grundlage aktiver kommerzieller Benchmarks und CDSCO-/Zollvorschriften in Indien ab 2026 generiert.",
    configMethodologyOnGround: "Vertretung vor Ort",
    configClientSide: "100% clientseitig gerenderte Einrichtung",
    configLockScope: "Diesen Umfang festlegen"
  },
  ko: {
    progCompHeader: "프로그램 정밀 비교 분석",
    progCompTitle: "상세 지원 내용 매트릭스",
    progCompDimension: "비교 차원",
    progCompMarketAccess: "시장 진입 프로그램",
    progCompGrowthPartner: "성장 파트너 프로그램",
    progCompDimObjective: "핵심 비즈니스 목표",
    progCompDimTimeline: "기본 계약 기간",
    progCompDimSupport: "실무 실행 및 지원",
    progCompDimPipeline: "산출 파이프라인",
    progCompDimLifecycle: "적합한 비즈니스 단계",
    progCompMADescObjective: "인도 시장의 실제 수요 검증 및 규제 인허가 장벽 파악.",
    progCompMADescTimeline: "3~4개월 (준비 기간 및 오프라인 미팅 출장 포함).",
    progCompMADescSupport: "BRIDGYX 임원이 1차 바이어 발굴을 이끌고 현지 미팅 일정을 조율합니다.",
    progCompMADescPipeline: "5~8회 유력 바이어 오프라인 일대일 미팅 보장 및 상세 출장 일지 제공.",
    progCompMADescLifecycle: "인도 현지 비즈니스 시장 평가 및 타당성 타진 단계.",
    progCompGPDescObjective: "지속적인 상업적 컨테이너 발주 확보 및 대형 총판망 전국 확장.",
    progCompGPDescTimeline: "12개월 단위 연간 협력 주기 (매년 갱신 가능).",
    progCompGPDescSupport: "전담 현지 비즈니스 개발 매니저가 귀사의 인도 지사 역할을 수행하며 매일 영업 활동을 벌입니다.",
    progCompGPDescPipeline: "활성화된 영업 퍼널 제어, 물류 창고 관리, 품질 정례 실사, 로컬 마케팅 대표 수임.",
    progCompGPDescLifecycle: "안정적인 인도 물류 공급망 및 전국 유통 지사망 확보 준비 완료.",
    configFootnote: "모든 예측치는 인도 현지 CDSCO 보건부 법령, 보세 항만 세관 수칙 및 2026년 기준 실질 유통 동향을 바탕으로 도출되었습니다.",
    configMethodologyOnGround: "인도 현지 100% 온그라운드 실무 대행",
    configClientSide: "100% 클라이언트 실시간 연산 구동",
    configLockScope: "이 가이드라인으로 문의하기"
  },
  ja: {
    progCompHeader: "プログラムの範囲比較分析",
    progCompTitle: "実务代表代行・詳細マトリクス",
    progCompDimension: "比較項目",
    progCompMarketAccess: "市場アクセス・プログラム",
    progCompGrowthPartner: "専任グローカル・パートナーシップ",
    progCompDimObjective: "主要目標",
    progCompDimTimeline: "協業期間",
    progCompDimSupport: "実行サポート体制",
    progCompDimPipeline: "主要交付プロセス",
    progCompDimLifecycle: "推奨される進出段階",
    progCompMADescObjective: "製品需要の実地検証、および初期規制許認可プロセスの整合。",
    progCompMADescTimeline: "3〜4ヶ月（事前準備、および実地同行ミッション含む）。",
    progCompMADescSupport: "BRIDGYXの実務役員が事前営業을主導し、現地出張を総合支援します。",
    progCompMADescPipeline: "5〜8回の対面確約バイヤー面談、および詳細な実商談折衝ログ。",
    progCompMADescLifecycle: "インド進出の妥当性評価および一次製品テストフェーズ。",
    progCompGPDescObjective: "継続的な大口契約（PO）の獲得、およびインド全国での強固な流通網構築。",
    progCompGPDescTimeline: "12ヶ月定常サイクル（定常更新型）。",
    progCompGPDescSupport: "貴社のためにフルタイムで動く現地専任BDマネージャーが日々のアプローチを代行。",
    progCompGPDescPipeline: "継続的な営業パイプライン、提携倉庫ロジ、月次監査、ローカルプロモーション。",
    progCompGPDescLifecycle: "本格的なインポート・通関ライセンス獲得、およびインド全国での販路開拓期。",
    configFootnote: "シミュレーション結果は、2026年時点の現地CDSCO薬事法、港湾関税規則、および実営業データに基づいて算出されています。",
    configMethodologyOnGround: "現地100%オングランド実務代表代行",
    configClientSide: "100% クライアントサイド計算",
    configLockScope: "このシミュレーションで相談する"
  },
  ru: {
    progCompHeader: "СРАВНЕНИЕ ПРОГРАММ",
    progCompTitle: "Подробный сравнительный анализ",
    progCompDimension: "КРИТЕРИЙ",
    progCompMarketAccess: "ПРОГРАММА ДОСТУПА К РЫНКУ",
    progCompGrowthPartner: "ПРОГРАММА «ПАРТНЕР ПО РОСТУ»",
    progCompDimObjective: "Основная цель",
    progCompDimTimeline: "Сроки сотрудничества",
    progCompDimSupport: "Поддержка исполнения",
    progCompDimPipeline: "План поставок результатов",
    progCompDimLifecycle: "Идеальный этап жизненного цикла",
    progCompMADescObjective: "Проверка спроса на продукцию и регуляторных препятствий в Индии.",
    progCompMADescTimeline: "3–4 месяца (подготовка + активная поездка).",
    progCompMADescSupport: "Руководитель BRIDGYX координирует первые контакты и руководит поездкой на месте.",
    progCompMADescPipeline: "5–8 квалифицированных встреч с покупателями + подробные отчеты.",
    progCompMADescLifecycle: "Этап оценки технико-экономической осуществимости и анализа рынка.",
    progCompGPDescObjective: "Организация стабильных коммерческих продаж и расширение дистрибьюторской сети.",
    progCompGPDescTimeline: "12-месячный непрерывный цикл (с возможностью продления).",
    progCompGPDescSupport: "Выделенный специалист по развитию бизнеса на месте ежедневно представляет вашу компанию.",
    progCompGPDescPipeline: "Активная воронка продаж, складирование, ежемесячный аудит, местное маркетинговое представительство.",
    progCompGPDescLifecycle: "Готовность к запуску устойчивого регионального и коммерческого масштабирования в Индии.",
    configFootnote: "Оценки формируются динамически на основе текущих коммерческих показателей и правил CDSCO/таможни Индии по состоянию на 2026 год.",
    configMethodologyOnGround: "Представительство на месте",
    configClientSide: "100% расчет на стороне клиента",
    configLockScope: "Выбрать этот объем"
  },
  zh: {
    progCompHeader: "两套合作计划详细对比",
    progCompTitle: "实地代办支持范围对照表",
    progCompDimension: "对比维度",
    progCompMarketAccess: "市场接入计划",
    progCompGrowthPartner: "专属增长伙伴计划",
    progCompDimObjective: "首要商业目标",
    progCompDimTimeline: "签约服务期限",
    progCompDimSupport: "代表处高管团队",
    progCompDimPipeline: "核心交付成果物",
    progCompDimLifecycle: "适用生命周期阶段",
    progCompMADescObjective: "在印度本土验证产品受容性，论证清关与药事注册合规壁垒。",
    progCompMADescTimeline: "3 至 4 个月 (前期对焦与本土面对面商谈)。",
    progCompMADescSupport: "由 BRIDGYX 的业务合伙人策划前期沟通并主导实地出差。",
    progCompMADescPipeline: "提供 5 至 8 场预审合规的实质大客户商谈会及跟进方案书。",
    progCompMADescLifecycle: "进行可行性探索和多级价格通道论证评估。",
    progCompGPDescObjective: "建立稳定的商业出货（PO）与全印各层级总代理销售网络。",
    progCompGPDescTimeline: "12 个月经常性服务周期 (可年度滚动续签)。",
    progCompGPDescSupport: "由指派的高管工程师/经理代表贵司名义，开展全天候实地开拓与维护。",
    progCompGPDescPipeline: "全套经常性销售漏斗、仓储代办、品质年检协调、本土全套营销大行。",
    progCompGPDescLifecycle: "具备充足产能、准备在印度进行定常商业出货和大区铺货。",
    configFootnote: "所有推估数值均基于 2026 年印度最新个人信息DPDP Act、中央药品控制局 (CDSCO) 药事准入标准与实地分销 benchmarks 设计。",
    configMethodologyOnGround: "全渠道实地商业代理代办",
    configClientSide: "100% 客户端实时响应评估",
    configLockScope: "锁定并对焦该计划范围"
  },
  ar: {
    progCompHeader: "مصفوفة مقارنة البرامج التجارية",
    progCompTitle: "تحليل مقارنة بنود البرامج التجارية",
    progCompDimension: "البند",
    progCompMarketAccess: "برنامج دخول السوق",
    progCompGrowthPartner: "برنامج شريك النمو المخصص",
    progCompDimObjective: "الهدف الرئيسي",
    progCompDimTimeline: "الجدول الزمني للتعاون",
    progCompDimSupport: "الدعم والتمثيل التشغيلي",
    progCompDimPipeline: "المخرجات والمهام",
    progCompDimLifecycle: "المرحلة التشغيلية المثالية",
    progCompMADescObjective: "اختبار تفاعل السوق والجدوى التنظيمية والموافقات.",
    progCompMADescTimeline: "من 3 إلى 4 أشهر (التجهيز والبعثة الميدانية).",
    progCompMADescSupport: "يتولى مسؤول أول من BRIDGYX تنسيق التواصل واللقاءات الميدانية.",
    progCompMADescPipeline: "من 5 إلى 8 اجتماعات مؤهلة وجهاً لوجه + تقرير البعثة.",
    progCompMADescLifecycle: "مرحلة دراسة الجدوى وتقييم السوق وتفاعل المشترين.",
    progCompGPDescObjective: "تأسيس مبيعات مستمرة وتوسيع الموزعين وعقود التوريد.",
    progCompGPDescTimeline: "دورة تشغيلية مستمرة لـ 12 شهرًا (تجدد دوريًا).",
    progCompGPDescSupport: "مدير تطوير أعمال مخصص يمثل شركتكم يوميًا على الأرض في الهند.",
    progCompGPDescPipeline: "مسار مبيعات نشط، مستودعات، تدقيق شهري، وتسويق وتمثيل محلي.",
    progCompGPDescLifecycle: "جاهزية كاملة لتأمين تدفقات مبيعات مستمرة وتكرار الطلبات.",
    configFootnote: "التقديرات والنتائج جرى احتسابها وتحديثها بناءً على قوانين الاستيراد CDSCO والجمارك والضرائب في الهند لعام 2026.",
    configMethodologyOnGround: "التمثيل المباشر على الأرض 100%",
    configClientSide: "حسابات فورية ومباشرة",
    configLockScope: "تأكيد هذا المسار والاستفسار"
  }
};

export function getExtraTranslation(lang: string, key: string): string {
  const normalizedLang = extraTranslations[lang] ? lang : "en";
  return extraTranslations[normalizedLang][key] || extraTranslations["en"][key] || key;
}

export const sectorNames: Record<string, Record<string, string>> = {
  healthcare: {
    en: "Healthcare", es: "Salud", fr: "Santé", de: "Gesundheitswesen",
    ko: "헬스케어", ja: "医療", ru: "Здравоохранение", zh: "医疗健康", ar: "الرعاية الطبية"
  },
  beauty: {
    en: "Beauty", es: "Belleza", fr: "Beauté", de: "Schönheit",
    ko: "뷰티", ja: "ビューティー", ru: "Красота", zh: "美妆消费", ar: "مستحضرات التجميل"
  },
  manufacturing: {
    en: "Manufacturing", es: "Manufactura", fr: "Fabrication", de: "Fertigung",
    ko: "제조업", ja: "工業製造", ru: "Производство", zh: "先进制造", ar: "التصنيع"
  },
  tech: {
    en: "SaaS / Tech", es: "SaaS / Tecnología", fr: "SaaS / Tech", de: "SaaS / Tech",
    ko: "SaaS / 테크", ja: "SaaS / Tech", ru: "SaaS / Технологии", zh: "SaaS / 科技", ar: "برمجيات SaaS والتقنية"
  }
};

export function getSectorName(lang: string, ind: string): string {
  const norm = sectorNames[ind] || sectorNames["healthcare"];
  return norm[lang] || norm["en"];
}

const earlyStageLabels: Record<string, string> = {
  en: "Feasibility check & initial check",
  es: "Verificación de viabilidad e inspección inicial",
  fr: "Étude de faisabilité et diagnostic initial",
  de: "Machbarkeitsprüfung & Erstanalyse",
  ko: "초기 타당성 파악 & 수입 규제 조사 단계",
  ja: "初期可能性評価 ＆ 薬事法規の検証段階",
  ru: "Оценка осуществимости и первичный анализ",
  zh: "初期可行性探索及法规壁垒评估阶段",
  ar: "دراسة الجدوى وتفاعل المشترين وتراخيص الاستيراد"
};

const midStageLabels: Record<string, string> = {
  en: "Regional partner setup & initial POs",
  es: "Configuración de socios regionales y pedidos iniciales (POs)",
  fr: "Sélection de partenaires régionaux et premières commandes (POs)",
  de: "Regionale Partnerauswahl & erste Bestellungen (POs)",
  ko: "대구역 총판 개설 & 초도 부품 발주(PO) 단계",
  ja: "主要大都市でのパートナー・総代理契約 ＆ 初回発注段階",
  ru: "Поиск региональных партнеров и первые заказы (PO)",
  zh: "大区核心代理开发与首次小批量贸易出货",
  ar: "تأسيس الموزعين الإقليميين وبدء طلبات التوريد"
};

const expansionStageLabels: Record<string, string> = {
  en: "Nationwide scaling & recurring flow",
  es: "Escalamiento nacional y flujo recurrente",
  fr: "Déploiement national et flux régulier",
  de: "Indienweite Skalierung & fortlaufender Auftragsfluss",
  ko: "인도 전역 유통망 확장 & 반복적인 납품 안정화 단계",
  ja: "インド全国への販売網拡大 ＆ 定常リピート発注段階",
  ru: "Масштабирование по всей стране и регулярные поставки",
  zh: "向二三级城市梯次推进及定常集装箱供应链",
  ar: "التوسع وتكرار طلبات التوريد وعقود التوريد المستمرة"
};

export function getStageLabel(lang: string, stage: string): string {
  const labels = stage === "early" ? earlyStageLabels : stage === "mid" ? midStageLabels : expansionStageLabels;
  return labels[lang] || labels["en"];
}

// Estimates Database
const estimatesDb: Record<string, Record<string, Record<string, Record<string, string[] | string>>>> = {
  healthcare: {
    recommended: {
      early: {
        en: "Market Access Program", es: "Programa de Acceso al Mercado", fr: "Programme d'Accès au Marché", de: "Marktzugangsprogramm",
        ko: "시장 진입 프로그램", ja: "市場アクセス・プログラム", ru: "Программа доступа к рынку", zh: "市场接入计划", ar: "برنامج دخول السوق"
      },
      other: {
        en: "Growth Partner Program", es: "Programa de Socio de Crecimiento", fr: "Programme de Partenariat de Croissance", de: "Wachstumspartner-Programm",
        ko: "성장 파트너 프로그램", ja: "専任グローカル・パートナーシップ", ru: "Программа «Партнер по росту»", zh: "专属增长伙伴计划", ar: "برنامج شريك النمو المخصص"
      }
    },
    timeline: {
      early: {
        en: "3 to 4 Months", es: "3 a 4 meses", fr: "3 à 4 mois", de: "3 bis 4 Monate",
        ko: "3~4개월", ja: "3〜4ヶ月", ru: "3-4 месяца", zh: "3 至 4 个月", ar: "من 3 إلى 4 أشهر"
      },
      other: {
        en: "12-Month Engagement", es: "Compromiso de 12 meses", fr: "Engagement de 12 mois", de: "12-monatiges Engagement",
        ko: "12개월 기본 계약 (연장 가능)", ja: "12ヶ月定常契約", ru: "12-месячное сотрудничество", zh: "12 个月持续合作", ar: "عقد مستمر لـ 12 شهرًا"
      }
    },
    deliverables: {
      early: {
        en: [
          "Regulatory / CDSCO compliance pre-audit report",
          "5 to 8 Pre-qualified Hospital/Distributor meetings",
          "Indian pricing & margin structure model mapping",
          "Senior accompaniment during meeting mission"
        ],
        es: [
          "Informe de preauditoría de cumplimiento de CDSCO / regulatorio",
          "5 a 8 reuniones precalificadas con hospitales/distribuidores",
          "Mapeo del modelo de estructura de precios y margen en India",
          "Acompañamiento senior durante la misión de reuniones"
        ],
        fr: [
          "Rapport de pré-audit de conformité CDSCO / réglementaire",
          "5 à 8 rendez-vous pré-qualifiés avec des hôpitaux/distributeurs",
          "Cartographie des modèles de prix et des marges en Inde",
          "Accompagnement senior lors de la mission"
        ],
        de: [
          "Bericht zur regulatorischen CDSCO-Konformitätsvorprüfung",
          "5 bis 8 qualifizierte Krankenhaus-/Händlertreffen",
          "Strukturmodellierung für indische Preise und Margen",
          "Begleitung durch erfahrene Führungskraft während der Handelsreise"
        ],
        ko: [
          "제품 및 기기 포트폴리오의 중앙 규제(CDSCO) 타당성 전 사전 감사 보고서",
          "5~8회 검증된 종합병원장 및 의료기기 총판 핵심 오프라인 면담 주선",
          "인도 전역 병원 공급가, 도매 마진율 및 수입 관세 수지 분석 모델링 설계",
          "인도 현지 출장 미팅 시 BRIDGYX 고위 의사결정권자 현장 동행 지원"
        ],
        ja: [
          "製品ポートフォリオの薬事（CDSCO）事前監査および規制整合レポートの作成",
          "5〜8回の実名合意済み総合病院購買長・最有力一次代理店との直接面談設定",
          "インド国内での医療機関価格モデル、ディーラー手数料、および薬事マージン設計",
          "インド現地への渡航営業時における、当社のシニアエグゼクティブによる実商談同席"
        ],
        ru: [
          "Отчет о предварительном аудите соответствия нормативным требованиям CDSCO",
          "5–8 встреч с профильными больницами и дистрибьюторами",
          "Разработка модели ценообразования и маржинальной структуры в Индии",
          "Сопровождение топ-менеджером во время деловой поездки"
        ],
        zh: [
          "针对医疗器械产品组合的中央法规 (CDSCO) 准入可行性预审计评估报告",
          "筹备 5 至 8 场预审合格的顶级综合医院采购总监或核心总代理面谈",
          "全印医院供货单价、总代/分销多级毛利分配以及关税核算模型设计",
          "在印本土会面期间，由 BRIDGYX 的高级合伙人提供全程现场合流和博弈支持"
        ],
        ar: [
          "تقرير التدقيق المسبق للامتثال والموافقات CDSCO للمنتجات الطبية",
          "تنظيم من 5 إلى 8 اجتماعات مؤهلة مسبقًا مع الموزعين وسلاسل المستشفيات",
          "مخطط نموذج الأسعار المحلية لهامش الربح للمستشفيات والجمارك",
          "مرافقة مسؤول تنفيذي أول من BRIDGYX خلال رحلات اللقاءات الميدانية"
        ]
      },
      other: {
        en: [
          "Regulatory / CDSCO compliance pre-audit report",
          "Dedicated Healthcare BD manager in India",
          "Indian pricing & margin structure model mapping",
          "Quarterly direct medical association visits"
        ],
        es: [
          "Informe de preauditoría de cumplimiento de CDSCO / regulatorio",
          "Gerente dedicado de BD de atención médica en India",
          "Mapeo del modelo de estructura de precios y margen en India",
          "Visitas trimestrales directas a asociaciones médicas"
        ],
        fr: [
          "Rapport de pré-audit de conformité CDSCO / réglementaire",
          "Responsable BD santé dédié en Inde",
          "Cartographie des modèles de prix et des marges en Inde",
          "Visites trimestrielles directes des associations médicales"
        ],
        de: [
          "Bericht zur regulatorischen CDSCO-Konformitätsvorprüfung",
          "Engagierter Healthcare-BD-Manager in Indien",
          "Strukturmodellierung für indische Preise und Margen",
          "Vierteljährliche direkte Besuche bei medizinischen Vereinigungen"
        ],
        ko: [
          "제품 및 기기 포트폴리오의 중앙 규제(CDSCO) 타당성 전 사전 감사 보고서",
          "BRIDGYX 인도 본사 소속 전담 헬스케어 사업 개발(BD) 매니저 배정",
          "인도 전역 병원 공급가, 도매 마진율 및 수입 관세 수지 분석 모델링 설계",
          "분기별 주요 의학 연구회 및 병원 의사결정권자 대면 학회 부스/네트워크 대행"
        ],
        ja: [
          "製品ポートフォリオの薬事（CDSCO）事前監査および規制整合レポートの作成",
          "医療・ライフサイエンス領域に特化した現地専任BDマネージャーの配属",
          "インド国内での医療機関価格モデル、ディーラー手数料、および薬事マージン設計",
          "主要な医学会、医療展示会における現地医師会とのネットワーキングおよびアプローチ代行"
        ],
        ru: [
          "Отчет о предварительном аудите соответствия нормативным требованиям CDSCO",
          "Выделенный менеджер по развитию бизнеса в сфере здравоохранения в Индии",
          "Разработка модели ценообразования и маржинальной структуры в Индии",
          "Ежеквартальные прямые контакты с медицинскими ассоциациями"
        ],
        zh: [
          "针对医疗器械产品组合的中央法规 (CDSCO) 准入可行性预审计评估报告",
          "指派常驻在印度的、具有医疗健康背景的专属业务开发 (BD) 经理执行",
          "全印医院供货单价、总代/分销多级毛利分配以及关税核算模型设计",
          "每季度对口拜访特定的医学会协会、大区学术意见领袖并筹备大区直采通道"
        ],
        ar: [
          "تقرير التدقيق المسبق للامتثال والموافقات CDSCO للمنتجات الطبية",
          "مدير تطوير أعمال مخصص ومتخصص في القطاع الطبي في الهند",
          "مخطط نموذج الأسعار المحلية لهامش الربح للمستشفيات والجمارك",
          "زيارات دورية ربع سنوية للجمعيات الطبية والاتحادات ومراكز الشراء الكبرى"
        ]
      }
    },
    outcomes: {
      early: {
        en: [
          "Initial interest letters from tier-1 distributors",
          "Verified regulatory pathway report"
        ],
        es: [
          "Cartas de interés inicial de distribuidores de nivel 1",
          "Informe de ruta regulatoria verificada"
        ],
        fr: [
          "Lettres d'intérêt initiales des distributeurs de niveau 1",
          "Rapport de parcours réglementaire vérifié"
        ],
        de: [
          "Erste Absichtserklärungen von Tier-1-Händlern",
          "Bericht zur verifizierten regulatorischen Roadmap"
        ],
        ko: [
          "인도 최상위 의료기기 유통사들로부터의 1차 수입 거래 의향서(LOI) 확보",
          "검증된 보건부(CDSCO) 인허가 패스웨이 및 타임라인 보고서 제출"
        ],
        ja: [
          "有力医療ディーラーや病院グループからの一次取引関心表明（LOI）の獲得",
          "薬事申請プロセス・想定所要期間・必要書類の公式検証レポートの提供"
        ],
        ru: [
          "Первичные письма о заинтересованности от дистрибьюторов уровня 1",
          "Отчет о верификации нормативно-правового пути"
        ],
        zh: [
          "获取来自印度一级核心医疗分销巨头的首批采购意向书 (LOI)",
          "交付经核实的、官方认可的中央医疗准入及产品注册合规路径报告"
        ],
        ar: [
          "خطابات اهتمام مبدئية LOIs من كبار الموزعين المعتمدين",
          "تقرير ومخطط معتمد للموافقات التنظيمية لتسجيل المنتجات الطبية"
        ]
      },
      other: {
        en: [
          "Nationwide CDSCO clearances & approvals",
          "Recurring quarterly product shipments",
          "Top-5 corporate hospital approvals"
        ],
        es: [
          "Aprobaciones y autorizaciones de CDSCO a nivel nacional",
          "Envíos trimestrales recurrentes de productos",
          "Aprobaciones en los 5 principales hospitales corporativos"
        ],
        fr: [
          "Autorisations et approbations CDSCO nationales",
          "Expéditions trimestrielles récurrentes de produits",
          "Approbations des 5 principaux groupes hospitaliers"
        ],
        de: [
          "Indienweite CDSCO-Zulassungen & Genehmigungen",
          "Wiederkehrende vierteljährliche Produktlieferungen",
          "Zulassungen bei den Top-5 privaten Krankenhausketten"
        ],
        ko: [
          "인도 CDSCO 보건부의 정식 수입 품목 허가 및 유통 규격 클리어 완료",
          "분기 단위의 반복적인 실질 컨테이너 발주 및 해외 통관 공급 개시",
          "인도 5대 대형 프랜차이즈 병원 그룹의 원내 정식 입찰 등록 및 직접 조달 성과 달성"
        ],
        ja: [
          "CDSCO製品登録および輸入クリアランス의完了、公式なライセンスの取得",
          "定常的なコンテナ発注（PO）の獲得、および通関・現地提携倉庫への定常納品開始",
          "インド国内トップ5の総合病院グループへの直接のベンダー登録および資材調達決定"
        ],
        ru: [
          "Официальные разрешения и лицензии CDSCO по всей стране",
          "Регулярные ежеквартальные поставки продукции",
          "Утверждение поставок в топ-5 частных медицинских сетей"
        ],
        zh: [
          "协助获得印度中央药物标准控制局 (CDSCO) 的正规注册与进口批准",
          "建立定常、可持续的季度集装箱实物出货，实现海外贸易收入",
          "在全印前 5 大连锁私立综合医院集团中完成定常供应链准入注册并实现直采"
        ],
        ar: [
          "تأمين الموافقات وتراخيص الاستيراد والتسجيل من CDSCO بالكامل",
          "تأمين تدفق مستمر ومنتظم لشحنات التصدير للموزعين",
          "إدخال منتجاتكم وتوقيع عقود توريد مع أكبر 5 سلاسل مستشفيات كبرى"
        ]
      }
    }
  },
  beauty: {
    recommended: {
      early: {
        en: "Market Access Program", es: "Programa de Acceso al Mercado", fr: "Programme d'Accès au Marché", de: "Marktzugangsprogramm",
        ko: "시장 진입 프로그램", ja: "市場アクセス・プログラム", ru: "Программа доступа к рынку", zh: "市场接入计划", ar: "برنامج دخول السوق"
      },
      other: {
        en: "Growth Partner Program", es: "Programa de Socio de Crecimiento", fr: "Programme de Partenariat de Croissance", de: "Wachstumspartner-Programm",
        ko: "성장 파트너 프로그램", ja: "専任グローカル・パートナーシップ", ru: "Программа «Партнер по росту»", zh: "专属增长伙伴计划", ar: "برنامج شريك النمو المخصص"
      }
    },
    timeline: {
      early: {
        en: "3 Months", es: "3 meses", fr: "3 mois", de: "3 Monate",
        ko: "3개월", ja: "3ヶ月", ru: "3 месяца", zh: "3 个月", ar: "3 أشهر"
      },
      other: {
        en: "12-Month Renewable", es: "Renovable a 12 meses", fr: "12 mois renouvelable", de: "12 Monate, verlängerbar",
        ko: "12개월 기본 계약 (연장 가능)", ja: "12ヶ月継続契約", ru: "12 месяцев, с возможностью продления", zh: "12 个月可滚动续约", ar: "عقد قابل للتجديد لـ 12 شهرًا"
      }
    },
    deliverables: {
      early: {
        en: [
          "Target region retail landscape & competitive mapping",
          "6+ Multi-brand retail or department store head office meetings",
          "E-commerce customs logistics model design",
          "Localized sample testing and consumer reviews"
        ],
        es: [
          "Panorama minorista de la región objetivo y mapeo competitivo",
          "Más de 6 reuniones con oficinas centrales de tiendas minoristas multamarco o grandes almacenes",
          "Diseño de modelo logístico aduanero para comercio electrónico",
          "Pruebas de muestras localizadas y reseñas de consumidores"
        ],
        fr: [
          "Cartographie de la concurrence et du paysage de la vente au détail",
          "6+ réunions de sièges de réseaux de vente au détail ou de grands magasins",
          "Conception de modèles logistiques douaniers pour l'e-commerce",
          "Tests d'échantillons localisés et avis de consommateurs"
        ],
        de: [
          "Einzelhandelslandschaft & Wettbewerbsanalyse der Zielregion",
          "Mehr als 6 Treffen mit Hauptsitzen von H&B-Ketten oder Kaufhäusern",
          "Zoll-Logistikmodellierung für E-Commerce",
          "Lokalisierte Mustertests und Kundenbewertungen"
        ],
        ko: [
          "인도 주요 경제권역의 화장품 H&B 리테일 스토어 맵 및 경쟁사 분석 보고서",
          "6회 이상의 주요 오프라인 멀티숍 본사 MD 및 백화점 바이어 다이렉트 미팅 주선",
          "인도 해외 이커머스 입점을 위한 현지 세관 및 역직구 수송 프로세스 최적화 모델 설계",
          "제품 현지화 피드백 보고서 및 선별된 소비자 대상 블라인드 테스트 평가 리포트 제출"
        ],
        ja: [
          "インド主要都市におけるビューティー小売網の実態把握および競合ベンチマーク分析",
          "6回以上のマルチブランドコスメショップ・百貨店本部MDとの一対一商談設定",
          "現地越境EC進出時の通関手続き・関税モデル、およびロジスティクス体制の構築",
          "現地向け製品ポジショニング、ローカライズ提案、および現地試用レビューの提供"
        ],
        ru: [
          "Анализ розничного рынка целевого региона и конкурентное картирование",
          "Более 6 встреч с руководством розничных сетей H&B или универмагов",
          "Разработка таможенно-логистической модели для e-commerce",
          "Локальное тестирование образцов и сбор отзывов потребителей"
        ],
        zh: [
          "核心大区 H&B 零售网络布局及同类美妆竞品的出货与单价情报分析",
          "筹备 6 场以上对口化妆品连锁集团总部 MD 或百货商场采购总监的面对面商谈",
          "针对美妆跨境电商渠道的清关、跨境物流及本币代收渠道设计",
          "进行本地化的样品试用，搜集并交付特定消费群体的肤感/质地反馈报告"
        ],
        ar: [
          "خريطة السوق لقطاع التجزئة والمنافسين في المناطق المستهدفة",
          "تنظيم أكثر من 6 لقاءات مباشرة مع كبار مسؤولي الشراء في سلاسل التجزئة والمحلات",
          "تصميم نموذج الجمارك والخدمات اللوجستية لقنوات التجارة الإلكترونية",
          "اختبار العينات في السوق المحلي واستطلاع آراء المستهلكين"
        ]
      },
      other: {
        en: [
          "Target region retail landscape & competitive mapping",
          "Full-time Beauty distribution operations manager",
          "E-commerce customs logistics model design",
          "Direct management of e-com channels (Nykaa, Amazon)"
        ],
        es: [
          "Panorama minorista de la región objetivo y mapeo competitivo",
          "Gerente de operaciones de distribución de belleza a tiempo completo",
          "Diseño de modelo logístico aduanero para comercio electrónico",
          "Gestión directa de canales de comercio electrónico (Nykaa, Amazon)"
        ],
        fr: [
          "Cartographie de la concurrence et du paysage de la vente au détail",
          "Responsable des opérations de distribution beauté à plein temps",
          "Conception de modèles logistiques douaniers pour l'e-commerce",
          "Gestion directe des canaux e-commerce (Nykaa, Amazon)"
        ],
        de: [
          "Einzelhandelslandschaft & Wettbewerbsanalyse der Zielregion",
          "Vollzeit-Manager für den Kosmetik-Vertrieb",
          "Zoll-Logistikmodellierung für E-Commerce",
          "Direkte Betreuung von E-Commerce-Kanälen (Nykaa, Amazon)"
        ],
        ko: [
          "인도 주요 경제권역의 화장품 H&B 리테일 스토어 맵 및 경쟁사 분석 보고서",
          "BRIDGYX 인도 본사 소속 전담 뷰티/소비재 유통 채널 비즈니스 매니저 배정",
          "인도 해외 이커머스 입점을 위한 현지 세관 및 역직구 수송 프로세스 최적화 모델 설계",
          "인도 최대 온라인 뷰티 몰 (Nykaa, Amazon, Tira) 직입점 채널 통제 및 마케팅 대행"
        ],
        ja: [
          "インド主要都市におけるビューティー小売網の実態把握および競合ベンチマーク分析",
          "ビューティー・コスメティクス領域に特化した現地フルタイムBDマネージャーの配属",
          "現地越境EC進出時の通関手続き・関税モデル、およびロジスティクス体制 of 構築",
          "主要現地美容EC（Nykaa, Amazon Beauty 等）での製品掲載・運営・広告運用の直接管理"
        ],
        ru: [
          "Анализ розничного рынка целевого региона и конкурентное картирование",
          "Полноштатный операционный менеджер по дистрибуции косметики",
          "Разработка таможенно-логистической модели для e-commerce",
          "Прямое управление каналами e-commerce (Nykaa, Amazon)"
        ],
        zh: [
          "核心大区 H&B 零售网络布局及同类美妆竞品的出货与单价情报分析",
          "指派常驻在印度的、具有美妆/时尚通路背景的专属业务开发 (BD) 经理执勤",
          "针对美妆跨境电商渠道的清关、跨境物流及本币代收渠道设计",
          "直接托管并代运营印度头部在线美妆电商平台 (Nykaa, Amazon, Tira 等)"
        ],
        ar: [
          "خريطة السوق لقطاع التجزئة والمنافسين في المناطق المستهدفة",
          "مدير تشغيل مبيعات وتوزيع مخصص لقطاع مستحضرات التجميل في الهند",
          "تصميم نموذج الجمارك والخدمات اللوجستية لقنوات التجارة الإلكترونية",
          "الإدارة المباشرة لقنوات البيع الإلكترونية الرائدة (مثل Nykaa وAmazon)"
        ]
      }
    },
    outcomes: {
      early: {
        en: [
          "Retail distribution intent letters",
          "Optimal localized pricing model"
        ],
        es: [
          "Cartas de intención de distribución minorista",
          "Modelo de precios localizado óptimo"
        ],
        fr: [
          "Lettres d'intention de distribution au détail",
          "Modèle de tarification localisé optimal"
        ],
        de: [
          "Absichtserklärungen für den Einzelhandelsvertrieb",
          "Optimales lokalisiertes Preismodell"
        ],
        ko: [
          "주요 온오프라인 리테일 본사로부터의 공급 의향서 확보",
          "인도 현지 관세, 타깃 소비자 수용 가격에 부합하는 소매 가격 구조 수립"
        ],
        ja: [
          "大手リテール・H&Bチェーン本部バイヤーからの取扱関心表明書の獲得",
          "インド関税・現地競合を考慮した、競合優位性の高い現地推奨売価の策定"
        ],
        ru: [
          "Письма о намерении розничной дистрибуции",
          "Оптимальная локализованная модель ценообразования"
        ],
        zh: [
          "获取来自美妆连锁或头部大百货采购部的采购意向书 (LOI)",
          "设计剔除关税与中间经纪环节后，极具竞争力的本土零售指导价体系"
        ],
        ar: [
          "خطابات رغبة في الشراء والتعامل من سلاسل التجزئة الكبرى",
          "مخطط نموذج الأسعار المحلية النهائي المناسب والمربح"
        ]
      },
      other: {
        en: [
          "Active placement across 40+ retail doors",
          "Stabilized localized supply chain & customs pathways",
          "Established tier-1 distributor deals"
        ],
        es: [
          "Colocación activa en más de 40 puntos de venta",
          "Cadena de suministro localizada estabilizada y rutas aduaneras",
          "Acuerdos establecidos con distribuidores de nivel 1"
        ],
        fr: [
          "Placement actif dans plus de 40 points de vente",
          "Chaîne d'approvisionnement locale stabilisée et voies douanières",
          "Contrats conclus avec des distributeurs de niveau 1"
        ],
        de: [
          "Aktive Platzierung in über 40 Einzelhandelsfilialen",
          "Stabile lokale Lieferkette & Zollabwicklungswege",
          "Verträge mit Tier-1-Distributoren abgeschlossen"
        ],
        ko: [
          "인도 주요 메트로 도시의 40여 개 오프라인 백화점 및 편집숍 매대 정식 점유",
          "수입 화장품 정식 위생 통관 완료 및 안정적인 도매 유통 공급망 확보",
          "인도 전역의 최상위 종합 화장품 총판 업체들과의 비즈니스 독점 계약 매칭"
        ],
        ja: [
          "インド全域의主要商業施設における40店舗以上の実店舗での店頭棚割り獲得",
          "化粧品輸入ライセンス（CDSCO Cosmetics Registration）の取得、安定したサプライチェーン確立",
          "インド国内最大手ビューティーディストリビューターとの強力な代理店販売契約締結"
        ],
        ru: [
          "Активное размещение продукции в более чем 40 розничных сетях",
          "Стабильная местная цепочка поставок и таможенные маршруты",
          "Заключение сделок с ключевыми дистрибьюторами уровня 1"
        ],
        zh: [
          "协助在全印各大中产商圈的 40+ 线下实体专柜/门店内实现产品铺货",
          "获得正规的化妆品准入批文，保障集装箱货品定常清关、入库和本币转账",
          "锁定并签约印全境最大规模的一级美妆总分销商，开启重复定单流"
        ],
        ar: [
          "التواجد الفعلي في رفوف ومنافذ أكثر من 40 متجر تجزئة راقٍ",
          "استقرار سلاسل التوريد والجمارك وقنوات النقل المحلية بالكامل",
          "إبرام اتفاقيات توزيع حصرية ومربحة مع كبار الموزعين في الهند"
        ]
      }
    }
  },
  manufacturing: {
    recommended: {
      early: {
        en: "Market Access Program", es: "Programa de Acceso al Mercado", fr: "Programme d'Accès au Marché", de: "Marktzugangsprogramm",
        ko: "시장 진입 프로그램", ja: "市場アクセス・プログラム", ru: "Программа доступа к рынку", zh: "市场接入计划", ar: "برنامج دخول السوق"
      },
      other: {
        en: "Growth Partner Program", es: "Programa de Socio de Crecimiento", fr: "Programme de Partenariat de Croissance", de: "Wachstumspartner-Programm",
        ko: "성장 파트너 프로그램", ja: "専任グローカル・パートナーシップ", ru: "Программа «Партнер по росту»", zh: "专属增长伙伴计划", ar: "برنامج شريك النمو المخصص"
      }
    },
    timeline: {
      early: {
        en: "4 Months", es: "4 meses", fr: "4 mois", de: "4 Monate",
        ko: "4개월", ja: "4ヶ月", ru: "4 месяца", zh: "4 个月", ar: "4 أشهر"
      },
      other: {
        en: "12-Month Cycle", es: "Ciclo de 12 meses", fr: "Cycle de 12 mois", de: "12-Monats-Zyklus",
        ko: "12개월 기본 계약 (연장 가능)", ja: "12ヶ月継続契約", ru: "12-месячный цикл", zh: "12 个月持续服务期", ar: "عقد مستمر لـ 12 شهرًا"
      }
    },
    deliverables: {
      early: {
        en: [
          "Automotive/Industrial OEM capability audit mapping",
          "4+ Direct technical procurement meetings",
          "Indian customs duty & warehousing comparison model",
          "Initial technical pitch support"
        ],
        es: [
          "Mapeo de auditoría de capacidad OEM automotriz/industrial",
          "4+ reuniones de adquisición técnica directa",
          "Modelo de comparación de derechos de aduana y almacenamiento en India",
          "Soporte de presentación técnica inicial"
        ],
        fr: [
          "Cartographie d'audit des capacités des équipementiers automobiles/industriels",
          "4+ réunions d'approvisionnement technique direct",
          "Modèle de comparaison des droits de douane et de l'entreposage",
          "Aide à la présentation technique initiale"
        ],
        de: [
          "Kapazitäts-Audit-Mapping für Automobil-/Industrie-OEMs",
          "Mehr als 4 direkte technische Einkaufsmeetings",
          "Vergleichsmodell für indische Zölle & Lagerhaltung",
          "Unterstützung bei der ersten technischen Präsentation"
        ],
        ko: [
          "인도 주요 산업지구의 완성차 및 대형 부품 OEM 타깃 바이어 역량 분석 맵 작성",
          "4회 이상의 OEM 기술 구매 총괄 부서 실무진과의 다이렉트 미팅 주선",
          "인도 항구 관세, 내륙 운송비 및 보세 창고 비용 비교 시뮬레이션 모델 제공",
          "초기 OEM 제품 프리젠테이션 및 기술 요구 사항 (RFQ) 초도 피칭 완벽 지원"
        ],
        ja: [
          "自動車・産業機械の大手OEMの購買・技術要件および競合企業のマッピングレポート提供",
          "4回以上の大手OEM購買部・技術選定責任者との直接アプローチ調整",
          "インド関税・港湾物流費・内陸保税倉庫コストの徹底比較分析レポートの提供",
          "最初の技術的プレゼン・アプローチ資料のローカライズ、および初期折衝サポート"
        ],
        ru: [
          "Картирование аудита возможностей OEM-производителей автомобилей и оборудования",
          "Более 4 прямых встреч по техническим закупкам",
          "Модель сравнения таможенных пошлин Индии и затрат на складирование",
          "Поддержка при первой технической презентации продукта"
        ],
        zh: [
          "针对汽车或工业巨头 OEM 采购要件、技术壁垒及竞品布局的行业审计地图",
          "筹备 4 场以上汽车/工业巨头采购总监或技术选型专家的直接技术面商",
          "针对中印航线、印度港口关税、国内多式联运及保税仓配物流的精细化核算模型",
          "提供产品技术亮点的本地化推介、并对首份技术询价单 (RFQ) 提供跟进方案"
        ],
        ar: [
          "تحليل ودراسة متطلبات مصنعي المعدات الأصلية OEM في القطاع الصناعي",
          "تنظيم 4 لقاءات مباشرة أو أكثر مع مسؤولي المشتريات الهندسية ومصنعي المعدات",
          "نموذج مقارنة تكاليف الجمارك، النقل الداخلي، والتخزين في الهند",
          "الدعم الفني واللوجستي خلال العروض التقديمية الفنية المبكرة"
        ]
      },
      other: {
        en: [
          "Automotive/Industrial OEM capability audit mapping",
          "Dedicated OEM BD Engineer in Pune/Chennai",
          "Indian customs duty & warehousing comparison model",
          "Continuous technical audits & RFQ response management"
        ],
        es: [
          "Mapeo de auditoría de capacidad OEM automotriz/industrial",
          "Ingeniero de BD de OEM dedicado en Pune/Chennai",
          "Modelo de comparación de derechos de aduana y almacenamiento en India",
          "Auditorías técnicas continuas y gestión de respuestas de RFQ"
        ],
        fr: [
          "Cartographie d'audit des capacités des équipementiers automobiles/industriels",
          "Ingénieur d'affaires OEM dédié à Pune/Chennai",
          "Modèle de comparaison des droits de douane et de l'entreposage",
          "Audits techniques continus et gestion des réponses aux RFQ"
        ],
        de: [
          "Kapazitäts-Audit-Mapping für Automobil-/Industrie-OEMs",
          "Engagierter OEM-BD-Ingenieur in Pune/Chennai",
          "Vergleichsmodell für indische Zölle & Lagerhaltung",
          "Fortlaufende technische Audits & RFQ-Angebotsmanagement"
        ],
        ko: [
          "인도 주요 산업지구의 완성차 및 대형 부품 OEM 타깃 바이어 역량 분석 맵 작성",
          "푸네 또는 첸나이 공단 거점의 전담 OEM 부품 사업 개발 엔지니어 배정",
          "인도 항구 관세, 내륙 운송비 및 보세 창고 비용 비교 시뮬레이션 모델 제공",
          "OEM 규격 실사 지원, 연간 견적서 (RFQ) 대응 및 현장 품질 실무 감사 제어"
        ],
        ja: [
          "自動車・産業機械の大手OEMの購買・技術要件および競合企業のマッピングレポート提供",
          "主要工業地帯（プネまたはチェンナイ）に常駐する専任BD工業エンジニアの配属",
          "インド関税・港湾物流費・内陸保税倉庫コストの徹底比較分析レポートの提供",
          "定常的なOEM技術監査対応、年次相見積もり（RFQ）分析、品質クリアランス獲得調整"
        ],
        ru: [
          "Картирование аудита возможностей OEM-производителей автомобилей и оборудования",
          "Выделенный инженер по развитию OEM-бизнеса в Пуне/Ченнаи",
          "Модель сравнения таможенных пошлин Индии и затрат на складирование",
          "Непрерывный технический аудит и управление ответами на запросы предложений (RFQ)"
        ],
        zh: [
          "针对汽车或工业巨头 OEM 采购要件、技术壁垒及竞品布局的行业审计地图",
          "指派常驻在浦那或金奈工业基地的、具有机械/工业背景的专属业务拓展工程师",
          "针对中印航线、印度港口关税、国内多式联运及保税仓配物流的精细化核算模型",
          "常态化维护 OEM 工厂品质技术审查，代办年度招标报价 (RFQ) 谈判与商务攻坚"
        ],
        ar: [
          "تحليل ودراسة متطلبات مصنعي المعدات الأصلية OEM في القطاع الصناعي",
          "مهندس تطوير أعمال مخصص لمصنعي المعدات الأصلية في بونه أو تشيناي",
          "نموذج مقارنة تكاليف الجمارك، النقل الداخلي، والتخزين في الهند",
          "إدارة الردود على طلبات تسعير المواصفات والتدقيق الفني المستمر"
        ]
      }
    },
    outcomes: {
      early: {
        en: [
          "Initial RFQ requests from automotive OEMs",
          "Verified product feasibility check"
        ],
        es: [
          "Solicitudes iniciales de RFQ de OEMs de automoción",
          "Verificación de viabilidad del producto verificada"
        ],
        fr: [
          "Demandes de RFQ initiales des constructeurs automobiles",
          "Vérification de la faisabilité du produit validée"
        ],
        de: [
          "Erste RFQ-Anfragen von Automobil-OEMs",
          "Verifizierte Produkt-Machbarkeitsprüfung"
        ],
        ko: [
          "인도 유력 완성차/제조 OEM들로부터의 기술 심사 요청 및 RFQ 질의 확보",
          "제품 제조 규격의 인도 현지 기후 및 사양 만족 여부 기술 타당성 보고서 검증 완료"
        ],
        ja: [
          "大手自動車・産業OEMからの初期技術審査（Feasibility Check）要請の獲得",
          "現地要件（熱、防塵、電源電圧等）に対する製品仕様の適合性検証の完了"
        ],
        ru: [
          "Первые запросы RFQ от автомобильных OEM-производителей",
          "Проверенное техническое подтверждение осуществимости продукта"
        ],
        zh: [
          "协助获得来自汽车或工业巨头 OEM 采购部门的首份技术可行性审核 (RFQ)",
          "完成针对印度本地特殊工业环境的产品规格与参数合规性技术对焦报告"
        ],
        ar: [
          "تلقي طلبات تسعير ومواصفات أولية RFQs من مصنعي السيارات والمعدات",
          "تأكيد ملاءمة ومطابقة المنتج للمواصفات والبيئة الصناعية المحلية"
        ]
      },
      other: {
        en: [
          "Long-term corporate supply contracts",
          "Integrated local warehousing operations",
          "Active regional distributor network"
        ],
        es: [
          "Contratos de suministro corporativo a largo plazo",
          "Operaciones integradas de almacenamiento local",
          "Red activa de distribuidores regionales"
        ],
        fr: [
          "Contrats de fourniture d'entreprise à long terme",
          "Opérations d'entreposage local intégrées",
          "Réseau de distribution régional actif"
        ],
        de: [
          "Langfristige Lieferverträge mit Unternehmen",
          "Integrierte Lagerhaltung vor Ort",
          "Aktives regionales Vertriebsnetz"
        ],
        ko: [
          "대형 OEM 제조 기업들과 수년 단위의 연간 장기 부품 공급 마스터 계약 조율 완료",
          "인도 주요 경제권역 내 수입 화물 보세 및 풀필먼트 물류 허브 연계 완성",
          "서브 마켓 공급을 위한 인도 15개 핵심 산업 유통사 네트워크 총판 매칭 성취"
        ],
        ja: [
          "大手製造OEMとの複数年にわたる年間大口供給・マスター契約（MSA）の締結完了",
          "インド国内でのJIT（Just-In-Time）対応倉庫の開拓および現地物流網の統合",
          "補修部品市場（Aftermarket）向けの強力な地方販売ディストリビューター網の確立"
        ],
        ru: [
          "Долгосрочные корпоративные контракты на поставку",
          "Интегрированные локальные складские операции",
          "Активная региональная дистрибьюторская сеть"
        ],
        zh: [
          "协助签署与工业/汽车巨头的多年期主供货协议 (MSA)，实现长期稳定订单",
          "建立位于工业基地的 JIT (准时制) 现货二级保税仓配和本地发货体系",
          "针对售后替换市场 (Aftermarket)，组建并签约 15 个大区核心工业分销商网"
        ],
        ar: [
          "توقيع عقود توريد طويلة الأجل مع مصنعي المعدات والشركات الكبرى",
          "تنسيق عمليات التخزين واللوجستيات في مستودعات محلية في الهند",
          "تأسيس شبكة موزعين نشطة ومربحة للمبيعات الإقليمية بعد البيع"
        ]
      }
    }
  },
  tech: {
    recommended: {
      early: {
        en: "Market Access Program", es: "Programa de Acceso al Mercado", fr: "Programme d'Accès au Marché", de: "Marktzugangsprogramm",
        ko: "시장 진입 프로그램", ja: "市場アクセス・プログラム", ru: "Программа доступа к рынку", zh: "市场接入计划", ar: "برنامج دخول السوق"
      },
      other: {
        en: "Growth Partner Program", es: "Programa de Socio de Crecimiento", fr: "Programme de Partenariat de Croissance", de: "Wachstumspartner-Programm",
        ko: "성장 파트너 프로그램", ja: "専任グローカル・パートナーシップ", ru: "Программа «Партнер по росту»", zh: "专属增长伙伴计划", ar: "برنامج شريك النمو المخصص"
      }
    },
    timeline: {
      early: {
        en: "3 Months", es: "3 meses", fr: "3 mois", de: "3 Monate",
        ko: "3개월", ja: "3ヶ月", ru: "3 месяца", zh: "3 个月", ar: "3 أشهر"
      },
      other: {
        en: "12-Month Engagement", es: "Compromiso de 12 meses", fr: "Engagement de 12 mois", de: "12-monatiges Engagement",
        ko: "12개월 기본 계약 (연장 가능)", ja: "12ヶ月定常契約", ru: "12-месячное сотрудничество", zh: "12 个月持续合作", ar: "عقد مستمر لـ 12 شهرًا"
      }
    },
    deliverables: {
      early: {
        en: [
          "B2B Enterprise SaaS target account profiling",
          "5 to 7 CIO/CTO level discovery sessions",
          "Indian cloud localization and taxation pre-audit",
          "In-person pitch accompaniment"
        ],
        es: [
          "Perfilado de cuentas objetivo de SaaS empresarial B2B",
          "5 a 7 sesiones de descubrimiento de nivel CIO/CTO",
          "Preauditoría fiscal y de localización de la nube en la India",
          "Acompañamiento de presentación en persona"
        ],
        fr: [
          "Profilage des comptes cibles SaaS d'entreprise B2B",
          "5 à 7 sessions de cadrage de niveau CIO/CTO",
          "Pré-audit fiscal et de localisation du cloud en Inde",
          "Accompagnement de présentation en personne"
        ],
        de: [
          "Zielkunden-Profiling für B2B-Enterprise-SaaS",
          "5 bis 7 Sondierungsgespräche auf CIO/CTO-Ebene",
          "Vorprüfung für indische Cloud-Lokalisierung und Steuern",
          "Begleitung bei Präsentationen vor Ort"
        ],
        ko: [
          "인도 대형 금융/테크 기업 및 이커머스 B2B SaaS 타깃 고객사 매핑 프로파일 제공",
          "5~7회의 대기업 최고 정보 책임자 (CIO/CTO) 및 테크 부서 실무 데모 미션 기획",
          "인도 개인 정보 법령 (DPDP Act) 및 로컬 클라우드 서버 세금 컴플라이언스 선 감사",
          "인도 대기업 테크 피칭 시 BRIDGYX IT 마케팅 고문단 동행 및 통역 대행"
        ],
        ja: [
          "B2Bエンタープライズ顧客、CIO、および意思決定ラインの詳細アカウント・リスト提供",
          "5〜7回の大企業CIO/CTOや技術選定責任者との個別実証折衝の設定",
          "インド個人情報保護法（DPDP Act）対応、現地税務、サーバーローカライズ要件の監査",
          "実地でのデモンストレーション、技術営業、およびクロージング折衝サポート"
        ],
        ru: [
          "Профилирование целевых клиентов в сегменте B2B Enterprise SaaS",
          "5–7 ознакомительных сессий на уровне CIO/CTO",
          "Предварительный аудит локализации облака и налогообложения в Индии",
          "Сопровождение на личных презентациях продукта"
        ],
        zh: [
          "针对全印头部金融/技术巨头的 CIO 决策路径和大客户 SaaS 采购要件制图",
          "筹备 5 至 7 场与头部大厂 CIO/CTO 或技术部门选型总监的一对一演示会商",
          "针对印度全新个人信息保护法案 (DPDP Act) 与当地云储存合规性预审计评估",
          "在印本土面对面演示期间，由 BRIDGYX 的 IT 商务主管同席提供支持与合流谈判"
        ],
        ar: [
          "تحديد وتدقيق حسابات الشركات المستهدفة ببرمجيات B2B المؤسسية",
          "تنظيم من 5 إلى 7 جلسات نقاش وعروض فنية مع رؤساء تقنية المعلومات CIOs",
          "مراجعة الامتثال لقوانين خصوصية البيانات وسيرفرات الاستضافة المحلية",
          "مرافقة تقنية وشخصية من BRIDGYX خلال العروض والعقود الفنية"
        ]
      },
      other: {
        en: [
          "B2B Enterprise SaaS target account profiling",
          "Dedicated Tech BD representative in Bangalore",
          "Indian cloud localization and taxation pre-audit",
          "Managing active proofs-of-concept and pricing models"
        ],
        es: [
          "Perfilado de cuentas objetivo de SaaS empresarial B2B",
          "Representante dedicado de BD de tecnología en Bangalore",
          "Preauditoría fiscal y de localización de la nube en la India",
          "Gestión de pruebas de concepto activas y de modelos de precios"
        ],
        fr: [
          "Profilage des comptes cibles SaaS d'entreprise B2B",
          "Représentant commercial tech dédié à Bangalore",
          "Pré-audit fiscal et de localisation du cloud en Inde",
          "Gestion des démonstrations de faisabilité actives et des grilles de tarifs"
        ],
        de: [
          "Zielkunden-Profiling für B2B-Enterprise-SaaS",
          "Engagierter Tech-BD-Vertreter in Bangalore",
          "Vorprüfung für indische Cloud-Lokalisierung und Steuern",
          "Management aktiver Proof-of-Concepts und Preismodelle"
        ],
        ko: [
          "인도 대형 금융/테크 기업 및 이커머스 B2B SaaS 타깃 고객사 매핑 프로파일 제공",
          "방갈로르 IT 허브 거점의 전담 테크/B2B SaaS 사업 개발(BD) 실무 매니저 배정",
          "인도 개인 정보 법령 (DPDP Act) 및 로컬 클라우드 서버 세금 컴플라이언스 선 감사",
          "인도 현지 개념 실증 (POC) 관리, 현지 특화 요금제 수립 및 테크 솔루션 파트너 개척"
        ],
        ja: [
          "B2Bエンタープライズ顧客、CIO、および意思決定ラインの詳細アカウント・リスト提供",
          "ITハブ都市（バンガロール）に常駐する専任IT・SaaSセールスBDマネージャーの配属",
          "インド個人情報保護法（DPDP Act）対応、現地税務、サーバーローカライズ要件の監査",
          "現地POC（概念実証）運用支援、現地プライシングモデル交渉、SIパートナーの選定開拓"
        ],
        ru: [
          "Профилирование целевых клиентов в сегменте B2B Enterprise SaaS",
          "Выделенный представитель по развитию технологического бизнеса в Бангалоре",
          "Предварительный аудит локализации облака и налогообложения в Индии",
          "Управление активными пилотными проектами (PoC) и ценовыми моделями"
        ],
        zh: [
          "针对全印头部金融/技术巨头的 CIO 决策路径和大客户 SaaS 采购要件制图",
          "指派常驻在班加罗尔 IT 集聚区的、具有 IT 销售背景的专属业务拓展高管执行",
          "针对印度全新个人信息保护法案 (DPDP Act) 与当地云储存合规性预审计评估",
          "直接托管并推进多个客户的 POC (概念验证) 项目，并设计本地价格模型"
        ],
        ar: [
          "تحديد وتدقيق حسابات الشركات المستهدفة ببرمجيات B2B المؤسسية",
          "ممثل تطوير أعمال مخصص لقطاع تكنولوجيا المؤسسات في بنغالور",
          "مراجعة الامتثال لقوانين خصوصية البيانات وسيرفرات الاستضافة المحلية",
          "إدارة وتأمين اختبارات إثبات المفاهيم PoCs ونماذج التسعير الخاصة"
        ]
      }
    },
    outcomes: {
      early: {
        en: [
          "Initial pilot sign-ups",
          "Verified enterprise localized requirements"
        ],
        es: [
          "Registros iniciales de pilotos",
          "Requisitos localizados empresariales verificados"
        ],
        fr: [
          "Inscriptions aux pilotes initiaux",
          "Exigences localisées de l'entreprise vérifiées"
        ],
        de: [
          "Erste Pilot-Anmeldungen",
          "Verifizierte lokale Anforderungen für Unternehmen"
        ],
        ko: [
          "인도 유력 유니콘 기업 및 금융사들로부터의 초도 개념 실증 (POC) 합의 계약 취득",
          "인도 기업 환경에 부합하는 클라우드 로컬라이제이션 및 보안 컴플라이언스 로드맵 완성"
        ],
        ja: [
          "大手企業・デベロッパーからの初期トライアル・検証POC（概念実証）の合意獲得",
          "現地個人情報保護要件・セキュア要件に適合するプロダクト改修ロードマップの完成"
        ],
        ru: [
          "Первые регистрации на пилотные проекты",
          "Проверенное соответствие требованиям локализации для предприятий"
        ],
        zh: [
          "获取来自印度头部独角兽企业或金融巨头的首批 POC (概念验证) 试用协议",
          "完成针对印度本地特殊数据网络安全合规要求的产品改修指南"
        ],
        ar: [
          "تأمين اشتراكات تجريبية أولية وتوقيع مذكرات تفاهم لبدء الـ POCs",
          "تأكيد تطابق البرمجيات مع مواصفات وقوانين المؤسسات المحلية"
        ]
      },
      other: {
        en: [
          "Recurring B2B enterprise subscription accounts",
          "Active pilot-to-contract conversions",
          "Established corporate partner networks"
        ],
        es: [
          "Cuentas de suscripción empresarial B2B recurrentes",
          "Conversiones activas de piloto a contrato",
          "Redes de socios corporativos establecidas"
        ],
        fr: [
          "Comptes d'abonnement d'entreprise B2B récurrents",
          "Conversions de pilotes en contrats actifs",
          "Réseaux de partenaires corporatifs établis"
        ],
        de: [
          "Wiederkehrende B2B-Enterprise-Abonnements",
          "Aktive Umwandlung von Piloten in Verträge",
          "Etablierte Partnernetzwerke mit Unternehmen"
        ],
        ko: [
          "반복적인 연간 구독 매출 (ARR) 규모를 가진 대기업 SaaS 정식 라이선스 계약 전환 성공",
          "대기업 파일럿 테스트에서 대규모 라이선스 전면 구매 전환 성취",
          "방갈로르 및 구르가온 거점의 1군 현지 시스템 통합 (SI) 비즈니스 파트너 망 체결 완료"
        ],
        ja: [
          "複数企業での ARR（年間リピート売上）を獲得、正規有償アカウントへの転換完了",
          "ITサービス部門や購買部門におけるパイプライン検証と有償契約率の安定化",
          "バンガロール等に基盤を持つ最大手システムインテグレーター（SI）との販売連携契約完了"
        ],
        ru: [
          "Регулярные корпоративные подписки на B2B-платформы",
          "Успешное конвертирование пилотов в коммерческие контракты",
          "Создание сетей корпоративных партнеров (SI) на месте"
        ],
        zh: [
          "将多个 POC 顺利转化为带 ARR (年度经常性收入) 的大厂 SaaS 正式采购合同",
          "完成大客户从试用版向全模块付费版的技术服务交付与合同过渡",
          "签约班加罗尔/古尔冈的 1 级本地系统集成商 (SI)，开启间接分销网络"
        ],
        ar: [
          "تأمين اشتراكات سنوية ARR متكررة للبرمجيات والمؤسسات الكبرى",
          "تحويل التجارب المجانية والمدفوعة إلى عقود سنوية ناجحة",
          "تأسيس تحالفات مع كبار شركات دمج الأنظمة SI وموزعي التكنولوجيا"
        ]
      }
    }
  }
};

export function getEstimatesData(
  lang: string,
  ind: string,
  stage: string
): EstimatesData {
  const normLang = extraTranslations[lang] ? lang : "en";
  const normInd = estimatesDb[ind] ? ind : "healthcare";

  const recNode = estimatesDb[normInd].recommended;
  const recommendedVal = stage === "early" ? recNode.early : recNode.other;
  const recommended = (recommendedVal[normLang] || recommendedVal["en"]) as string;

  const timelineNode = estimatesDb[normInd].timeline;
  const timelineVal = stage === "early" ? timelineNode.early : timelineNode.other;
  const timeline = (timelineVal[normLang] || timelineVal["en"]) as string;

  const delsNode = estimatesDb[normInd].deliverables;
  const deliverablesVal = stage === "early" ? delsNode.early : delsNode.other;
  const deliverables = (deliverablesVal[normLang] || deliverablesVal["en"]) as string[];

  const outsNode = estimatesDb[normInd].outcomes;
  const outcomesVal = stage === "early" ? outsNode.early : outsNode.other;
  const outcomes = (outcomesVal[normLang] || outcomesVal["en"]) as string[];

  return { recommended, timeline, deliverables, outcomes };
}

