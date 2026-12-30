import type { LanguageCode } from '../../translations';

export interface NavItemConfig {
  id: string;
  path: string;
  key: keyof HeaderTranslations['nav'];
}

export interface HeaderTranslations {
  nav: {
    home: string;
    representation: string;
    programs: string;
    industries: string;
    mice: string;
    faq: string;
  };
  btnContact: string;
  btnLogin: string;
  btnSignOut: string;
}

export const HEADER_NAV_ITEMS: NavItemConfig[] = [
  { id: 'overview', path: '/', key: 'home' },
  { id: 'why-representation', path: '/why-representation', key: 'representation' },
  { id: 'programs', path: '/programs', key: 'programs' },
  { id: 'industries', path: '/industries', key: 'industries' },
  { id: 'mice', path: '/mice', key: 'mice' },
  { id: 'faq', path: '/faq', key: 'faq' },
];

export const headerTranslations: Record<LanguageCode, HeaderTranslations> = {
  en: {
    nav: {
      home: 'Home Hub',
      representation: 'Market Representation',
      programs: 'Growth Programs',
      industries: 'Industries',
      mice: 'MICE Ecosystem',
      faq: 'FAQ',
    },
    btnContact: 'Contact Us',
    btnLogin: 'Login',
    btnSignOut: 'Sign Out',
  },
  es: {
    nav: {
      home: 'CENTRO DE\nINICIO',
      representation: 'REPRESENTACIÓN\nDE MERCADO',
      programs: 'PROGRAMAS DE\nCRECIMIENTO',
      industries: 'INDUSTRIAS',
      mice: 'ECOSISTEMA\nMICE',
      faq: 'PREGUNTAS\nFRECUENTES',
    },
    btnContact: 'Contáctenos',
    btnLogin: 'Acceder',
    btnSignOut: 'Salir',
  },
  fr: {
    nav: {
      home: 'Accueil Hub',
      representation: 'Représentation Marché',
      programs: 'Programmes de Croissance',
      industries: 'Industries',
      mice: 'Écosystème MICE',
      faq: 'FAQ',
    },
    btnContact: 'Contactez-nous',
    btnLogin: 'Connexion',
    btnSignOut: 'Déconnexion',
  },
  de: {
    nav: {
      home: 'Startseite Hub',
      representation: 'Marktvertretung',
      programs: 'Wachstumsprogramme',
      industries: 'Branchen',
      mice: 'MICE-Ökosystem',
      faq: 'FAQ',
    },
    btnContact: 'Kontakt',
    btnLogin: 'Anmelden',
    btnSignOut: 'Abmelden',
  },
  ko: {
    nav: {
      home: '홈 허브',
      representation: '시장 대리',
      programs: '성장 프로그램',
      industries: '산업 분야',
      mice: 'MICE 에코시스템',
      faq: '자주 묻는 질문',
    },
    btnContact: '문의하기',
    btnLogin: '로그인',
    btnSignOut: '로그아웃',
  },
  ja: {
    nav: {
      home: 'ホームハブ',
      representation: '市場代表・進出支援',
      programs: 'グロースプログラム',
      industries: '対象産業',
      mice: 'MICEエコシステム',
      faq: 'よくある質問',
    },
    btnContact: 'お問い合わせ',
    btnLogin: 'ログイン',
    btnSignOut: 'ログアウト',
  },
  ru: {
    nav: {
      home: 'Главный хаб',
      representation: 'Представительство',
      programs: 'Программы роста',
      industries: 'Отрасли',
      mice: 'Экосистема MICE',
      faq: 'FAQ',
    },
    btnContact: 'Связаться',
    btnLogin: 'Войти',
    btnSignOut: 'Выйти',
  },
  zh: {
    nav: {
      home: '核心枢纽',
      representation: '市场代理解析',
      programs: '业务增长计划',
      industries: '重点行业',
      mice: 'MICE 会展生态',
      faq: '常见问题',
    },
    btnContact: '联系我们',
    btnLogin: '登录',
    btnSignOut: '退出',
  },
  ar: {
    nav: {
      home: 'مركز الرئيسي',
      representation: 'تمثيل السوق',
      programs: 'برامج النمو',
      industries: 'القطاعات',
      mice: 'منظومة MICE',
      faq: 'الأسئلة الشائعة',
    },
    btnContact: 'اتصل بنا',
    btnLogin: 'تسجيل الدخول',
    btnSignOut: 'تسجيل الخروج',
  },
};

export function getHeaderTranslations(language: LanguageCode): HeaderTranslations {
  return headerTranslations[language] || headerTranslations.en;
}
