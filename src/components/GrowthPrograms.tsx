import React, { useState } from 'react';
import { Check, ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../LanguageContext';
import { 
  getExtraTranslation, 
  getSectorName, 
  getStageLabel, 
  getEstimatesData 
} from './GrowthProgramsTranslations';

interface GrowthProgramsProps {
  onContactClick: () => void;
}

interface LocalizedProgram {
  id: string;
  name: string;
  tagline: string;
  objective: string;
  bestSuitedFor: string;
  deliverables: string[];
  timeline: string;
  badge: string;
}

const getLocalizedPrograms = (lang: string): LocalizedProgram[] => {
  const data: Record<string, LocalizedProgram[]> = {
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

  return data[lang] || data['en'];
};

export default function GrowthPrograms({ onContactClick }: GrowthProgramsProps) {
  const { language, t } = useLanguage();
  const [industry, setIndustry] = useState<string>('healthcare');
  const [stage, setStage] = useState<string>('early');

  const programs = getLocalizedPrograms(language);
  const currentEstimates = getEstimatesData(language, industry, stage);

  return (
    <div id="growth-programs-view" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* HEADER SECTION */}
        <div id="growth-programs-header" className="max-w-3xl text-left mb-16">
          <span id="growth-programs-badge" className="uppercase tracking-[2.5px] text-[10px] font-bold text-slate-400 block mb-2">
            {t('progLabel')}
          </span>
          <h1 id="growth-programs-title" className="font-serif text-4xl md:text-5xl text-navy-900 tracking-tight leading-[1.1]">
            {t('progTitle')}
          </h1>
          <p id="growth-programs-description" className="text-slate-500 text-sm mt-4 font-light leading-relaxed max-w-2xl">
            {t('progDesc')}
          </p>
        </div>

        {/* SECTION 1: SIDE-BY-SIDE PROGRAM CARDS */}
        <div id="programs-cards-grid" className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-20">
          {programs.map((prog) => (
            <div 
              key={prog.id} 
              id={`program-card-${prog.id}`}
              className={`rounded-3xl p-8 border flex flex-col justify-between h-full relative overflow-hidden transition-all duration-300 ${
                prog.id === 'growth-partner'
                  ? 'bg-navy-900 text-white border-navy-800 shadow-xl shadow-navy-950/10'
                  : 'bg-white text-slate-800 border-slate-100 hover:border-slate-200 shadow-sm'
              }`}
            >
              {/* Decorative background blur for the main program */}
              {prog.id === 'growth-partner' && (
                <div className="absolute top-0 right-0 w-48 h-48 bg-gold-500/5 rounded-full blur-2xl"></div>
              )}
              
              <div>
                {/* Badge header */}
                <div className="flex items-center justify-between mb-6">
                  <span className={`px-3.5 py-1.5 rounded-full text-[9px] font-bold tracking-wider uppercase ${
                    prog.id === 'growth-partner'
                      ? 'bg-gold-500/10 text-gold-500 border border-gold-500/20'
                      : 'bg-slate-100 text-slate-500 border border-slate-200/50'
                  }`}>
                    {prog.badge}
                  </span>
                </div>

                {/* Program title and tagline */}
                <h2 className="font-serif text-2xl font-bold tracking-tight mb-2">
                  {prog.name}
                </h2>
                <p className={`text-xs font-light mb-6 ${
                  prog.id === 'growth-partner' ? 'text-gold-500' : 'text-slate-500'
                }`}>
                  {prog.tagline}
                </p>

                {/* Separator line */}
                <div className={`h-px w-full mb-6 ${
                  prog.id === 'growth-partner' ? 'bg-slate-800' : 'bg-slate-100'
                }`} />

                {/* Objective */}
                <div className="mb-6">
                  <span className="text-[9px] font-bold tracking-widest uppercase block mb-1.5 text-slate-400">
                    {t('progObjective')}
                  </span>
                  <p className={`text-xs leading-relaxed font-light ${
                    prog.id === 'growth-partner' ? 'text-slate-300' : 'text-slate-600'
                  }`}>
                    {prog.objective}
                  </p>
                </div>

                {/* Best Suited For */}
                <div className="mb-6">
                  <span className="text-[9px] font-bold tracking-widest uppercase block mb-1.5 text-slate-400">
                    {t('progBestSuited')}
                  </span>
                  <p className={`text-xs leading-relaxed font-light ${
                    prog.id === 'growth-partner' ? 'text-slate-300' : 'text-slate-600'
                  }`}>
                    {prog.bestSuitedFor}
                  </p>
                </div>

                {/* Core Workflow Deliverables */}
                <div className="mb-8">
                  <span className="text-[9px] font-bold tracking-widest uppercase block mb-3.5 text-slate-400">
                    {t('progDeliverables')}
                  </span>
                  <ul className="space-y-3 text-xs font-light">
                    {prog.deliverables.map((del, dIdx) => (
                      <li key={dIdx} className="flex gap-x-2.5 items-start">
                        <Check className={`w-4 h-4 flex-shrink-0 mt-0.5 ${
                          prog.id === 'growth-partner' ? 'text-gold-500' : 'text-slate-400'
                        }`} />
                        <span className={prog.id === 'growth-partner' ? 'text-slate-300' : 'text-slate-600'}>
                          {del}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Card Footer section */}
              <div className={`mt-auto pt-6 border-t ${
                prog.id === 'growth-partner' ? 'border-slate-850' : 'border-slate-100'
              }`}>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-y-4">
                  <div>
                    <span className="text-[8.5px] font-bold uppercase tracking-widest block mb-0.5 text-slate-400">
                      {t('progTimeline')}
                    </span>
                    <span className={`text-xs font-semibold ${
                      prog.id === 'growth-partner' ? 'text-white' : 'text-slate-800'
                    }`}>
                      {prog.timeline}
                    </span>
                  </div>
                  
                  <button
                    id={`btn-enquire-${prog.id}`}
                    onClick={onContactClick}
                    className={`px-5 py-2.5 text-xs font-bold uppercase tracking-wider rounded-lg flex items-center justify-center gap-x-1 cursor-pointer transition-colors ${
                      prog.id === 'growth-partner'
                        ? 'bg-gold-500 hover:bg-gold-600 text-navy-900'
                        : 'bg-navy-900 hover:bg-navy-800 text-white'
                    }`}
                  >
                    <span>
                      {prog.id === 'growth-partner' ? t('btnPartnerProgram') : t('btnAccessProgram')}
                    </span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* SECTION 2: SIDE-BY-SIDE PROGRAM COMPARISON GRID */}
        <div id="program-comparison-grid-container" className="bg-slate-50 rounded-2xl p-8 border border-slate-100 mb-20 overflow-x-auto text-left">
          <div className="min-w-[700px]">
            <span id="prog-comparison-header" className="uppercase tracking-[2px] text-[9px] font-bold text-slate-400 block mb-1">
              {getExtraTranslation(language, 'progCompHeader')}
            </span>
            <h3 id="prog-comparison-title" className="font-serif text-xl text-navy-900 mb-8">
              {getExtraTranslation(language, 'progCompTitle')}
            </h3>
            
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b border-slate-200 text-left text-[10px] font-bold text-navy-900 uppercase tracking-wider">
                  <th className="pb-4 w-1/4">
                    {getExtraTranslation(language, 'progCompDimension')}
                  </th>
                  <th className="pb-4 w-3/8 text-slate-500">
                    {getExtraTranslation(language, 'progCompMarketAccess')}
                  </th>
                  <th className="pb-4 w-3/8 text-gold-600">
                    {getExtraTranslation(language, 'progCompGrowthPartner')}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200/60 text-slate-600">
                <tr>
                  <td className="py-4 font-bold text-navy-900">
                    {getExtraTranslation(language, 'progCompDimObjective')}
                  </td>
                  <td className="py-4 font-light">
                    {getExtraTranslation(language, 'progCompMADescObjective')}
                  </td>
                  <td className="py-4 font-light text-navy-900 font-medium">
                    {getExtraTranslation(language, 'progCompGPDescObjective')}
                  </td>
                </tr>
                <tr>
                  <td className="py-4 font-bold text-navy-900">
                    {getExtraTranslation(language, 'progCompDimTimeline')}
                  </td>
                  <td className="py-4 font-light">
                    {getExtraTranslation(language, 'progCompMADescTimeline')}
                  </td>
                  <td className="py-4 font-light text-navy-900 font-medium">
                    {getExtraTranslation(language, 'progCompGPDescTimeline')}
                  </td>
                </tr>
                <tr>
                  <td className="py-4 font-bold text-navy-900">
                    {getExtraTranslation(language, 'progCompDimSupport')}
                  </td>
                  <td className="py-4 font-light">
                    {getExtraTranslation(language, 'progCompMADescSupport')}
                  </td>
                  <td className="py-4 font-light text-navy-900 font-medium">
                    {getExtraTranslation(language, 'progCompGPDescSupport')}
                  </td>
                </tr>
                <tr>
                  <td className="py-4 font-bold text-navy-900">
                    {getExtraTranslation(language, 'progCompDimPipeline')}
                  </td>
                  <td className="py-4 font-light">
                    {getExtraTranslation(language, 'progCompMADescPipeline')}
                  </td>
                  <td className="py-4 font-light text-navy-900 font-medium">
                    {getExtraTranslation(language, 'progCompGPDescPipeline')}
                  </td>
                </tr>
                <tr>
                  <td className="py-4 font-bold text-navy-900">
                    {getExtraTranslation(language, 'progCompDimLifecycle')}
                  </td>
                  <td className="py-4 font-light">
                    {getExtraTranslation(language, 'progCompMADescLifecycle')}
                  </td>
                  <td className="py-4 font-light text-navy-900 font-medium">
                    {getExtraTranslation(language, 'progCompGPDescLifecycle')}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* SECTION 3: INTERACTIVE ROI & DELIVERY ESTIMATOR */}
        <div id="roi-estimator-container" className="bg-navy-900 text-white rounded-3xl p-8 md:p-12 border border-gold-500/20 relative overflow-hidden shadow-xl shadow-navy-950/25">
          <div className="absolute top-0 right-0 w-64 h-64 bg-gold-500/5 rounded-full blur-3xl"></div>
          
          <div className="max-w-2xl text-left mb-10">
            <span id="estimator-badge" className="uppercase tracking-[2px] text-[10px] font-bold text-gold-500 block mb-2">{t('calcLabel')}</span>
            <h2 id="estimator-title" className="heading-serif text-3xl text-white tracking-tight">{t('calcTitle')}</h2>
            <p id="estimator-description" className="text-slate-400 text-xs mt-3 font-light leading-relaxed">
              {t('calcDesc')}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Controls panel */}
            <div className="lg:col-span-5 bg-navy-800/40 p-6 rounded-2xl border border-slate-800 space-y-6">
              
              {/* Sector selector */}
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-2">
                  {t('calcSector')}
                </label>
                <div id="industry-selector-grid" className="grid grid-cols-2 gap-2">
                  {(['healthcare', 'beauty', 'manufacturing', 'tech'] as const).map((ind) => (
                    <button
                      key={ind}
                      id={`industry-btn-${ind}`}
                      onClick={() => setIndustry(ind)}
                      className={`py-2.5 px-3 rounded-xl text-xs font-semibold uppercase tracking-wider text-center border cursor-pointer transition-colors ${
                        industry === ind 
                          ? 'bg-gold-500 border-gold-500 text-navy-900 font-bold' 
                          : 'bg-navy-800/60 border-slate-800 text-slate-300 hover:border-slate-700'
                      }`}
                    >
                      {getSectorName(language, ind)}
                    </button>
                  ))}
                </div>
              </div>

              {/* Stage selector */}
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-2">
                  {t('calcStage')}
                </label>
                <div id="stage-selector-container" className="flex flex-col gap-y-2">
                  {(['early', 'mid', 'expansion'] as const).map((stId) => (
                    <button
                      key={stId}
                      id={`stage-btn-${stId}`}
                      onClick={() => setStage(stId)}
                      className={`p-3.5 rounded-xl text-xs text-left border cursor-pointer transition-colors flex items-center justify-between gap-x-2 ${
                        stage === stId 
                          ? 'bg-navy-800 border-gold-500 text-white font-bold' 
                          : 'bg-navy-850 border-slate-850 text-slate-400 hover:border-slate-800'
                      }`}
                    >
                      <span>{getStageLabel(language, stId)}</span>
                      {stage === stId && <Check className="w-4 h-4 text-gold-500 flex-shrink-0" />}
                    </button>
                  ))}
                </div>
              </div>

              <div id="estimator-footnote" className="text-[10.5px] text-slate-500 leading-relaxed italic border-t border-slate-800 pt-4">
                {getExtraTranslation(language, 'configFootnote')}
              </div>
            </div>

            {/* Estimates Display panel */}
            <div id="estimates-display-panel" className="lg:col-span-7 bg-navy-850 p-6 md:p-8 rounded-2xl border border-slate-800 flex flex-col justify-between min-h-[350px]">
              <div>
                <div className="flex items-center justify-between pb-4 border-b border-slate-800 gap-x-2">
                  <div>
                    <span id="rec-label" className="text-[9px] font-bold uppercase tracking-widest text-gold-500 block">{t('calcRec')}</span>
                    <h3 id="rec-value" className="heading-serif text-2xl text-white font-bold mt-1">
                      {currentEstimates.recommended}
                    </h3>
                  </div>
                  <div className="text-right">
                    <span id="timeline-label" className="text-[9px] font-bold uppercase tracking-widest text-slate-400 block">{t('calcTimeline')}</span>
                    <span id="timeline-value" className="text-xs font-semibold text-slate-200 mt-1 block whitespace-nowrap">
                      {currentEstimates.timeline}
                    </span>
                  </div>
                </div>

                <div className="mt-6 space-y-5">
                  <div>
                    <span id="deliverables-label" className="text-[9px] font-bold uppercase tracking-widest text-slate-400 block mb-2">{t('calcDelLabel')}</span>
                    <ul id="estimates-deliverables-list" className="space-y-2.5 text-xs font-light">
                      {currentEstimates.deliverables.map((del, i) => (
                        <li key={i} className="flex gap-x-2 items-start text-slate-300">
                          <Check className="w-4 h-4 text-gold-500 mt-0.5 flex-shrink-0" />
                          <span>{del}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <span id="outcomes-label" className="text-[9px] font-bold uppercase tracking-widest text-slate-400 block mb-2">{t('calcOutcomeLabel')}</span>
                    <ul id="estimates-outcomes-list" className="space-y-2 text-xs font-light">
                      {currentEstimates.outcomes.map((out, i) => (
                        <li key={i} className="flex gap-x-2 items-start text-slate-300">
                          <span className="w-1.5 h-1.5 bg-gold-500 rounded-full mt-1.5 flex-shrink-0"></span>
                          <span>{out}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <div id="estimates-footer" className="mt-8 pt-4 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-y-4 text-xs">
                <span id="client-side-label" className="text-slate-500 font-mono">
                  {getExtraTranslation(language, 'configClientSide')}
                </span>
                <button
                  id="lock-scope-button"
                  onClick={onContactClick}
                  className="w-full sm:w-auto px-5 py-2.5 bg-gold-500 hover:bg-gold-600 text-navy-900 font-bold uppercase tracking-wider rounded-lg transition-colors flex items-center justify-center gap-x-1 cursor-pointer"
                >
                  <span>
                    {getExtraTranslation(language, 'configLockScope')}
                  </span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
