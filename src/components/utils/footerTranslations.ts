import type { LanguageCode } from '../../translations';

export interface FooterQuickLink {
  id: string;
  path: string;
  label: string;
}

export interface FooterTranslations {
  footDesc: string;
  commitmentTitle: string;
  commitmentQuote: string;
  footChannel: string;
  navigationTitle: string;
  quickLinks: FooterQuickLink[];
  footDesk: string;
  footPhone: string;
  footEmail: string;
  footAddress: string;
  footCopyright: string;
  privacyPolicy: string;
  termsOfEngagement: string;
  contact: string;
  hqBadge: string;
}

export const footerTranslations: Record<LanguageCode, FooterTranslations> = {
  en: {
    footDesc:
      'Premium global business development and market representation firm in India. Working under your brand banner, deploying proven local networks to scale distribution.',
    commitmentTitle: 'Our Response Commitment',
    commitmentQuote: '"We respond within one business day."',
    footChannel: 'OFFICIAL CHANNELS',
    navigationTitle: 'Dashboard Navigations',
    quickLinks: [
      { id: 'overview', path: '/', label: 'Home Hub' },
      { id: 'why-representation', path: '/why-representation', label: 'Why Representation Matters' },
      { id: 'programs', path: '/programs', label: 'Commercial Growth Programs' },
      { id: 'industries', path: '/industries', label: 'Industries' },
      { id: 'mice', path: '/mice', label: 'The BRIDGYX MICE Ecosystem' },
      { id: 'faq', path: '/faq', label: 'Frequently Asked Inquiries' },
    ],
    footDesk: 'Direct Contact Desk',
    footPhone: 'PHONE',
    footEmail: 'EMAIL',
    footAddress: 'ADDRESS',
    footCopyright: '© 2026 BRIDGYX Private Limited. All executive rights reserved.',
    privacyPolicy: 'Privacy Policy',
    termsOfEngagement: 'Terms of Engagement',
    contact: 'Contact',
    hqBadge: 'HEADQUARTERED IN BENGALURU',
  },
  es: {
    footDesc:
      'Firma líder en desarrollo de negocios globales y representación en India. Trabajamos bajo su marca, utilizando redes locales probadas.',
    commitmentTitle: 'Nuestro Compromiso de Respuesta',
    commitmentQuote: '"Respondemos dentro de un día hábil."',
    footChannel: 'CANALES OFICIALES',
    navigationTitle: 'Navegación del Panel',
    quickLinks: [
      { id: 'overview', path: '/', label: 'CENTRO DE INICIO' },
      { id: 'why-representation', path: '/why-representation', label: 'Por Qué Importa la Representación' },
      { id: 'programs', path: '/programs', label: 'Programas de Crecimiento Comercial' },
      { id: 'industries', path: '/industries', label: 'INDUSTRIAS' },
      { id: 'mice', path: '/mice', label: 'El Ecosistema MICE de BRIDGYX' },
      { id: 'faq', path: '/faq', label: 'Preguntas Frecuentes' },
    ],
    footDesk: 'Mesa de Contacto Directo',
    footPhone: 'TELÉFONO',
    footEmail: 'CORREO',
    footAddress: 'DIRECCIÓN',
    footCopyright: '© 2026 BRIDGYX Private Limited. Todos los derechos reservados.',
    privacyPolicy: 'Política de Privacidad',
    termsOfEngagement: 'Términos de Compromiso',
    contact: 'Contacto',
    hqBadge: 'SEDE EN BENGALURU',
  },
  fr: {
    footDesc:
      "Cabinet de premier plan en développement commercial et représentation en Inde. Nous travaillons sous votre marque, en s'appuyant sur des réseaux locaux éprouvés.",
    commitmentTitle: 'Notre Engagement de Réponse',
    commitmentQuote: '"Nous répondons sous un jour ouvrable."',
    footChannel: 'RESEAUX OFFICIELS',
    navigationTitle: 'Navigation',
    quickLinks: [
      { id: 'overview', path: '/', label: 'Accueil Hub' },
      { id: 'why-representation', path: '/why-representation', label: 'Pourquoi la Représentation Importe' },
      { id: 'programs', path: '/programs', label: 'Programmes de Croissance Commerciale' },
      { id: 'industries', path: '/industries', label: 'Industries' },
      { id: 'mice', path: '/mice', label: "L'Écosystème MICE de BRIDGYX" },
      { id: 'faq', path: '/faq', label: 'Questions Fréquentes' },
    ],
    footDesk: 'Bureau de Contact Direct',
    footPhone: 'TELEPHONE',
    footEmail: 'E-MAIL',
    footAddress: 'ADRESSE',
    footCopyright: '© 2026 BRIDGYX Private Limited. Tous droits réservés.',
    privacyPolicy: 'Politique de Confidentialité',
    termsOfEngagement: "Conditions d'Engagement",
    contact: 'Contact',
    hqBadge: 'SIÈGE À BENGALURU',
  },
  de: {
    footDesc:
      'Führendes Unternehmen für globale Geschäftsentwicklung und Marktvertretung in Indien. Wir arbeiten unter Ihrer Marke vor Ort.',
    commitmentTitle: 'Unsere Antwortzusage',
    commitmentQuote: '"Wir antworten innerhalb eines Werktages."',
    footChannel: 'OFFIZIELLE KANÄLE',
    navigationTitle: 'Navigation',
    quickLinks: [
      { id: 'overview', path: '/', label: 'Startseite Hub' },
      { id: 'why-representation', path: '/why-representation', label: 'Warum Vertretung entscheidend ist' },
      { id: 'programs', path: '/programs', label: 'Kommerzielle Wachstumsprogramme' },
      { id: 'industries', path: '/industries', label: 'Branchen' },
      { id: 'mice', path: '/mice', label: 'Das BRIDGYX MICE-Ökosystem' },
      { id: 'faq', path: '/faq', label: 'Häufig gestellte Fragen' },
    ],
    footDesk: 'Direktkontakt',
    footPhone: 'TELEFON',
    footEmail: 'E-MAIL',
    footAddress: 'ADRESSE',
    footCopyright: '© 2026 BRIDGYX Private Limited. Alle Rechte vorbehalten.',
    privacyPolicy: 'Datenschutzerklärung',
    termsOfEngagement: 'Nutzungsbedingungen',
    contact: 'Kontakt',
    hqBadge: 'HAUPTSITZ IN BENGALURU',
  },
  ko: {
    footDesc:
      '인도 최고의 글로벌 비즈니스 개발 및 시장 대리 기업입니다. 귀사 현지 지사 개념으로 상주하며, 검증된 세일즈 네트워크를 풀 가동합니다.',
    commitmentTitle: '대답 약속',
    commitmentQuote: '"영업일 기준 1일 이내에 답변드립니다."',
    footChannel: '공식 채널',
    navigationTitle: '대시보드 내비게이션',
    quickLinks: [
      { id: 'overview', path: '/', label: '홈 허브' },
      { id: 'why-representation', path: '/why-representation', label: '현지 비즈니스 대리가 필수적인 이유' },
      { id: 'programs', path: '/programs', label: '인도 시장 진출 프로그램' },
      { id: 'industries', path: '/industries', label: '산업 분야' },
      { id: 'mice', path: '/mice', label: 'BRIDGYX MICE 비즈니스 에코시스템' },
      { id: 'faq', path: '/faq', label: '자주 묻는 질문 (FAQ)' },
    ],
    footDesk: '상담 및 다이렉트 데스크',
    footPhone: '전화번호',
    footEmail: '이메일',
    footAddress: '소재지',
    footCopyright: '© 2026 BRIDGYX Private Limited. All executive rights reserved.',
    privacyPolicy: '개인정보 처리방침',
    termsOfEngagement: '이용 약관',
    contact: '문의하기',
    hqBadge: '벵갈루루 본사',
  },
  ja: {
    footDesc:
      'インドを牽引するビジネス開発および代表代行企業です。貴社の現地ブランチとして完全に溶け込み、独自の強固な営業アプローチを展開します。',
    commitmentTitle: '返信のコミットメント',
    commitmentQuote: '"営業日1日以内に返信いたします。"',
    footChannel: '公式チャネル',
    navigationTitle: 'ナビゲーション',
    quickLinks: [
      { id: 'overview', path: '/', label: 'ホームハブ' },
      { id: 'why-representation', path: '/why-representation', label: '現地大行組織が選ばれる理由' },
      { id: 'programs', path: '/programs', label: 'インド市場進出プログラム' },
      { id: 'industries', path: '/industries', label: '対象産業' },
      { id: 'mice', path: '/mice', label: 'BRIDGYX MICEビジネスエコシステム' },
      { id: 'faq', path: '/faq', label: 'よくある質問 (FAQ)' },
    ],
    footDesk: '代表・ビジネス相談窓口',
    footPhone: '電話番号',
    footEmail: 'Eメール',
    footAddress: '所在地',
    footCopyright: '© 2026 BRIDGYX Private Limited. All executive rights reserved.',
    privacyPolicy: 'プライバシーポリシー',
    termsOfEngagement: '利用規約',
    contact: 'お問い合わせ',
    hqBadge: 'ベンガルール本社',
  },
  ru: {
    footDesc:
      'Премиальное международное агентство по развитию бизнеса и представительству на рынке Индии. Работаем под вашим брендом на месте.',
    commitmentTitle: 'Наше обязательство по ответу',
    commitmentQuote: '"Мы отвечаем в течение одного рабочего дня."',
    footChannel: 'ОФИЦИАЛЬНЫЕ КАНАЛЫ',
    navigationTitle: 'Навигация',
    quickLinks: [
      { id: 'overview', path: '/', label: 'Главный хаб' },
      { id: 'why-representation', path: '/why-representation', label: 'Почему важно представительство' },
      { id: 'programs', path: '/programs', label: 'Программы коммерческого роста' },
      { id: 'industries', path: '/industries', label: 'Отрасли' },
      { id: 'mice', path: '/mice', label: 'MICE-экосистема BRIDGYX' },
      { id: 'faq', path: '/faq', label: 'Часто задаваемые вопросы' },
    ],
    footDesk: 'Контактная служба',
    footPhone: 'ТЕЛЕФОН',
    footEmail: 'ЭЛ. ПОЧТА',
    footAddress: 'АДРЕС',
    footCopyright: '© 2026 BRIDGYX Private Limited. Все права защищены.',
    privacyPolicy: 'Политика конфиденциальности',
    termsOfEngagement: 'Условия обслуживания',
    contact: 'Контакты',
    hqBadge: 'ШТАБ-КВАРТИРА В БАНГАЛОРЕ',
  },
  zh: {
    footDesc:
      '印度领先的商业开发与实地代理机构。在您的品牌名义下开展工作，运用成熟的本地销售网络打造实绩。',
    commitmentTitle: '我们的回复承诺',
    commitmentQuote: '"我们会在一个工作日内回复。"',
    footChannel: '官方渠道',
    navigationTitle: '导航菜单',
    quickLinks: [
      { id: 'overview', path: '/', label: '核心枢纽' },
      { id: 'why-representation', path: '/why-representation', label: '为什么实地代办代理至关重要' },
      { id: 'programs', path: '/programs', label: '商业准入和增长计划' },
      { id: 'industries', path: '/industries', label: '重点行业' },
      { id: 'mice', path: '/mice', label: 'BRIDGYX MICE 商业会展生态' },
      { id: 'faq', path: '/faq', label: '常见问题答疑' },
    ],
    footDesk: '高管商务对接窗口',
    footPhone: '联系电话',
    footEmail: '电子邮件',
    footAddress: '实体地址',
    footCopyright: '© 2026 BRIDGYX Private Limited. 保留所有权利。',
    privacyPolicy: '隐私政策',
    termsOfEngagement: '服务条款',
    contact: '联系我们',
    hqBadge: '班加罗尔总部',
  },
  ar: {
    footDesc:
      'الشركة الرائدة في تطوير الأعمال والتمثيل التجاري في الهند. نعمل تحت علامتك التجارية لتوسيع نطاق التوزيع والمبيعات.',
    commitmentTitle: 'التزامنا بالرد',
    commitmentQuote: '"نرد خلال يوم عمل واحد."',
    footChannel: 'القنوات الرسمية',
    navigationTitle: 'التنقل في الموقع',
    quickLinks: [
      { id: 'overview', path: '/', label: 'مركز الرئيسي' },
      { id: 'why-representation', path: '/why-representation', label: 'لماذا التمثيل ضروري' },
      { id: 'programs', path: '/programs', label: 'برامج النمو التجاري في الهند' },
      { id: 'industries', path: '/industries', label: 'القطاعات' },
      { id: 'mice', path: '/mice', label: 'منظومة MICE للنمو التجاري من BRIDGYX' },
      { id: 'faq', path: '/faq', label: 'الأسئلة الشائعة' },
    ],
    footDesk: 'مكتب الاتصال المباشر',
    footPhone: 'رقم الهاتف',
    footEmail: 'البريد الإلكتروني',
    footAddress: 'العنوان الفعلي',
    footCopyright: '© 2026 BRIDGYX Private Limited. جميع الحقوق محفوظة.',
    privacyPolicy: 'سياسة الخصوصية',
    termsOfEngagement: 'شروط الخدمة',
    contact: 'اتصل بنا',
    hqBadge: 'المقر الرئيسي في بنغالور',
  },
};

export function getFooterTranslations(language: LanguageCode): FooterTranslations {
  return footerTranslations[language] || footerTranslations.en;
}
