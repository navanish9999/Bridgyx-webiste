import type { LanguageCode } from "../../translations";

export type JourneyPhase = "foundation" | "development" | "growth" | "expansion";

export interface RepresentationProblem {
  id: string;
  title: string;
  desc: string;
}

export interface RepresentationStep {
  id: string;
  num: string;
  title: string;
  desc: string;
}

export interface JourneyPhaseDetail {
  months: string;
  title: string;
  objectives: string[];
  actions: string;
}

export interface RepresentationMattersData {
  traditionalProblems: RepresentationProblem[];
  representationPillars: RepresentationProblem[];
  stepsList: RepresentationStep[];
  journeyDetails: Record<JourneyPhase, JourneyPhaseDetail>;
}

export interface RepresentationMattersLabels {
  navHome: string;
  navRep: string;
  navProg: string;
  navIndustries: string;
  navMice: string;
  navFaq: string;
  repLabel: string;
  repTitle: string;
  repDesc: string;
  tradTitle: string;
  bridTitle: string;
  flowLabel: string;
  flowTitle: string;
  flowCompany: string;
  flowPrincipal: string;
  flowConductor: string;
  flowTeam: string;
  flowDesc: string;
  flowEcosystem: string;
  flowMarketSpace: string;
  flowBottomText: string;
  methodLabel: string;
  methodTitle: string;
  methodDesc: string;
  keyStageLabel: string;
  stepDeliverable1: string;
  stepDeliverable2: string;
  stepDeliverable3: string;
  stepFooterLeft: string;
  stepFooterRight: string;
  journeyLabel: string;
  journeyTitle: string;
  journeyDesc: string;
  journeyFooter: string;
  journeyObjHeader: string;
  footDesk: string;
  ctaTitle: string;
  ctaDesc: string;
  btnContactOurDesk: string;
  phaseLabels: Record<JourneyPhase, string>;
}

const labelsByLanguage: Record<LanguageCode, RepresentationMattersLabels> = {
  "en": {
    "navHome": "Home Hub",
    "navRep": "Market Representation",
    "navProg": "Growth Programs",
    "navIndustries": "Industries",
    "navMice": "MICE Ecosystem",
    "navFaq": "FAQ",
    "repLabel": "THE INDIA CHALLENGE",
    "repTitle": "Why Standard Market Entry Fails in India",
    "repDesc": "India offers deep commercial potential alongside complex distribution and buyer structures. Generic consulting reports fall flat without on-ground execution. International companies entering India win through market validation and dedicated local representation.",
    "tradTitle": "Traditional Entry Model",
    "bridTitle": "BRIDGYX Representation Model",
    "flowLabel": "OPERATIONAL FLOW DIAGRAM",
    "flowTitle": "The Representation Conduit",
    "flowCompany": "Your Company",
    "flowPrincipal": "International Principal",
    "flowConductor": "CONDUCTOR",
    "flowTeam": "BRIDGYX INDIA TEAM",
    "flowDesc": "Direct representation, local networks, full ownership",
    "flowEcosystem": "Target Ecosystem",
    "flowMarketSpace": "Indian Market Space",
    "flowBottomText": "BRIDGYX acts as a transparent, high-execution bridge. We ensure your strategy translates perfectly on the ground without multiple layers of brokers or agencies.",
    "methodLabel": "OPERATIONAL METHOD",
    "methodTitle": "Our 5-Step Execution Methodology",
    "methodDesc": "We apply a rigid, proven method to convert your potential market into actual recurring corporate sales. Click each step to inspect our approach.",
    "keyStageLabel": "Key Stage Deliverables",
    "stepDeliverable1": "Complete accountability logs provided to the principal",
    "stepDeliverable2": "Region-by-region market intelligence and competitive data",
    "stepDeliverable3": "Weekly operational coordination and priority definition",
    "stepFooterLeft": "Execution over advice",
    "stepFooterRight": "Professional B2B standard",
    "journeyLabel": "TIMELINE ENGAGEMENT",
    "journeyTitle": "Your 12-Month India Growth Journey",
    "journeyDesc": "India is a relationship-driven market where long-term commercial credibility takes time to materialize. We execute across a continuous 12-month trajectory to build stable commercial structures.",
    "journeyFooter": "CYCLE HORIZON: 12-MONTH REPRESENTATION",
    "journeyObjHeader": "Core Phase Objectives",
    "footDesk": "Direct Contact Desk",
    "ctaTitle": "Ready to Build Your Commercial Presence in India?",
    "ctaDesc": "Deploy BRIDGYX on-the-ground representation. We execute your growth strategy, secure key distributors, and establish your permanent market footprint.",
    "btnContactOurDesk": "Contact Our Desk",
    "phaseLabels": {
      "foundation": "foundation",
      "development": "development",
      "growth": "growth",
      "expansion": "expansion"
    }
  },
  "es": {
    "navHome": "CENTRO DE\nINICIO",
    "navRep": "REPRESENTACIÓN\nDE MERCADO",
    "navProg": "PROGRAMAS DE\nCRECIMIENTO",
    "navIndustries": "INDUSTRIAS",
    "navMice": "ECOSISTEMA\nMICE",
    "navFaq": "PREGUNTAS\nFRECUENTES",
    "repLabel": "EL DESAFÍO EN INDIA",
    "repTitle": "Por Qué el Ingreso de Mercado Estándar Falla en India",
    "repDesc": "India es un mercado lucrativo pero complejo. La asesoría estándar se queda corta sin ejecución local. Para ganar, las empresas necesitan representación física y dedicada.",
    "tradTitle": "Modelo de Entrada Tradicional",
    "bridTitle": "Modelo de Representación BRIDGYX",
    "flowLabel": "DIAGRAMA DE FLUJO OPERATIVO",
    "flowTitle": "El Conducto de Representación",
    "flowCompany": "Su Empresa",
    "flowPrincipal": "Socio Internacional",
    "flowConductor": "CONDUCTOR",
    "flowTeam": "EQUIPO DE BRIDGYX INDIA",
    "flowDesc": "Representación directa, redes locales, propiedad total",
    "flowEcosystem": "Ecosistema Objetivo",
    "flowMarketSpace": "Mercado de la India",
    "flowBottomText": "BRIDGYX actúa como un puente transparente y de alta ejecución. Aseguramos que su estrategia se traduzca perfectamente sobre el terreno sin múltiples intermediarios.",
    "methodLabel": "MÉTODO OPERATIVO",
    "methodTitle": "Nuestra Metodología de Ejecución en 5 Pasos",
    "methodDesc": "Aplicamos un método rígido y probado para convertir su mercado potencial en ventas corporativas recurrentes. Haga clic en cada paso para revisar.",
    "keyStageLabel": "Entregables Clave de la Etapa",
    "stepDeliverable1": "Registros completos de responsabilidad entregados al socio principal",
    "stepDeliverable2": "Inteligencia de mercado regional y análisis de datos de competencia",
    "stepDeliverable3": "Coordinación operativa semanal y definición de prioridades",
    "stepFooterLeft": "Ejecución sobre asesoría",
    "stepFooterRight": "Estándar profesional B2B",
    "journeyLabel": "COMPROMISO DE TIEMPO",
    "journeyTitle": "Su Viaje de Crecimiento de 12 Meses en India",
    "journeyDesc": "La India es un mercado de relaciones de largo plazo. Ejecutamos una trayectoria continua de 12 meses para construir estructuras comerciales estables.",
    "journeyFooter": "HORIZONTE DE CICLO: REPRESENTACIÓN DE 12 MESES",
    "journeyObjHeader": "Objetivos Principales de la Fase",
    "footDesk": "Mesa de Contacto Directo",
    "ctaTitle": "¿Listo para establecer su presencia comercial en la India?",
    "ctaDesc": "Despliegue la representación sobre el terreno de BRIDGYX. Ejecutamos su estrategia de crecimiento, aseguramos distribuidores clave y establecemos su presencia permanente en el mercado.",
    "btnContactOurDesk": "Contactar a Nuestra Mesa",
    "phaseLabels": {
      "foundation": "Fundación",
      "development": "Desarrollo",
      "growth": "Crecimiento",
      "expansion": "Expansión"
    }
  },
  "fr": {
    "navHome": "Accueil Hub",
    "navRep": "Représentation Marché",
    "navProg": "Programmes de Croissance",
    "navIndustries": "Industries",
    "navMice": "Écosystème MICE",
    "navFaq": "FAQ",
    "repLabel": "LE DÉFI DE L'INDE",
    "repTitle": "Pourquoi l'Entrée Standard sur le Marché Échoue en Inde",
    "repDesc": "L'Inde est un marché lucratif mais complexe. Les conseils standard échouent sans exécution locale. Pour réussir, les entreprises ont besoin d'une représentation physique et dédiée.",
    "tradTitle": "Modèle d'Entrée Traditionnel",
    "bridTitle": "Modèle de Représentation BRIDGYX",
    "flowLabel": "DIAGRAMME DE FLUX OPÉRATIONNEL",
    "flowTitle": "Le Canal de Représentation",
    "flowCompany": "Votre Entreprise",
    "flowPrincipal": "Partenaire International",
    "flowConductor": "CONDUCTEUR",
    "flowTeam": "ÉQUIPE BRIDGYX INDE",
    "flowDesc": "Représentation directe, réseaux locaux, appropriation totale",
    "flowEcosystem": "Écosystème Cible",
    "flowMarketSpace": "Marché Indien",
    "flowBottomText": "BRIDGYX agit comme un pont transparent et performant. Nous veillons à ce que votre stratégie se traduise parfaitement sur le terrain sans intermédiaires multiples.",
    "methodLabel": "MÉTHODE OPÉRATIONNELLE",
    "methodTitle": "Notre Méthodologie d'Exécution en 5 Étapes",
    "methodDesc": "Nous appliquons une méthode rigoureuse et éprouvée pour convertir votre potentiel en ventes d'entreprise récurrentes. Cliquez sur chaque étape pour l'examiner.",
    "keyStageLabel": "Livrables Clés de l'Étape",
    "stepDeliverable1": "Rapports complets de responsabilité transmis au partenaire principal",
    "stepDeliverable2": "Veille commerciale régionale et données sur la concurrence locale",
    "stepDeliverable3": "Coordination opérationnelle hebdomadaire et priorisation des actions",
    "stepFooterLeft": "L'exécution plutôt que le conseil",
    "stepFooterRight": "Norme professionnelle B2B",
    "journeyLabel": "ENGAGEMENT TEMPOREL",
    "journeyTitle": "Votre Parcours de Croissance de 12 Mois en Inde",
    "journeyDesc": "L'Inde est un marché fondé sur les relations. Nous opérons sur une trajectoire continue de 12 mois pour bâtir des structures commerciales solides.",
    "journeyFooter": "HORIZON DU CYCLE : REPRÉSENTATION DE 12 MOIS",
    "journeyObjHeader": "Objectifs Principaux de la Phase",
    "footDesk": "Bureau de Contact Direct",
    "ctaTitle": "Prêt à établir votre présence commerciale en Inde ?",
    "ctaDesc": "Déployez la représentation sur le terrain de BRIDGYX. Nous exécutons votre stratégie de croissance, sécurisons les distributeurs clés et établissons votre présence permanente sur le marché.",
    "btnContactOurDesk": "Contacter Notre Bureau",
    "phaseLabels": {
      "foundation": "Fondation",
      "development": "Développement",
      "growth": "Croissance",
      "expansion": "Expansion"
    }
  },
  "de": {
    "navHome": "Startseite Hub",
    "navRep": "Marktvertretung",
    "navProg": "Wachstumsprogramme",
    "navIndustries": "Branchen",
    "navMice": "MICE-Ökosystem",
    "navFaq": "FAQ",
    "repLabel": "DIE HERAUSFORDERUNG INDIEN",
    "repTitle": "Warum Standard-Markteintritt in Indien scheitert",
    "repDesc": "Indien ist ein lukrativer, aber komplexer Markt. Standard-Beratung scheitert an fehlender lokaler Ausführung. Um zu gewinnen, benötigen Unternehmen eine physische, dedizierte Vertretung.",
    "tradTitle": "Traditionelles Eintrittsmodell",
    "bridTitle": "BRIDGYX-Vertretungsmodell",
    "flowLabel": "BETRIEBLICHER ABLAUF",
    "flowTitle": "Der Vertretungskanal",
    "flowCompany": "Ihr Unternehmen",
    "flowPrincipal": "Internationaler Auftraggeber",
    "flowConductor": "LEITER",
    "flowTeam": "BRIDGYX INDIEN TEAM",
    "flowDesc": "Direkte Vertretung, lokale Netzwerke, vollständige Eigenverantwortung",
    "flowEcosystem": "Zielökosystem",
    "flowMarketSpace": "Indischer Markt",
    "flowBottomText": "BRIDGYX agiert als transparente, umsetzungsstarke Brücke. Wir stellen sicher, dass Ihre Strategie vor Ort ohne Zwischenhändler perfekt umgesetzt wird.",
    "methodLabel": "BETRIEBSMETHODE",
    "methodTitle": "Unsere 5-stufige Ausführungsmethodik",
    "methodDesc": "Wir wenden eine bewährte Methode an, um Ihr Marktpotenzial in wiederkehrende Umsätze zu verwandeln. Klicken Sie auf die Schritte für Details.",
    "keyStageLabel": "Wichtige Meilenstein-Ergebnisse",
    "stepDeliverable1": "Vollständige Verantwortungsberichte für den Auftraggeber",
    "stepDeliverable2": "Regionale Marktanalysen und Wettbewerbsdaten",
    "stepDeliverable3": "Wöchentliche operative Abstimmung und Prioritätendefinition",
    "stepFooterLeft": "Ausführung statt Beratung",
    "stepFooterRight": "Professioneller B2B-Standard",
    "journeyLabel": "ZEITLICHER RAHMEN",
    "journeyTitle": "Ihre 12-monatige Indien-Wachstumsreise",
    "journeyDesc": "Indien ist ein beziehungsorientierter Markt. Wir arbeiten über 12 Monate kontinuierlich, um stabile kommerzielle Strukturen aufzubauen.",
    "journeyFooter": "ZYKLUS: 12-MONATIGE VERTRETUNG",
    "journeyObjHeader": "Hauptziele der Phase",
    "footDesk": "Direktkontakt",
    "ctaTitle": "Bereit, Ihre kommerzielle Präsenz in Indien aufzubauen?",
    "ctaDesc": "Nutzen Sie die Vor-Ort-Vertretung von BRIDGYX. Wir führen Ihre Wachstumsstrategie aus, sichern wichtige Vertriebspartner und etablieren Ihre dauerhafte Marktpräsenz.",
    "btnContactOurDesk": "Kontaktieren Sie unseren Desk",
    "phaseLabels": {
      "foundation": "Fundament",
      "development": "Entwicklung",
      "growth": "Wachstum",
      "expansion": "Expansion"
    }
  },
  "ko": {
    "navHome": "홈 허브",
    "navRep": "시장 대리",
    "navProg": "성장 프로그램",
    "navIndustries": "산업 분야",
    "navMice": "MICE 에코시스템",
    "navFaq": "자주 묻는 질문",
    "repLabel": "인도 시장의 벽",
    "repTitle": "일반적인 시장 진입 방식이 인도에서 실패하는 이유",
    "repDesc": "인도는 매우 매력적이지만 엄청나게 복잡한 시장입니다. 현지 실행력이 결여된 컨설턴트 보고서만으로는 돌파할 수 없습니다. 상업적 승리를 위해서는 현지 전담 실행 조직이 필수적입니다.",
    "tradTitle": "기존 일반 진입 모델",
    "bridTitle": "BRIDGYX 현지 대리 모델",
    "flowLabel": "운영 프로세스 다이어그램",
    "flowTitle": "성공적인 인도 진입을 위한 도관",
    "flowCompany": "귀사",
    "flowPrincipal": "글로벌 공급사 (본사)",
    "flowConductor": "비즈니스 도관",
    "flowTeam": "BRIDGYX 인도 전담 팀",
    "flowDesc": "다이렉트 비즈니스 대리, 밀착 영업망 가동, 전적인 성과 책임",
    "flowEcosystem": "타깃 영업망",
    "flowMarketSpace": "인도 비즈니스 현장",
    "flowBottomText": "BRIDGYX는 투명하고 실행력 높은 교량 역할을 합니다. 여러 겹의 브로커나 중개 대행사 없이 귀사의 글로벌 전략을 현지에서 완벽하게 이행합니다.",
    "methodLabel": "실행 방법론",
    "methodTitle": "BRIDGYX의 5단계 비즈니스 실행 프로세스",
    "methodDesc": "체계적으로 검증된 당사만의 방법론을 통해 귀사의 제품 잠재력을 반복 매출로 전환합니다. 각 단계를 클릭하여 자세한 과업을 확인하십시오.",
    "keyStageLabel": "단계별 주요 산출물",
    "stepDeliverable1": "수행 과정에 대한 실시간 진척 보고 및 투명한 모니터링 로그 제공",
    "stepDeliverable2": "권역별 유통 현황, 경쟁 제품의 실제 시장 단가 및 할인율 정보 제공",
    "stepDeliverable3": "주간 긴밀 회의를 통한 세일즈 우선순위 재정비 및 핵심 안건 조율",
    "stepFooterLeft": "조언을 넘어선 실제 비즈니스 실행",
    "stepFooterRight": "글로벌 B2B 규격 준수",
    "journeyLabel": "12개월 로드맵",
    "journeyTitle": "향후 12개월간의 인도 비즈니스 구축 여정",
    "journeyDesc": "인도는 깊은 신뢰 관계가 형성되어야 장기 계약이 성사되는 시장입니다. 당사는 12개월간의 단계별 로드맵을 가동하여 가장 안정적인 인도 시장 정착 구조를 만듭니다.",
    "journeyFooter": "비즈니스 주기: 12개월 전담 대리 체제",
    "journeyObjHeader": "단계별 핵심 과업 목표",
    "footDesk": "상담 및 다이렉트 데스크",
    "ctaTitle": "인도 내 상업적 입지를 구축할 준비가 되셨습니까?",
    "ctaDesc": "BRIDGYX의 현지 밀착형 대행을 가동하십시오. 당사는 귀사의 성장 전략을 실행하고, 핵심 유통망을 확보하며, 영구적인 시장 입지를 수립합니다.",
    "btnContactOurDesk": "당사 데스크에 문의",
    "phaseLabels": {
      "foundation": "기반 구축",
      "development": "시장 개발",
      "growth": "상업적 성장",
      "expansion": "지역적 확장"
    }
  },
  "ja": {
    "navHome": "ホームハブ",
    "navRep": "市場代表・進出支援",
    "navProg": "グロースプログラム",
    "navIndustries": "対象産業",
    "navMice": "MICEエコシステム",
    "navFaq": "よくある質問",
    "repLabel": "インド進出の壁",
    "repTitle": "標準的な市場参入がインドでことごとく失敗する理由",
    "repDesc": "インドは極めて巨大ですが、同時に極めて難解なマーケットです。現場の「泥臭い営業実務」が欠けたコンサルティングは役に立ちません。市場を掴み取るには、物理的で献身的な現地代理組織が必要です。",
    "tradTitle": "一般的な市場参入モデル",
    "bridTitle": "BRIDGYX 実地代理モデル",
    "flowLabel": "運用フローダイアグラム",
    "flowTitle": "インド進出を支える強固な導管",
    "flowCompany": "貴社",
    "flowPrincipal": "海外製造メーカー（本社）",
    "flowConductor": "ビジネス導管",
    "flowTeam": "BRIDGYX インド専任チーム",
    "flowDesc": "ダイレクトな事業代表代行、現地アプローチ、全成果への責任",
    "flowEcosystem": "ターゲット営業網",
    "flowMarketSpace": "インドビジネス実地",
    "flowBottomText": "BRIDGYXは透明性が高く実行力の高い橋梁として機能します。複数層の中介業者を挟まず、貴社のグローバル戦略を現場の最前線で完璧にイグゼキューションします。",
    "methodLabel": "実行プロセス",
    "methodTitle": "BRIDGYX 5段階の事業実行メソッド",
    "methodDesc": "体系化された独自のメソッドを通じて、貴社の持つプロダクトの潜在力を確実な「継続売上」へと導きます。各ステップをクリックして詳細を確認してください。",
    "keyStageLabel": "各フェーズの重要成果物",
    "stepDeliverable1": "活動プロセスに関する詳細ログと、意思決定を助ける透明な定期報告書の提供",
    "stepDeliverable2": "各地方の有力代理店状況、競合の競合価格・リベートモデル等の独自データ提供",
    "stepDeliverable3": "週次定例会議による営業アプローチの再定義とターゲット優先順位の調整",
    "stepFooterLeft": "助言より、実務実行",
    "stepFooterRight": "グローバルB2B品質水準",
    "journeyLabel": "12ヶ月ロードマップ",
    "journeyTitle": "インドにおける12ヶ月間のビジネス構築ロードマップ",
    "journeyDesc": "インドは関係性重視の市場であり、長期的な信頼の構築が前提となります。当社は12ヶ月にわたる綿密な実務軌道を稼働させ、もっとも堅牢な現地販売体制を築き上げます。",
    "journeyFooter": "ビジネス期間: 12ヶ月間のフルコミット代表代行",
    "journeyObjHeader": "フェーズ別の主要目標",
    "footDesk": "代表・ビジネス相談窓口",
    "ctaTitle": "インドにおける商業的プレゼンスを構築する準備はできていますか？",
    "ctaDesc": "BRIDGYXの現地密着型マーケット代表を配備してください。私たちは貴社の成長戦略を実行し、主要なディストリビューターを確保し、永続的な市場基盤を確立します。",
    "btnContactOurDesk": "担当デスクに問い合わせる",
    "phaseLabels": {
      "foundation": "基盤構築",
      "development": "市場開拓",
      "growth": "商業展開",
      "expansion": "規模拡大"
    }
  },
  "ru": {
    "navHome": "Главный хаб",
    "navRep": "Представительство",
    "navProg": "Программы роста",
    "navIndustries": "Отрасли",
    "navMice": "Экосистема MICE",
    "navFaq": "FAQ",
    "repLabel": "ИНДИЙСКИЙ ВЫЗОВ",
    "repTitle": "Почему стандартный выход на рынок в Индии терпит неудачу",
    "repDesc": "Индия — прибыльный, но сложный рынок. Обычные консультации бесполезны без локального исполнения. Чтобы победить, компаниям необходимо физическое присутствие и преданное дело представительство.",
    "tradTitle": "Традиционная модель входа",
    "bridTitle": "Модель представительства BRIDGYX",
    "flowLabel": "ОПЕРАЦИОННАЯ СХЕМА",
    "flowTitle": "Канал Представительства",
    "flowCompany": "Ваша Компания",
    "flowPrincipal": "Международный принципал",
    "flowConductor": "ПРОВОДНИК",
    "flowTeam": "КОМАНДА BRIDGYX В ИНДИИ",
    "flowDesc": "Прямое представительство, локальные сети, полная ответственность за результат",
    "flowEcosystem": "Целевая экосистема",
    "flowMarketSpace": "Индийский рынок",
    "flowBottomText": "BRIDGYX действует как прозрачный мост высокой эффективности. Мы гарантируем, что ваша стратегия будет идеально реализована на месте без посредников.",
    "methodLabel": "МЕТОД ИСПОЛНЕНИЯ",
    "methodTitle": "Наша 5-шаговая методология исполнения",
    "methodDesc": "Мы применяем строгий метод превращения вашего потенциала в регулярные корпоративные продажи. Кликните по шагу для подробностей.",
    "keyStageLabel": "Ключевые результаты этапа",
    "stepDeliverable1": "Полные журналы ответственности предоставляются принципалу",
    "stepDeliverable2": "Локальная аналитика регионального рынка и конкурентные данные",
    "stepDeliverable3": "Еженедельная координация операций и приоритизация задач",
    "stepFooterLeft": "Исполнение вместо советов",
    "stepFooterRight": "Профессиональный стандарт B2B",
    "journeyLabel": "СРОКИ СОТРУДНИЧЕСТВА",
    "journeyTitle": "Ваш 12-месячный путь роста в Индии",
    "journeyDesc": "Индия — рынок, основанный на отношениях. Мы работаем непрерывно в течение 12 месяцев, чтобы построить устойчивые коммерческие структуры.",
    "journeyFooter": "ЦИКЛ: ПРЕДСТАВИТЕЛЬСТВО СРОКОМ 12 МЕСЯЦЕВ",
    "journeyObjHeader": "Основные задачи этапа",
    "footDesk": "Контактная служба",
    "ctaTitle": "Готовы установить свое коммерческое присутствие в Индии?",
    "ctaDesc": "Задействуйте локальное представительство BRIDGYX. Мы реализуем вашу стратегию роста, закрепим ключевых дистрибьюторов и создадим постоянное присутствие на рынке.",
    "btnContactOurDesk": "Связаться с Нашим Отделом",
    "phaseLabels": {
      "foundation": "Подготовка",
      "development": "Развитие",
      "growth": "Рост",
      "expansion": "Экспансия"
    }
  },
  "zh": {
    "navHome": "核心枢纽",
    "navRep": "市场代理解析",
    "navProg": "业务增长计划",
    "navIndustries": "重点行业",
    "navMice": "MICE 会展生态",
    "navFaq": "常见问题",
    "repLabel": "印度市场的挑战",
    "repTitle": "为什么常规的市场准入方式在印度经常失败",
    "repDesc": "印度是一个利润丰厚但极其复杂的市场。常规的咨询建议往往因为缺乏本地执行力而流于表面。要想赢得印度市场，企业需要实体、专注的本地代表机构。",
    "tradTitle": "常规市场准入模式",
    "bridTitle": "BRIDGYX 实地代办模式",
    "flowLabel": "商业运作流程图",
    "flowTitle": "代表处的沟通管道",
    "flowCompany": "贵公司",
    "flowPrincipal": "海外供货商（总部）",
    "flowConductor": "业务管道",
    "flowTeam": "BRIDGYX 印度专属团队",
    "flowDesc": "直接商业代理、调动本地资源网络、对结果负全责",
    "flowEcosystem": "目标销售网",
    "flowMarketSpace": "印度商业实地",
    "flowBottomText": "BRIDGYX 扮演着一个高透明度、强执行力的实体桥梁。我们确保您的策略在第一线得到完美执行，不夹杂多层经纪商或中介代理。",
    "methodLabel": "运作方法论",
    "methodTitle": "BRIDGYX 的五步商业执行方法论",
    "methodDesc": "我们应用经过验证的成熟方法，将您的产品潜能转化为可持续的企业销售。点击各步骤查看详细工作重点。",
    "keyStageLabel": "各阶段核心交付成果",
    "stepDeliverable1": "向海外总部提供详尽的执行日志，确保业务进展全程透明",
    "stepDeliverable2": "提供特定区域的分销商格局、竞争对手实际出货单价及回扣模式等独家情报",
    "stepDeliverable3": "每周召开紧密的工作协调会议，重新定义并对焦最高优先级的关键任务",
    "stepFooterLeft": "执行重于建议",
    "stepFooterRight": "全球 B2B 质量标准",
    "journeyLabel": "12 个月路线图",
    "journeyTitle": "您的 12 个月印度商业增长路线图",
    "journeyDesc": "印度是一个注重长期关系的特殊市场。我们通过连续 12 个月的运作路径，为您建立最稳固的本地商业和销售通路结构。",
    "journeyFooter": "业务周期：12 个月全天候专属代表",
    "journeyObjHeader": "各阶段核心工作目标",
    "footDesk": "高管商务对接窗口",
    "ctaTitle": "准备好在印度建立您的商业版图了吗？",
    "ctaDesc": "部署 BRIDGYX 实地商业代表。我们执行您的增长战略，锁定核心分销渠道，并确立您在当地的永久性市场地位。",
    "btnContactOurDesk": "联系我们的服务台",
    "phaseLabels": {
      "foundation": "奠定根基",
      "development": "深度开拓",
      "growth": "销售转化",
      "expansion": "区域裂变"
    }
  },
  "ar": {
    "navHome": "مركز الرئيسي",
    "navRep": "تمثيل السوق",
    "navProg": "برامج النمو",
    "navIndustries": "القطاعات",
    "navMice": "منظومة MICE",
    "navFaq": "الأسئلة الشائعة",
    "repLabel": "التحدي الهندي",
    "repTitle": "لماذا تفشل نماذج دخول السوق القياسية في الهند",
    "repDesc": "الهند سوق مربح ولكنه معقد للغاية. النصائح القياسية تفشل بدون تنفيذ محلي. للفوز، تحتاج الشركات إلى تمثيل مادي ومخصص على الأرض.",
    "tradTitle": "نموذج الدخول التقليدي",
    "bridTitle": "نموذج تمثيل BRIDGYX",
    "flowLabel": "مخطط التدفق التشغيلي",
    "flowTitle": "قناة التمثيل التجاري",
    "flowCompany": "شركتك",
    "flowPrincipal": "الموكل الدولي",
    "flowConductor": "القناة التجارية",
    "flowTeam": "فريق BRIDGYX في الهند",
    "flowDesc": "تمثيل مباشر، شبكات محلية، مسؤولية كاملة عن النتائج",
    "flowEcosystem": "الشبكة المستهدفة",
    "flowMarketSpace": "السوق الهندي",
    "flowBottomText": "تعمل BRIDGYX كجسر شفاف وعالي الأداء. نضمن ترجمة استراتيجيتك تمامًا على الأرض دون تداخل وسطاء متعددين.",
    "methodLabel": "المنهجية التشغيلية",
    "methodTitle": "منهجية التنفيذ المكونة من 5 خطوات",
    "methodDesc": "نطبق منهجية صارمة ومثبتة لتحويل إمكانات سوقك إلى مبيعات مؤسسية متكررة. انقر فوق كل خطوة للمراجعة.",
    "keyStageLabel": "المخرجات الرئيسية للمرحلة",
    "stepDeliverable1": "تقديم سجلات المسؤولية الكاملة للموكل لضمان الشفافية",
    "stepDeliverable2": "توفير معلومات السوق الإقليمية وبيانات المنافسين والأسعار الحقيقية",
    "stepDeliverable3": "اجتماعات تنسيقية أسبوعية لإعادة ترتيب الأولويات والمهام الحرجة",
    "stepFooterLeft": "التنفيذ قبل النصيحة",
    "stepFooterRight": "معايير B2B العالمية",
    "journeyLabel": "جدول زمني",
    "journeyTitle": "رحلة نموك في الهند على مدار 12 شهرًا",
    "journeyDesc": "الهند سوق يعتمد على العلاقات. ننفذ استراتيجيتنا على مدار 12 شهرًا متواصلة لبناء هياكل تجارية مستقرة وقوية.",
    "journeyFooter": "الدورة الزمنية: تمثيل تجاري مخصص لمدة 12 شهرًا",
    "journeyObjHeader": "الأهداف الرئيسية للمرحلة",
    "footDesk": "مكتب الاتصال المباشر",
    "ctaTitle": "هل أنت مستعد لتأسيس حضورك التجاري في الهند؟",
    "ctaDesc": "انشر تمثيل BRIDGYX على الأرض. نحن ننفذ استراتيجية النمو الخاصة بك، ونؤمن الموزعين الرئيسيين، ونؤسس حضورك الدائم في السوق.",
    "btnContactOurDesk": "اتصل بمكتبنا",
    "phaseLabels": {
      "foundation": "التأسيس",
      "development": "التطوير",
      "growth": "النمو",
      "expansion": "التوسع"
    }
  }
};

const dataByLanguage: Record<LanguageCode, RepresentationMattersData> = {
    en: {
      traditionalProblems: [
        { id: 'prob-1', title: 'Multiple Fractured Vendors', desc: 'Working with separate agencies for regulatory compliance, marketing, customs, and distribution, causing extreme communication gaps and zero shared strategy.' },
        { id: 'prob-2', title: 'Complete Lack of Ownership', desc: 'Consultants and agencies deliver recommendations, but refuse to own actual commercial outcomes or revenue quotas.' },
        { id: 'prob-3', title: 'No Persistent Local Follow-up', desc: 'Without daily local executive follow-ups, Indian corporate and distributor buyers quickly deprioritize your brand in favor of easier alternatives.' },
        { id: 'prob-4', title: 'Zero On-the-Ground Execution', desc: 'You are left managing relationships remotely from thousands of miles away, leading to translation and operational delays.' }
      ],
      representationPillars: [
        { id: 'pil-1', title: 'One Trusted Local Partner', desc: 'BRIDGYX acts as your single on-ground point of accountability, managing all administrative, regulatory, and distributor workflows.' },
        { id: 'pil-2', title: 'One Cohesive India Strategy', desc: 'We align your global standards with local realities, designing a unified pricing, regulatory, and distribution roadmap.' },
        { id: 'pil-3', title: 'One Dedicated Execution Team', desc: 'Your dedicated BD representative drives outreach daily, meeting with buyers, presenting samples, and resolving issues.' },
        { id: 'pil-4', title: 'One Shared Commercial Objective', desc: 'Our success is tied to your growth. We own the commercial outcome and measure our deliverables by your active sales pipeline.' }
      ],
      stepsList: [
        { id: 'understand', num: '01', title: 'Understand', desc: 'Complete portfolio audit, pricing strategy development, and regulatory feasibility analysis.' },
        { id: 'position', num: '02', title: 'Position', desc: 'Localizing marketing assets, crafting value propositions, and curating pre-vetted buyer targets.' },
        { id: 'represent', num: '03', title: 'Represent', desc: 'Direct outreach, face-to-face pitches, distributor audits, and regulatory coordination.' },
        { id: 'develop', num: '04', title: 'Develop', desc: 'Negotiating distribution terms, finalizing contracts, securing compliance, and launching sales.' },
        { id: 'expand', num: '05', title: 'Expand', desc: 'Region-by-region market scaling, localized marketing campaigns, and recurring deal flow.' }
      ],
      journeyDetails: {
        foundation: {
          months: 'Month 1–3',
          title: 'Foundation Setup',
          objectives: ['Analyze product regulatory landscape', 'Validate localized pricing metrics', 'Identify primary region hubs (e.g. West/South India)', 'Draft the pre-qualified list of 15+ target distributors'],
          actions: 'During this first quarter, we lay down a rigid structural foundation. We analyze the Indian custom tax structures, competitive landscape, and regulatory barriers to ensure zero surprise cost overruns later.'
        },
        development: {
          months: 'Month 4–6',
          title: 'Market Development',
          objectives: ['Deploy localized pitching kits', 'Conduct initial senior executive pitches', 'Manage sample testing and clinical feedback', 'Audit candidate warehouse and logistics networks'],
          actions: 'Quarter two is characterized by high active outreach. We initiate direct pitches as your local team. We gather immediate on-ground buyer feedback, refine position arguments, and deliver physical samples for evaluation.'
        },
        growth: {
          months: 'Month 7–9',
          title: 'Commercial Growth Acceleration',
          objectives: ['Finalize primary distribution agreements', 'Secure initial commercial purchase orders', 'Address commercial and customs legal parameters', 'Establish sales support channels'],
          actions: 'This phase focuses strictly on commercial conversion. We finalize contract terms, align regional margins, clear local commercial bottlenecks, and secure your first series of commercial bank transactions.'
        },
        expansion: {
          months: 'Month 10–12',
          title: 'Regional Expansion & Scaling',
          objectives: ['Expand distribution to Tier-2 cities', 'Train local sales and clinical teams', 'Run localized trade marketing actions', 'Audit ongoing distributor performance benchmarks'],
          actions: 'In the final quarter of year one, we scale. We expand the partner footprint from core cities to high-potential satellite hubs, ensuring product availability and continuous recurring trade flows.'
        }
      }
    },
    es: {
      traditionalProblems: [
        { id: 'prob-1', title: 'Múltiples Proveedores Fracturados', desc: 'Trabajar con agencias separadas para cumplimiento regulatorio, marketing, aduanas y distribución, causando brechas extremas de comunicación y cero estrategia compartida.' },
        { id: 'prob-2', title: 'Falta Total de Propiedad', desc: 'Los consultores y agencias entregan recomendaciones, pero se niegan a asumir resultados comerciales reales o cuotas de ingresos.' },
        { id: 'prob-3', title: 'Sin Seguimiento Local Persistente', desc: 'Sin un seguimiento ejecutivo local diario, los compradores corporativos e indios descuidan rápidamente su marca en favor de alternativas más fáciles.' },
        { id: 'prob-4', title: 'Cero Ejecución en el Terreno', desc: 'Se le deja gestionando relaciones de forma remota a miles de kilómetros de distancia, lo que genera retrasos operativos y de traducción.' }
      ],
      representationPillars: [
        { id: 'pil-1', title: 'Un Socio Local de Confianza', desc: 'BRIDGYX actúa como su único punto de responsabilidad en el terreno, gestionando todos los flujos de trabajo administrativos, regulatorios y de distribuidores.' },
        { id: 'pil-2', title: 'Una Estrategia Unificada para la India', desc: 'Alineamos sus estándares globales con las realidades locales, diseñando una hoja de ruta unificada de precios, regulación y distribución.' },
        { id: 'pil-3', title: 'Un Equipo de Ejecución Dedicado', desc: 'Su representante de desarrollo de negocios dedicado impulsa el contacto diario, reuniéndose con compradores, presentando muestras y resolviendo problemas.' },
        { id: 'pil-4', title: 'Un Objetivo Comercial Compartido', desc: 'Nuestro éxito está ligado a su crecimiento. Asumimos el resultado comercial y medimos nuestros entregables por su cartera de ventas activa.' }
      ],
      stepsList: [
        { id: 'understand', num: '01', title: 'Comprender', desc: 'Auditoría completa de cartera, desarrollo de estrategia de precios y análisis de viabilidad regulatoria.' },
        { id: 'position', num: '02', title: 'Posicionar', desc: 'Localización de activos de marketing, redacción de propuestas de valor y curaduría de objetivos de compradores precalificados.' },
        { id: 'represent', num: '03', title: 'Representar', desc: 'Contacto directo, presentaciones cara a cara, auditorías de distribuidores y coordinación regulatoria.' },
        { id: 'develop', num: '04', title: 'Desarrollar', desc: 'Negociación de términos de distribución, finalización de contratos, obtención de cumplimiento y lanzamiento de ventas.' },
        { id: 'expand', num: '05', title: 'Expandir', desc: 'Escalamiento del mercado región por región, campañas de marketing localizadas y flujo de acuerdos recurrentes.' }
      ],
      journeyDetails: {
        foundation: {
          months: 'Mes 1–3',
          title: 'Configuración de la Fundación',
          objectives: ['Analizar el panorama regulatorio del producto', 'Validar métricas de precios localizados', 'Identificar centros de regiones primarias', 'Redactar la lista precalificada de más de 15 distribuidores objetivo'],
          actions: 'Durante este primer trimestre, establecemos una base estructural rígida. Analizamos las estructuras fiscales aduaneras de la India, el panorama competitivo y las barreras regulatorias para asegurar que no haya costos sorpresa imprevistos más adelante.'
        },
        development: {
          months: 'Mes 4–6',
          title: 'Desarrollo del Mercado',
          objectives: ['Implementar kits de presentación localizados', 'Realizar presentaciones iniciales a altos ejecutivos', 'Gestionar pruebas de muestras y comentarios clínicos', 'Auditar redes candidatas de almacenes y logística'],
          actions: 'El segundo trimestre se caracteriza por un alto contacto activo. Iniciamos lanzamientos directos como su equipo local. Recopilamos comentarios de los compradores, refinamos argumentos y entregamos muestras físicas.'
        },
        growth: {
          months: 'Mes 7–9',
          title: 'Aceleración del Crecimiento Comercial',
          objectives: ['Finalizar acuerdos de distribución primaria', 'Asegurar órdenes de compra comerciales iniciales', 'Abordar parámetros legales comerciales y aduaneros', 'Establecer canales de soporte de ventas'],
          actions: 'Esta fase se centra estrictamente en la conversión comercial. Finalizamos términos de contrato, alineamos márgenes regionales, eliminamos cuellos de botella locales y aseguramos sus primeras transacciones bancarias.'
        },
        expansion: {
          months: 'Mes 10–12',
          title: 'Expansión y Escalamiento Regional',
          objectives: ['Expandir la distribución a ciudades de nivel 2', 'Capacitar a los equipos de ventas locales y clínicos', 'Ejecutar acciones de trade marketing localizadas', 'Auditar los puntos de referencia de rendimiento de distribuidores'],
          actions: 'En el último trimestre del primer año, escalamos. Expandimos la huella de socios de ciudades principales a centros satélites de alto potencial, asegurando disponibilidad de productos y flujos comerciales recurrentes.'
        }
      }
    },
    fr: {
      traditionalProblems: [
        { id: 'prob-1', title: 'Multiplicité de Prestataires Morcelés', desc: 'Travailler avec des agences distinctes pour la conformité, le marketing, les douanes et la distribution, entraînant des failles de communication et l\'absence de stratégie globale.' },
        { id: 'prob-2', title: 'Absence Totale de Responsabilité', desc: 'Les consultants et agences livrent des recommandations, mais refusent de s\'engager sur des résultats commerciaux réels ou des objectifs de revenus.' },
        { id: 'prob-3', title: 'Aucun Suivi Local Persistant', desc: 'Sans suivi exécutif local quotidien, les acheteurs indiens dépriorisent rapidement votre marque au profit d\'alternatives plus simples.' },
        { id: 'prob-4', title: 'Zéro Exécution sur le Terrain', desc: 'Vous êtes contraint de gérer des relations à distance depuis des milliers de kilomètres, ce qui génère des retards opérationnels et de traduction.' }
      ],
      representationPillars: [
        { id: 'pil-1', title: 'Un Partenaire Local Unique de Confiance', desc: 'BRIDGYX est votre unique point de responsabilité sur le terrain, gérant l\'intégralité des flux administratifs, réglementaires et de distribution.' },
        { id: 'pil-2', title: 'Une Stratégie Inde Cohérente', desc: 'Nous alignons vos normes mondiales avec les réalités locales en concevant une feuille de route tarifaire, réglementaire et de distribution unifiée.' },
        { id: 'pil-3', title: 'Une Équipe d\'Exécution Dédiée', desc: 'Votre représentant BD dédié mène les actions au quotidien : rendez-vous acheteurs, présentation des échantillons, résolution des litiges.' },
        { id: 'pil-4', title: 'Un Objectif Commercial Partagé', desc: 'Notre succès dépend du vôtre. Nous portons la responsabilité du résultat commercial et mesurons nos livrables à l\'activité de votre pipeline.' }
      ],
      stepsList: [
        { id: 'understand', num: '01', title: 'Comprendre', desc: 'Audit complet du portefeuille, élaboration de la stratégie de prix et analyse de faisabilité réglementaire.' },
        { id: 'position', num: '02', title: 'Positionner', desc: 'Localisation des outils marketing, formulation des propositions de valeur et sélection des acheteurs cibles pré-qualifiés.' },
        { id: 'represent', num: '03', title: 'Représenter', desc: 'Prospection directe, pitchs physiques, audits de distributeurs et coordination réglementaire.' },
        { id: 'develop', num: '04', title: 'Développer', desc: 'Négociation des conditions de distribution, finalisation des contrats, sécurisation de la conformité et lancement des ventes.' },
        { id: 'expand', num: '05', title: 'Déployer', desc: 'Expansion géographique par région, campagnes marketing localisées et flux d\'affaires récurrents.' }
      ],
      journeyDetails: {
        foundation: {
          months: 'Mois 1–3',
          title: 'Mise en place des Fondations',
          objectives: ['Analyser le cadre réglementaire des produits', 'Valider les paramètres de prix localisés', 'Identifier les pôles régionaux stratégiques', 'Établir la liste pré-qualifiée de plus de 15 distributeurs cibles'],
          actions: 'Durant ce premier trimestre, nous posons des bases structurelles solides. Nous analysons la fiscalité douanière indienne, la concurrence et les barrières réglementaires pour éviter tout surcoût imprévu.'
        },
        development: {
          months: 'Mois 4–6',
          title: 'Développement Commercial',
          objectives: ['Déployer les kits de pitch localisés', 'Mener les premiers pitchs auprès de décideurs', 'Gérer les tests d\'échantillons et retours cliniques', 'Auditer les réseaux de stockage et logistique'],
          actions: 'Le deuxième trimestre est marqué par une prospection active sur le terrain. Nous lançons les démarches sous votre marque. Nous recueillons les retours, ajustons le positionnement et livrons les échantillons.'
        },
        growth: {
          months: 'Mois 7–9',
          title: 'Accélération de la Croissance',
          objectives: ['Finaliser les contrats de distribution clés', 'Sécuriser les premiers bons de commande', 'Régler les paramètres juridiques et douaniers', 'Mettre en place les supports de vente'],
          actions: 'Cette phase est strictement orientée conversion commerciale. Nous finalisons les contrats, harmonisons les marges régionales, levons les goulots d\'étranglement opérationnels et concrétisons les premières transactions.'
        },
        expansion: {
          months: 'Mois 10–12',
          title: 'Expansion Régionale & Scaling',
          objectives: ['Étendre la distribution aux villes de rang 2', 'Former les équipes commerciales et cliniques locales', 'Lancer des actions de trade marketing locales', 'Auditer les performances régulières des partenaires'],
          actions: 'Lors de ce dernier trimestre, nous passons à l\'échelle. Nous élargissons la présence des partenaires vers des pôles secondaires à fort potentiel, garantissant la disponibilité et la récurrence des flux.'
        }
      }
    },
    de: {
      traditionalProblems: [
        { id: 'prob-1', title: 'Fragmentierte Dienstleister', desc: 'Arbeit mit separaten Agenturen für regulatorische Fragen, Marketing, Zoll und Vertrieb, was zu extremen Kommunikationslücken und mangelnder Gesamtstrategie führt.' },
        { id: 'prob-2', title: 'Mangelnde Ergebnisverantwortung', desc: 'Berater und Agenturen liefern Empfehlungen, übernehmen jedoch keine Verantwortung für tatsächliche Umsatzzahlen oder Vertriebsabschlüsse.' },
        { id: 'prob-3', title: 'Keine kontinuierliche Nachverfolgung', desc: 'Ohne tägliche lokale Präsenz stufen indische Einkäufer und Händler Ihre Marke im Vergleich zu leichter verfügbaren Alternativen schnell zurück.' },
        { id: 'prob-4', title: 'Keine Umsetzung vor Ort', desc: 'Sie müssen Beziehungen aus Tausenden von Kilometern Entfernung steuern, was zu sprachlichen und operativen Verzögerungen führt.' }
      ],
      representationPillars: [
        { id: 'pil-1', title: 'Ein vertrauenswürdiger lokaler Partner', desc: 'BRIDGYX fungiert als Ihre einzige Anlaufstelle vor Ort und steuert alle administrativen, regulatorischen und vertrieblichen Prozesse.' },
        { id: 'pil-2', title: 'Eine konsistente Indien-Strategie', desc: 'Wir passen Ihre globalen Standards an die lokalen Gegebenheiten an und entwerfen einen einheitlichen Fahrplan für Preisgestaltung, Zulassung und Vertrieb.' },
        { id: 'pil-3', title: 'Ein engagiertes Umsetzungsteam', desc: 'Ihr dedizierter Vertriebsmitarbeiter treibt die Akquise täglich voran, trifft sich mit Einkäufern, präsentiert Muster und löst Probleme.' },
        { id: 'pil-4', title: 'Ein gemeinsames kommerzielles Ziel', desc: 'Unser Erfolg hängt von Ihrem Wachstum ab. Wir übernehmen die Verantwortung für das Vertriebsergebnis und messen uns an Ihrer aktiven Pipeline.' }
      ],
      stepsList: [
        { id: 'understand', num: '01', title: 'Verstehen', desc: 'Vollständiges Portfolio-Audit, Entwicklung der Preisstrategie und regulatorische Machbarkeitsanalyse.' },
        { id: 'position', num: '02', title: 'Positionieren', desc: 'Lokalisierung von Marketingmaterialien, Ausarbeitung von Wertversprechen und Auswahl vorqualifizierter Einkäufer.' },
        { id: 'represent', num: '03', title: 'Repräsentieren', desc: 'Direkte Ansprache, persönliche Präsentationen, Händler-Audits und regulatorische Abstimmung.' },
        { id: 'develop', num: '04', title: 'Entwickeln', desc: 'Verhandlung von Vertriebskonditionen, Vertragsabschluss, Sicherung der Compliance und Verkaufsstart.' },
        { id: 'expand', num: '05', title: 'Expandieren', desc: 'Region-by-Region Marktskalierung, lokalisierte Marketingkampagnen und kontinuierliche Abschlüsse.' }
      ],
      journeyDetails: {
        foundation: {
          months: 'Monat 1–3',
          title: 'Fundament-Aufbau',
          objectives: ['Regulatorischen Rahmen der Produkte analysieren', 'Lokalisierte Preismetriken validieren', 'Wichtige regionale Hubs identifizieren', 'Liste von 15+ vorqualifizierten Zielhändlern erstellen'],
          actions: 'In diesem ersten Quartal legen wir das strukturelle Fundament. Wir analysieren indische Zollstrukturen, Wettbewerb und Hürden, um spätere Kostenüberraschungen zu vermeiden.'
        },
        development: {
          months: 'Monat 4–6',
          title: 'Marktentwicklung',
          objectives: ['Lokalisierte Präsentationsmappen bereitstellen', 'Erste Termine auf Management-Ebene durchführen', 'Musterprüfungen und klinisches Feedback steuern', 'Logistik- und Lagernetzwerke auditieren'],
          actions: 'Das zweite Quartal ist geprägt von aktiver Akquise. Als Ihr lokales Team starten wir direkte Pitches, sammeln Feedback, verfeinern Argumente und stellen Muster zur Verfügung.'
        },
        growth: {
          months: 'Monat 7–9',
          title: 'Umsatzbeschleunigung',
          objectives: ['Wichtige Vertriebsverträge abschließen', 'Erste kommerzielle Bestellungen sichern', 'Rechtliche Zoll- und Handelsfragen klären', 'Vertriebs-Support-Kanäle etablieren'],
          actions: 'Diese Phase konzentriert sich strikt auf Abschlüsse. Wir verhandeln Verträge, gleichen Margen ab, lösen Engpässe und sichern die ersten Banktransaktionen.'
        },
        expansion: {
          months: 'Monat 10–12',
          title: 'Regionale Expansion & Skalierung',
          objectives: ['Vertrieb auf Tier-2-Städte ausdehnen', 'Lokale Vertriebs- und klinische Teams schulen', 'Lokalisierte Trade-Marketing-Aktionen starten', 'Laufende Händler-Leistungskennzahlen prüfen'],
          actions: 'Im letzten Quartal des ersten Jahres skalieren wir das Geschäft. Wir erweitern die Präsenz von Metropolen auf lukrative Satelliten-Hubs für kontinuierliche Handelsströme.'
        }
      }
    },
    ko: {
      traditionalProblems: [
        { id: 'prob-1', title: '분절된 다수의 대행업체', desc: '규제 준수, 마케팅, 통관, 유통을 각각 별도의 대행사와 협업함으로써 극심한 소통 부재 및 일관된 전략의 결여를 초래합니다.' },
        { id: 'prob-2', title: '책임 의식의 결여', desc: '컨설턴트와 에이전시는 권고안만 제출할 뿐, 실제 상업적 결과나 매출 목표에 대해서는 책임을 지지 않습니다.' },
        { id: 'prob-3', title: '지속적인 현지 사후 관리 부재', desc: '매일 현지 임원급의 사후 관리가 없으면 인도 기업 및 유통 바이어들은 상대적으로 다루기 쉬운 타사 브랜드를 우선시하게 됩니다.' },
        { id: 'prob-4', title: '현장 실행력 제로', desc: '수천 마일 떨어진 곳에서 원격으로 관계를 관리해야 하므로 커뮤니케이션 오해와 운영상의 지연이 빈번하게 발생합니다.' }
      ],
      representationPillars: [
        { id: 'pil-1', title: '신뢰할 수 있는 단일 현지 파트너', desc: 'BRIDGYX가 현지에서 단일 책임 창구 역할을 수행하여 모든 행정, 규제 및 유통 파이프라인을 직접 관리합니다.' },
        { id: 'pil-2', title: '통합된 인도 시장 진출 전략', desc: '고객사의 글로벌 스탠다드를 현지 실정에 맞춰 조정하고, 최적화된 가격 책정, 규제 대응 및 유통 로드맵을 구축합니다.' },
        { id: 'pil-3', title: '전담 비즈니스 개발 팀 배치', desc: '배치된 전담 BD 대표가 매일 바이어 미팅, 샘플 프레젠테이션, 현장 이슈 해결 등 능동적인 영업 활동을 전개합니다.' },
        { id: 'pil-4', title: '상업적 목표의 공유와 일치', desc: '저희의 성공은 고객사의 성장과 직결됩니다. 매출 실현에 주력하며 능동적인 세일즈 파이프라인을 통해 성과를 증명합니다.' }
      ],
      stepsList: [
        { id: 'understand', num: '01', title: '시장 이해', desc: '포트폴리오 감사, 가격 전략 수립 및 규제 타당성 조사를 완수합니다.' },
        { id: 'position', num: '02', title: '포지셔닝', desc: '현지화된 마케팅 에셋 개발, 가치 제안 구체화 및 검증된 타깃 바이어 선별을 진행합니다.' },
        { id: 'represent', num: '03', title: '현지 대행', desc: '직접적인 아웃리치, 대면 피칭, 유통망 감사 및 규제 당국 조율을 총괄합니다.' },
        { id: 'develop', num: '04', title: '비즈니스 전개', desc: '유통 조건 협상, 계약 체결, 인증 규제 준수 완료 및 첫 판매를 단행합니다.' },
        { id: 'expand', num: '05', title: '영역 확장', desc: '지역별 시장 확장, 타깃 마케팅 캠페인 실행 및 반복적인 딜 플로우를 창출합니다.' }
      ],
      journeyDetails: {
        foundation: {
          months: '1–3개월 차',
          title: '기반 구축 단계',
          objectives: ['제품 규제 및 허가 요건 분석', '현지 적정 가격 메트릭 검증', '주요 지역 거점 선정(서부/남부 인도)', '15개 이상의 사전 검증된 타깃 유통사 목록 수립'],
          actions: '첫 분기에는 엄격하고 견고한 구조적 기반을 세웁니다. 인도의 관세 구조, 경쟁 구도, 규제 장벽을 분석하여 향후 예상치 못한 예산 초과 리스크를 완전히 차단합니다.'
        },
        development: {
          months: '4–6개월 차',
          title: '시장 개발 단계',
          objectives: ['현지화된 피칭 키트 도입', '의사결정권자 대상 1차 경영진 피칭', '샘플 테스트 및 임상 피드백 관리', '물류 및 창고 후보 네트워크 감사'],
          actions: '두 번째 분기에는 실질적인 아웃리치 활동이 극대화됩니다. 현지 전담 팀으로서 직접 피칭을 개시하고, 실시간 피드백을 수집하며, 최종 평가를 위한 물리적 샘플을 인도합니다.'
        },
        growth: {
          months: '7–9개월 차',
          title: '상업적 성장 가속화',
          objectives: ['핵심 유통 계약서 최종 조율 및 체결', '첫 상업적 구매 주문서(PO) 확보', '통관 및 상거래 법률 장벽 해결', '현지 판매 지원 채널 구축'],
          actions: '이 시기에는 오직 상업적 성과 전환에 집중합니다. 계약 조건을 조율하고, 지역별 마진을 확정하며, 현지 병목 현상을 해결해 첫 은행 거래를 안전하게 성사시킵니다.'
        },
        expansion: {
          months: '10–12개월 차',
          title: '지역적 확장 및 스케일업',
          objectives: ['Tier-2 위성 도시로 유통망 확장', '현지 임상 및 판매 지원 팀 교육', '현지 특화 트레이드 마케팅 전개', '정기적인 유통 파트너 실적 평가'],
          actions: '첫해의 마지막 분기에는 확장 단계에 진입합니다. 대도시 거점에서 고성장 위성 허브로 파트너십을 넓혀 안정적인 제품 공급망과 지속적인 재구매 사이클을 정착시킵니다.'
        }
      }
    },
    ja: {
      traditionalProblems: [
        { id: 'prob-1', title: '分断された多数の代理店', desc: '規制対応、マーケティング、通関、販売チャネルをそれぞれ異なるエージェンシーに依頼するため、深刻な意思疎通不足と戦略の不一致が生じます。' },
        { id: 'prob-2', title: '当事者意識・コミットメントの欠如', desc: 'コンサルタントや代理店はレポートを作成するのみで、実際の商業的な成果や売上目標には一切の責任を負いません。' },
        { id: 'prob-3', title: '現地での継続的なフォローアップの不在', desc: '日々のアクティブな現地フォローアップがなければ、インドの買い手や代理店は扱いやすい競合他社を優先してしまいます。' },
        { id: 'prob-4', title: '実地での実行力不足', desc: '数千マイル離れた本国からリモートで関係管理を行うため、対話の遅延や法的なニュアンスの解釈ミスが発生します。' }
      ],
      representationPillars: [
        { id: 'pil-1', title: '信頼できる単一の現地パートナー', desc: 'BRIDGYXが現地における単一の責任窓口となり、すべての行政、規制、およびディストリビューター交渉を管轄します' },
        { id: 'pil-2', title: '一貫したインド市場戦略', desc: 'グローバル基準を現地のビジネス環境に適応させ、最適な価格設定、規制準拠、販売チャネル設計の包括的なロードマップを描きます。' },
        { id: 'pil-3', title: '現地での専任実行チームの配置', desc: '専任のBD代表が毎日市場開拓を推進し、バイヤーとの面談、サンプル提供、現場トラブルの迅速な解決にあたります。' },
        { id: 'pil-4', title: '成果ベースの目標の共有', desc: '弊社の成功は、貴社の事業成長と連動しています。売上獲得を最優先事項とし、アクティブな案件パイプラインによって真の成果を証明します。' }
      ],
      stepsList: [
        { id: 'understand', num: '01', title: '理解する', desc: '詳細なポートフォリオ監査、価格設定戦略の構築、法規制における参入フィージビリティの分析を行います。' },
        { id: 'position', num: '02', title: '位置づける', desc: 'マーケティングツールのローカライズ、核心的な価値提案の構築、事前選定された有力バイヤーリストの策定。' },
        { id: 'represent', num: '03', title: '代理する', desc: 'ダイレクトアウトリーチ、決裁権者への対面交渉、代理店監査、および規制当局との連携を実地で行います。' },
        { id: 'develop', num: '04', title: '展開する', desc: 'ディストリビューション条件の交渉、最終契約の締結、コンプライアンス要件の充足、および最初の出荷。' },
        { id: 'expand', num: '05', title: '拡大する', desc: '地域ごとの販売スケーリング、ローカライズされた販売促進キャンペーン、定常的な成約フローの創出。' }
      ],
      journeyDetails: {
        foundation: {
          months: '1〜3ヶ月目',
          title: '強固な基盤構築',
          objectives: ['製品規制および許可申請の要件定義', '現地価格指標の適合性検証', '中核拠点（西部・南部インド等）の選定', '15社以上の有力代理店候補リストの策定'],
          actions: '第1四半期では、長期的な事業推進に向けた厳格な基盤構築を行います。関税構造、現地競合状況、法規制の参入障壁を網羅的に分析し、予期せぬ超過コストの発生を防ぎます。'
        },
        development: {
          months: '4〜6ヶ月目',
          title: '市場開拓の本格化',
          objectives: ['ローカライズされた提案資料の活用', '企業決裁権者へのアプローチと提案開始', 'サンプル検証と実地フィードバックの回収', '物流・倉庫インフラ候補の現地視察と選定'],
          actions: '第2四半期はアクティブなアプローチを極大化させます。現地チームとして主導的に対面交渉を行い、バイヤーのフィードバックを迅速に本国へ共有してサンプル評価を進めます。'
        },
        growth: {
          months: '7〜9ヶ月目',
          title: '商業展開の加速化',
          objectives: ['中核となるディストリビューターとの本契約完了', '初回の商業用購買注文（PO）の獲得', '通関および法規制のクリアランスの実施', '現地の顧客サポート基盤の構築'],
          actions: 'このフェーズは商業的なコンバージョンに特化します。契約条件の最終調整、地域マージンの整合、現地の障壁のクリアを徹底し、初回の正式な銀行取引を完了させます。'
        },
        expansion: {
          months: '10〜12ヶ月目',
          title: '地域スケーリング・拡大',
          objectives: ['Tier-2都市への販売チャネル拡大', '現地の販売担当・学術サポートチームのトレーニング', '現地ニーズに沿ったマーケティング施策の展開', '販売店実績の評価とベン치マーク設定'],
          actions: '最終四半期では、事業規模を大きく拡大させます。主要大都市から高成長の衛星都市へとパートナー網を広げ、製品の持続的な流通と再購入サイクルを定着させます。'
        }
      }
    },
    ru: {
      traditionalProblems: [
        { id: 'prob-1', title: 'Множество Разрозненных Подрядчиков', desc: 'Работа со сторонними агентствами по сертификации, маркетингу, таможне и логистике порождает информационный вакуум и исключает общую стратегию.' },
        { id: 'prob-2', title: 'Полное Отсутствие Ответственности', desc: 'Консультанты предоставляют лишь бумажные рекомендации, но категорически отказываются отвечать за коммерческие продажи или выручку.' },
        { id: 'prob-3', title: 'Отсутствие Систематического Контакта', desc: 'Без ежедневного личного взаимодействия на месте индийские дистрибьюторы быстро переключаются на работу с более доступными брендами.' },
        { id: 'prob-4', title: 'Нулевая Практическая Реализация', desc: 'Удаленное управление бизнес-процессами за тысячи километров неизбежно приводит к языковым барьерам и операционным задержкам.' }
      ],
      representationPillars: [
        { id: 'pil-1', title: 'Единый Надежный Локальный Партнер', desc: 'BRIDGYX выступает вашей единственной точкой ответственности на месте, полностью управляя административными, юридическими и дистрибьюторскими процессами.' },
        { id: 'pil-2', title: 'Единая Стратегия Развития в Индии', desc: 'Мы адаптируем ваши глобальные стандарты под индийскую бизнес-реальность, выстраивая прозрачную ценовую политику и дорожную карту продвижения.' },
        { id: 'pil-3', title: 'Выделенная Команда Исполнителей', desc: 'Наш торговый представитель ведет активную ежедневную работу: встречается с байерами, демонстрирует образцы и оперативно решает все проблемы.' },
        { id: 'pil-4', title: 'Общая Коммерческая Цель', desc: 'Наш успех неразрывно связан с вашим ростом. Мы берем на себя ответственность за коммерческий результат и измеряем свою эффективность объемами продаж.' }
      ],
      stepsList: [
        { id: 'understand', num: '01', title: 'Анализ', desc: 'Полный аудит продуктового портфеля, разработка ценовой стратегии и оценка регуляторных рисков.' },
        { id: 'position', num: '02', title: 'Позиционирование', desc: 'Локализация маркетинговых материалов, создание ценностного предложения и выборка целевых дистрибьюторов.' },
        { id: 'represent', num: '03', title: 'Продвижение', desc: 'Прямые контакты с байерами, презентации руководству компаний, аудит дистрибьюторов и координация сертификации.' },
        { id: 'develop', num: '04', title: 'Контрактование', desc: 'Согласование коммерческих условий дистрибуции, подписание договоров, таможенное оформление и старт продаж.' },
        { id: 'expand', num: '05', title: 'Масштабирование', desc: 'Поэтапная экспансия в регионы, целевые маркетинговые кампании и обеспечение регулярного потока сделок.' }
      ],
      journeyDetails: {
        foundation: {
          months: 'Месяцы 1–3',
          title: 'Подготовка Базы',
          objectives: ['Анализ регуляторной базы и требований к продукту', 'Валидация локальной структуры ценообразования', 'Определение ключевых региональных хабов', 'Формирование списка из 15+ целевых дистрибьюторов'],
          actions: 'В течение первого квартала мы закладываем прочный фундамент. Мы анализируем таможенные пошлины Индии, конкурентную среду и регуляторные барьеры, предотвращая непредвиденные издержки.'
        },
        development: {
          months: 'Месяцы 4–6',
          title: 'Развитие Рынка',
          objectives: ['Подготовка локализованных материалов для питчинга', 'Проведение первых переговоров с топ-менеджментом', 'Организация тестирования образцов и сбор отзывов', 'Аудит логистических операторов и складских сетей'],
          actions: 'Второй квартал посвящен активным прямым продажам. Мы инициируем встречи от вашего лица, собираем отзывы байеров, корректируем позиционирование и передаем образцы для тестирования.'
        },
        growth: {
          months: 'Месяцы 7–9',
          title: 'Коммерческий Старт',
          objectives: ['Подписание ключевых дистрибьюторских соглашений', 'Получение первых коммерческих заказов', 'Урегулирование таможенных и валютных аспектов', 'Настройка системы послепродажной поддержки'],
          actions: 'Этот этап полностью сфокусирован на заключении сделок. Мы финализируем контракты, согласовываем маржинальность, устраняем операционные барьеры и проводим первые валютные платежи.'
        },
        expansion: {
          months: 'Месяцы 10–12',
          title: 'Региональная Экспансия',
          objectives: ['Расширение дистрибуции на города второго эшелона', 'Обучение локальных команд продаж и специалистов', 'Запуск региональных трейд-маркетинговых программ', 'Оценка эффективности текущих дистрибьюторов'],
          actions: 'В заключительном квартале первого года мы масштабируем бизнес. Мы расширяем географическое присутствие из мегаполисов в перспективные хабы-сателлиты для обеспечения стабильных продаж.'
        }
      }
    },
    zh: {
      traditionalProblems: [
        { id: 'prob-1', title: '多头且零散的代理商', desc: '法规、营销、通关和销售渠道分别委托给不同机构，导致沟通脱节，且缺乏统一的印度市场战略。' },
        { id: 'prob-2', title: '缺乏责任担当和承诺', desc: '咨询公司和中介机构仅提供书面建议书，却拒绝为实际的商业转化或销售业绩承担任何法律或商业责任。' },
        { id: 'prob-3', title: '缺乏持久的本地跟进', desc: '如果没有每日的本地高层跟进，印度的企业客户和经销商会迅速将您的品牌搁置，转而选择更容易处理的竞品。' },
        { id: 'prob-4', title: '实地执行力严重缺失', desc: '您不得不远隔数千英里进行远程关系管理，必然会导致翻译误解和运营流程延误。' }
      ],
      representationPillars: [
        { id: 'pil-1', title: '值得信赖的单一本地伙伴', desc: 'BRIDGYX 担任您在印度的单一责任方，全权管理所有行政、合规准入和经销商谈判。' },
        { id: 'pil-2', title: '一贯的印度本土商业战略', desc: '我们将您的全球标准与印度本地商业环境有机结合，制定统一的价格定位、法规准入和分销路径图。' },
        { id: 'pil-3', title: '专职的印度实地执行团队', desc: '您的专职业务开发代表每天推进市场开拓，直面买家、展示样品、快速解决实地争议。' },
        { id: 'pil-4', title: '共享同一个商业化成长目标', desc: '我们的成功与您的成长深度绑定。我们以销售额转换为最终导向，并以活跃的业务漏斗证明价值。' }
      ],
      stepsList: [
        { id: 'understand', num: '01', title: '理解市场', desc: '完成产品线审计、价格机制构建以及法规准入可行性深度评估。' },
        { id: 'position', num: '02', title: '定位品牌', desc: '进行营销材料本地化转化、撰写核心价值主张、筛选高意向买家靶向名单。' },
        { id: 'represent', num: '03', title: '代表开拓', desc: '实施直接外联、核心高管面对面提案、分销渠道实地审计以及官方合规协调。' },
        { id: 'develop', num: '04', title: '业务落地', desc: '谈判分销核心条款、签署正式分销合同、确保法规合规无虞、开启首批货物发运。' },
        { id: 'expand', num: '05', title: '深度扩张', desc: '实施按区域梯次的市场规模化扩张、开展本地化促销、实现定常的销售业绩。' }
      ],
      journeyDetails: {
        foundation: {
          months: '第 1-3 个月',
          title: '奠定稳固根基',
          objectives: ['分析产品合规与官方准入路径', '验证本地化价格体系与竞争力指标', '锁定首批区域核心枢纽城市', '完成首批 15 家以上高匹配经销商靶向名单'],
          actions: '在第一季度，我们致力于建立牢固的结构基础。深度剖析印度海关税率体系、竞争对手版图和行政壁垒，彻底规避后续阶段的隐性超支风险。'
        },
        development: {
          months: '第 4-6 个月',
          title: '市场深度开拓',
          objectives: ['运用本地化提案工具包', '实施针对买家决策层的高管 pitch', '协调样品检测与临床科室实地反馈', '审计并筛选备选仓储与物流网络'],
          actions: '第二季度的核心是高强度的实地外联。作为您的本地化团队，我们开启直接提案，实时收集买家痛点与技术反馈，并提供实体样品供其评估。'
        },
        growth: {
          months: '第 7-9 个月',
          title: '销售转化加速',
          objectives: ['签署核心分销渠道排他性协议', '锁定首笔商业化采购订单 (PO)', '打通清关与商法层面的各种障碍', '建立本地化售后服务与技术支持通路'],
          actions: '该阶段完全以销售转化为核心。我们敲定核心合同条款、对齐区域分销利润、解决本地运营瓶颈，确保安全完成首笔正规银行结算。'
        },
        expansion: {
          months: '第 10-12 个月',
          title: '区域裂变与规模化',
          objectives: ['将销售网络拓宽至高成长二级城市', '培训印度本土临床与销售团队', '推行针对印度渠道的定向推广活动', '建立经销商绩效动态审计指标'],
          actions: '在首年度的尾声，我们进入规模化复制阶段。我们将分销网络从核心一线城市拓宽至极具潜力的二级卫星枢纽，确保产品货源充沛与定常复购。'
        }
      }
    },
    ar: {
      traditionalProblems: [
        { id: 'prob-1', title: 'موردون متعددون ومشتتون', desc: 'العمل مع وكالات منفصلة للامتثال التنظيمي، والتسويق، والجمارك، والتوزيع، مما يسبب فجوات تواصل حادة وغياباً تاماً للاستراتيجية المشتركة.' },
        { id: 'prob-2', title: 'غياب تام للمسؤولية', desc: 'يقدم المستشارون والوكالات توصيات ورقية، لكنهم يرفضون تحمل مسؤولية النتائج التجارية الفعلية أو حصص الإيرادات.' },
        { id: 'prob-3', title: 'غياب المتابعة المحلية المستمرة', desc: 'بدون متابعة تنفيذية محلية يومية، يقوم المشترون والشركات الهندية سريعاً بتهميش علامتك التجارية لصالح بدائل أسهل.' },
        { id: 'prob-4', title: 'تنفيذ معدوم على الأرض', desc: 'يُترك لك عبء إدارة العلاقات عن بُعد من على بعد آلاف الأميال، مما يؤدي إلى سوء تفاهم وتأخيرات تشغيلية.' }
      ],
      representationPillars: [
        { id: 'pil-1', title: 'شريك محلي واحد موثوق', desc: 'تعمل BRIDGYX كنقطة مسؤولية وحيدة لك على الأرض، لإدارة جميع مسارات العمل الإدارية والتنظيمية والتوزيعية.' },
        { id: 'pil-2', title: 'استراتيجية موحدة ومتماسكة للهند', desc: 'نحن نوائم معاييرك العالمية مع الواقع المحلي، ونصمم خارطة طريق موحدة للتسعير واللوائح والتوزيع.' },
        { id: 'pil-3', title: 'فريق تنفيذ مخصص', desc: 'يقوم ممثل تطوير الأعمال المخصص لك بالتحرك يومياً، والاجتماع بالمشترين، وتقديم العينات، وحل المشكلات.' },
        { id: 'pil-4', title: 'هدف تجاري مشترك', desc: 'نجاحنا مرتبط بنموك. نحن نتحمل مسؤولية النتائج التجارية ونقيس كفاءتنا بحجم المبيعات الفعلي لديك.' }
      ],
      stepsList: [
        { id: 'understand', num: '01', title: 'الفهم', desc: 'إجراء تدقيق كامل للمحفظة، وتطوير استراتيجية التسعير، وتحليل جدوى المتطلبات التنظيمية.' },
        { id: 'position', num: '02', title: 'التموضع', desc: 'توطين الأصول التسويقية، وصياغة مقترحات القيمة، وتحديد المشترين المستهدفين المؤهلين مسبقاً.' },
        { id: 'represent', num: '03', title: 'التمثيل', desc: 'التواصل المباشر، العروض التقديمية وجهاً لوجه، تدقيق الموزعين، والتنسيق التنظيمي.' },
        { id: 'develop', num: '04', title: 'التطوير', desc: 'تفاوض بشأن شروط التوزيع، وإبرام العقود النهائية، وضمان الامتثال، وإطلاق المبيعات.' },
        { id: 'expand', num: '05', title: 'التوسع', desc: 'توسيع نطاق السوق منطقة تلو الأخرى، وإطلاق حملات تسويقية محلية، وتأمين تدفق مستمر للصفقات.' }
      ],
      journeyDetails: {
        foundation: {
          months: 'الشهر 1–3',
          title: 'تأسيس البنية التحتية',
          objectives: ['تحليل المشهد التنظيمي للمنتجات', 'التحقق من مقاييس التسعير المحلية', 'تحديد المراكز الإقليمية الرئيسية', 'إعداد القائمة المؤهلة مسبقاً لأكثر من 15 موزعاً مستهدفاً'],
          actions: 'خلال هذا الربع الأول، نضع أساساً هيكلياً صارماً. نحن نحلل الهياكل الضريبية الجمركية في الهند، والمشهد التنافسي، والحواجز التنظيمية لتجنب أي تكاليف غير متوقعة لاحقاً.'
        },
        development: {
          months: 'الشهر 4–6',
          title: 'تطوير السوق والاتصال',
          objectives: ['نشر أدوات العرض التقديمي المحلية', 'إجراء العروض التقديمية التنفيذية الأولى', 'إدارة اختبار العينات والملاحظات السريرية', 'تدقيق شبكات المستودعات والخدمات اللوجستية المرشحة'],
          actions: 'يتميز الربع الثاني بالاتصال الفعال والمباشر كفريق محلي لك. نحن نجمع تعليقات المشترين الفورية، ونعزز الحجج البيعية، ونقدم عينات مادية للتقييم.'
        },
        growth: {
          months: 'الشهر 7–9',
          title: 'تسريع النمو التجاري',
          objectives: ['إبرام اتفاقيات التوزيع الأساسية', 'تأمين طلبات الشراء التجارية الأولى', 'حل المعايير القانونية والجمركية', 'إنشاء قنوات دعم المبيعات المحلية'],
          actions: 'يركز هذا الطور بشكل صارم على التحويل التجاري. نحن نضع العقود في صيغتها النهائية، ونوائم الهوامش الإقليمية، ونحل الاختناقات المحلية، ونضمن معاملاتك المصرفية الأولى.'
        },
        expansion: {
          months: 'الشهر 10–12',
          title: 'التوسع الإقليمي المتكامل',
          objectives: ['توسيع التوزيع إلى مدن الفئة الثانية', 'تدريب المبيعات والفرق السريرية المحلية', 'تشغيل إجراءات التسويق التجاري المحلي', 'تدقيق معايير أداء الموزعين المستمرة'],
          actions: 'في الربع الأخير من العام الأول، نتوسع. نحن نوسع نطاق الشركاء من المدن الرئيسية إلى المراكز التابعة ذات الإمكانات العالية، مما يضمن توافر المنتجات والتدفقات التجارية المتكررة.'
        }
      }
    }
  };

export function getRepresentationMattersLabels(
  language: LanguageCode
): RepresentationMattersLabels {
  return labelsByLanguage[language] || labelsByLanguage.en;
}

export function getRepresentationMattersData(
  language: LanguageCode
): RepresentationMattersData {
  return dataByLanguage[language] || dataByLanguage.en;
}
