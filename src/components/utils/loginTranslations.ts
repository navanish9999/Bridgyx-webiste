import type { LanguageCode } from '../../translations';

export interface LoginTranslations {
  eyebrow: string;
  title: string;
  subtitle: string;
  usernameLabel: string;
  usernamePlaceholder: string;
  passwordLabel: string;
  passwordPlaceholder: string;
  submitBtn: string;
  invalidError: string;
  securityNote: string;
  signedInEyebrow: string;
  adminBadge: string;
  customerBadge: string;
  signedInAs: string;
  adminTitle: string;
  adminDesc: string;
  adminHighlights: string[];
  customerTitle: string;
  customerDesc: string;
  customerHighlights: string[];
  btnGoHome: string;
  btnPrograms: string;
  btnContactDesk: string;
  btnLogout: string;
}

export const loginTranslations: Record<LanguageCode, LoginTranslations> = {
  en: {
    eyebrow: 'EXECUTIVE PARTNER DESK',
    title: 'BRIDGYX Portal Login',
    subtitle:
      'Sign in with your assigned username and password to access executive market-entry operations.',
    usernameLabel: 'Username',
    usernamePlaceholder: 'Enter your username',
    passwordLabel: 'Password',
    passwordPlaceholder: 'Enter your password',
    submitBtn: 'Sign In to Portal',
    invalidError: 'Invalid username or password. Please verify your credentials and try again.',
    securityNote: 'Protected BRIDGYX Commercial Representation Portal',
    signedInEyebrow: 'ACTIVE SESSION',
    adminBadge: 'Administrator',
    customerBadge: 'Customer',
    signedInAs: 'Signed in as',
    adminTitle: 'Client Operations Hub',
    adminDesc:
      'Manage customer accounts, engagement milestones, and distribution progress across your India market-entry portfolio.',
    adminHighlights: [
      'Full visibility across Market Access and Growth Partner mandates',
      'Direct coordination with international distributor outreach pipelines',
      'Administrative oversight for on-ground Bengaluru representation workflows',
    ],
    customerTitle: 'Client Representation Portal',
    customerDesc:
      'Your BRIDGYX customer session is active. Explore active expansion programs, industry tracks, or connect directly with your India desk.',
    customerHighlights: [
      'Dedicated 12-month India market validation and buyer engagement tracking',
      'Direct access to your assigned BRIDGYX commercial representation desk',
      'Explore sector-specific compliance and distribution roadmaps',
    ],
    btnGoHome: 'Go to Home Hub',
    btnPrograms: 'View Growth Programs',
    btnContactDesk: 'Connect with Desk',
    btnLogout: 'Sign Out',
  },
  es: {
    eyebrow: 'MESA DE SOCIOS EJECUTIVOS',
    title: 'Acceso al Portal BRIDGYX',
    subtitle:
      'Inicie sesión con su usuario y contraseña asignados para acceder a las operaciones ejecutivas.',
    usernameLabel: 'Usuario',
    usernamePlaceholder: 'Ingrese su usuario',
    passwordLabel: 'Contraseña',
    passwordPlaceholder: 'Ingrese su contraseña',
    submitBtn: 'Iniciar Sesión',
    invalidError: 'Usuario o contraseña inválidos. Verifique sus credenciales e intente nuevamente.',
    securityNote: 'Portal Protegido de Representación Comercial BRIDGYX',
    signedInEyebrow: 'SESIÓN ACTIVA',
    adminBadge: 'Administrador',
    customerBadge: 'Cliente',
    signedInAs: 'Conectado como',
    adminTitle: 'Centro de Operaciones de Clientes',
    adminDesc:
      'Gestione cuentas de clientes, hitos comerciales y avances de distribución en India.',
    adminHighlights: [
      'Visibilidad completa sobre mandatos Market Access y Growth Partner',
      'Coordinación directa con canales de distribuidores internacionales',
      'Supervisión administrativa de flujos de representación en India',
    ],
    customerTitle: 'Portal de Representación del Cliente',
    customerDesc:
      'Su sesión de cliente BRIDGYX está activa. Explore programas de expansión o contacte directamente con nuestro equipo.',
    customerHighlights: [
      'Seguimiento dedicado de validación de mercado y compradores en India',
      'Acceso directo a su mesa de representación comercial BRIDGYX',
      'Hojas de ruta sectoriales de cumplimiento y distribución',
    ],
    btnGoHome: 'Ir al Inicio',
    btnPrograms: 'Ver Programas',
    btnContactDesk: 'Contactar Mesa',
    btnLogout: 'Cerrar Sesión',
  },
  fr: {
    eyebrow: 'BUREAU DES PARTENAIRES EXÉCUTIFS',
    title: 'Connexion Portail BRIDGYX',
    subtitle:
      'Connectez-vous avec votre identifiant et mot de passe attribués pour accéder aux opérations exécutives.',
    usernameLabel: "Nom d'utilisateur",
    usernamePlaceholder: "Entrez votre nom d'utilisateur",
    passwordLabel: 'Mot de passe',
    passwordPlaceholder: 'Entrez votre mot de passe',
    submitBtn: 'Se Connecter',
    invalidError: 'Identifiant ou mot de passe invalide. Veuillez vérifier vos informations.',
    securityNote: 'Portail Sécurisé de Représentation Commerciale BRIDGYX',
    signedInEyebrow: 'SESSION ACTIVE',
    adminBadge: 'Administrateur',
    customerBadge: 'Client',
    signedInAs: 'Connecté en tant que',
    adminTitle: 'Centre des Opérations Clients',
    adminDesc:
      'Gérez les comptes clients, les jalons commerciaux et la progression de la distribution en Inde.',
    adminHighlights: [
      'Visibilité complète sur les mandats Market Access et Growth Partner',
      'Coordination directe des pipelines de distributeurs internationaux',
      'Supervision administrative des opérations locales à Bengaluru',
    ],
    customerTitle: 'Portail de Représentation Client',
    customerDesc:
      'Votre session client BRIDGYX est active. Consultez nos programmes ou contactez directement notre bureau en Inde.',
    customerHighlights: [
      'Suivi dédié de validation du marché indien et des acheteurs B2B',
      'Accès direct à votre équipe de représentation commerciale BRIDGYX',
      'Feuilles de route réglementaires et de distribution par secteur',
    ],
    btnGoHome: "Aller à l'Accueil",
    btnPrograms: 'Voir les Programmes',
    btnContactDesk: 'Contacter le Bureau',
    btnLogout: 'Déconnexion',
  },
  de: {
    eyebrow: 'EXECUTIVE PARTNER-DESK',
    title: 'BRIDGYX Portal-Anmeldung',
    subtitle:
      'Melden Sie sich mit Ihrem zugewiesenen Benutzernamen und Passwort für das Executive-Portal an.',
    usernameLabel: 'Benutzername',
    usernamePlaceholder: 'Benutzername eingeben',
    passwordLabel: 'Passwort',
    passwordPlaceholder: 'Passwort eingeben',
    submitBtn: 'Anmelden',
    invalidError: 'Ungültiger Benutzername oder Passwort. Bitte überprüfen Sie Ihre Zugangsdaten.',
    securityNote: 'Geschütztes BRIDGYX Handelsvertretungsportal',
    signedInEyebrow: 'AKTIVE SITZUNG',
    adminBadge: 'Administrator',
    customerBadge: 'Kunde',
    signedInAs: 'Angemeldet als',
    adminTitle: 'Kundenbetriebs-Hub',
    adminDesc:
      'Verwalten Sie Kundenkonten, Meilensteine und Distributionsfortschritte in Ihrem Indien-Portfolio.',
    adminHighlights: [
      'Vollständige Übersicht über Market-Access- und Growth-Partner-Mandate',
      'Direkte Koordination internationaler Distributoren-Pipelines',
      'Administrative Steuerung der Vertretungsprozesse in Bengaluru',
    ],
    customerTitle: 'Kundenvertretungsportal',
    customerDesc:
      'Ihre BRIDGYX Kundensitzung ist aktiv. Entdecken Sie Programme oder kontaktieren Sie direkt unseren India Desk.',
    customerHighlights: [
      'Begleitung Ihrer 12-monatigen Marktvalidierung und Käuferakquise in Indien',
      'Direkter Zugang zu Ihrem BRIDGYX Vertretungsteam vor Ort',
      'Branchenspezifische Compliance- und Distributions-Roadmaps',
    ],
    btnGoHome: 'Zur Startseite',
    btnPrograms: 'Wachstumsprogramme',
    btnContactDesk: 'Desk Kontaktieren',
    btnLogout: 'Abmelden',
  },
  ko: {
    eyebrow: '이그제큐티브 파트너 데스크',
    title: 'BRIDGYX 포털 로그인',
    subtitle: '부여된 사용자 아이디와 비밀번호를 입력하여 비즈니스 포털에 로그인하세요.',
    usernameLabel: '사용자 아이디',
    usernamePlaceholder: '사용자 아이디를 입력하세요',
    passwordLabel: '비밀번호',
    passwordPlaceholder: '비밀번호를 입력하세요',
    submitBtn: '로그인',
    invalidError: '사용자 아이디 또는 비밀번호가 올바르지 않습니다. 다시 확인해 주세요.',
    securityNote: 'BRIDGYX 보안 비즈니스 대표 포털',
    signedInEyebrow: '활성 세션',
    adminBadge: '관리자',
    customerBadge: '고객',
    signedInAs: '로그인 계정',
    adminTitle: '클라이언트 운영 허브',
    adminDesc: '인도 시장 진출 포트폴리오 전반의 고객 계정, 마일스톤 및 유통 진행 상황을 관리하세요.',
    adminHighlights: [
      'Market Access 및 Growth Partner 프로그램 전체 관리',
      '글로벌 유통사 발굴 파이프라인 직접 조율',
      '벵갈루루 현지 대표단 운영 총괄 모니터링',
    ],
    customerTitle: '고객 전담 대표 포털',
    customerDesc: 'BRIDGYX 고객 세션이 활성화되었습니다. 성장 프로그램을 확인하거나 전담 데스크에 문의하세요.',
    customerHighlights: [
      '12개월 인도 시장 검증 및 바이어 미팅 전담 추적',
      '지정된 BRIDGYX 상업 대표 데스크 직접 연결',
      '산업별 인허가 및 유통 로드맵 지원',
    ],
    btnGoHome: '홈 허브로 이동',
    btnPrograms: '성장 프로그램 보기',
    btnContactDesk: '데스크 문의',
    btnLogout: '로그아웃',
  },
  ja: {
    eyebrow: 'エグゼクティブ・パートナーデスク',
    title: 'BRIDGYX ポータルログイン',
    subtitle: '割り当てられたユーザー名とパスワードでビジネスオペレーションへログインしてください。',
    usernameLabel: 'ユーザー名',
    usernamePlaceholder: 'ユーザー名を入力',
    passwordLabel: 'パスワード',
    passwordPlaceholder: 'パスワードを入力',
    submitBtn: 'サインイン',
    invalidError: 'ユーザー名またはパスワードが正しくありません。再度ご確認ください。',
    securityNote: 'BRIDGYX 保護された商取引代表ポータル',
    signedInEyebrow: 'アクティブセッション',
    adminBadge: '管理者',
    customerBadge: '顧客',
    signedInAs: 'ログイン中',
    adminTitle: 'クライアント運用ハブ',
    adminDesc: 'インド市場参入ポートフォリオ全体の顧客アカウント、マイルストーン、流通進捗を管理します。',
    adminHighlights: [
      'Market Access / Growth Partner 全案件の統括管理',
      '国際ディストリビューター開拓パイプラインの直接連携',
      'バンガロール現地代表オペレーションの管理監督',
    ],
    customerTitle: 'クライアント専用ポータル',
    customerDesc: 'BRIDGYX クライアントセッションが有効です。プログラムの確認や現地デスクへの連絡が可能です。',
    customerHighlights: [
      '12ヶ月間のインド市場検証およびバイヤー折衝の専任サポート',
      '担当 BRIDGYX コマーシャルデスクへの直接アクセス',
      '業界別の規制対応・流通ロードマップの確認',
    ],
    btnGoHome: 'ホームハブへ',
    btnPrograms: '成長プログラムを見る',
    btnContactDesk: 'デスクへ連絡',
    btnLogout: 'ログアウト',
  },
  ru: {
    eyebrow: 'ПАРТНЁРСКИЙ ИСПОЛНИТЕЛЬНЫЙ ОФИС',
    title: 'Вход в портал BRIDGYX',
    subtitle: 'Введите выданные имя пользователя и пароль для входа в рабочий портал.',
    usernameLabel: 'Имя пользователя',
    usernamePlaceholder: 'Введите имя пользователя',
    passwordLabel: 'Пароль',
    passwordPlaceholder: 'Введите пароль',
    submitBtn: 'Войти в портал',
    invalidError: 'Неверное имя пользователя или пароль. Проверьте данные и повторите попытку.',
    securityNote: 'Защищённый коммерческий портал BRIDGYX',
    signedInEyebrow: 'АКТИВНАЯ СЕССИЯ',
    adminBadge: 'Администратор',
    customerBadge: 'Клиент',
    signedInAs: 'Вы вошли как',
    adminTitle: 'Центр управления клиентами',
    adminDesc:
      'Управляйте клиентскими аккаунтами, коммерческими этапами и дистрибуцией на рынке Индии.',
    adminHighlights: [
      'Полный обзор программ Market Access и Growth Partner',
      'Координация международных сетей дистрибьюторов',
      'Административный контроль представительства в Бангалоре',
    ],
    customerTitle: 'Клиентский портал представительства',
    customerDesc:
      'Ваша клиентская сессия BRIDGYX активна. Изучите программы роста или свяжитесь напрямую с офисом в Индии.',
    customerHighlights: [
      'Сопровождение 12-месячной валидации рынка и работы с покупателями в Индии',
      'Прямой доступ к закреплённому коммерческому отделу BRIDGYX',
      'Отраслевые дорожные карты сертификации и дистрибуции',
    ],
    btnGoHome: 'На главную',
    btnPrograms: 'Программы роста',
    btnContactDesk: 'Связаться с офисом',
    btnLogout: 'Выйти',
  },
  zh: {
    eyebrow: '高管与合作伙伴门户',
    title: 'BRIDGYX 门户登录',
    subtitle: '请使用分配给您的用户名和密码登录，进入商务代表工作台。',
    usernameLabel: '用户名',
    usernamePlaceholder: '请输入用户名',
    passwordLabel: '密码',
    passwordPlaceholder: '请输入密码',
    submitBtn: '登录门户',
    invalidError: '用户名或密码无效，请核对您的凭据后重试。',
    securityNote: '受保护的 BRIDGYX 商业代表门户',
    signedInEyebrow: '当前会话',
    adminBadge: '管理员',
    customerBadge: '客户',
    signedInAs: '当前登录账号',
    adminTitle: '客户运营中心',
    adminDesc: '统一管理印度市场准入项目中的客户账户、关键里程碑及分销推进进度。',
    adminHighlights: [
      '全面查看 Market Access 与 Growth Partner 项目进展',
      '直接统筹国际分销商拓展与商务对接流程',
      '监督班加罗尔本地商务代表执行与合规工作流',
    ],
    customerTitle: '客户代表专属门户',
    customerDesc: '您的 BRIDGYX 客户会话已开启，可查看增长计划或直接联系您的印度专属团队。',
    customerHighlights: [
      '12 个月印度市场验证与买家对接专属跟进',
      '直连您的 BRIDGYX 专属商业代表团队',
      '查看各行业合规准入与分销渠道路线图',
    ],
    btnGoHome: '返回首页',
    btnPrograms: '查看增长计划',
    btnContactDesk: '联系代表处',
    btnLogout: '退出登录',
  },
  ar: {
    eyebrow: 'مكتب الشركاء التنفيذي',
    title: 'تسجيل الدخول إلى بوابة BRIDGYX',
    subtitle: 'قم بتسجيل الدخول باستخدام اسم المستخدم وكلمة المرور المخصصين للوصول إلى البوابة.',
    usernameLabel: 'اسم المستخدم',
    usernamePlaceholder: 'أدخل اسم المستخدم',
    passwordLabel: 'كلمة المرور',
    passwordPlaceholder: 'أدخل كلمة المرور',
    submitBtn: 'تسجيل الدخول',
    invalidError: 'اسم المستخدم أو كلمة المرور غير صحيحة. يرجى التحقق والمحاولة مرة أخرى.',
    securityNote: 'بوابة التمثيل التجاري المحمية من BRIDGYX',
    signedInEyebrow: 'جلسة نشطة',
    adminBadge: 'مشرف',
    customerBadge: 'عميل',
    signedInAs: 'تم تسجيل الدخول باسم',
    adminTitle: 'مركز عمليات العملاء',
    adminDesc: 'إدارة حسابات العملاء والمراحل التجارية وتقدم التوزيع عبر السوق الهندي.',
    adminHighlights: [
      'رؤية شاملة لبرامج Market Access و Growth Partner',
      'تنسيق مباشر مع شبكات الموزعين الدوليين',
      'إشراف إداري على عمليات التمثيل الميداني في بنغالورو',
    ],
    customerTitle: 'بوابة تمثيل العملاء',
    customerDesc:
      'جلستك كعميل لدى BRIDGYX نشطة الآن. استكشف برامج النمو أو تواصل مباشرة مع مكتبنا في الهند.',
    customerHighlights: [
      'متابعة مخصصة للتحقق من السوق الهندي والتواصل مع المشترين لمدة 12 شهراً',
      'وصول مباشر إلى مكتب التمثيل التجاري الخاص بك',
      'خرائط طريق الامتثال والتوزيع حسب القطاع',
    ],
    btnGoHome: 'الذهاب للرئيسية',
    btnPrograms: 'عرض البرامج',
    btnContactDesk: 'تواصل مع المكتب',
    btnLogout: 'تسجيل الخروج',
  },
};

export function getLoginTranslations(language: LanguageCode): LoginTranslations {
  return loginTranslations[language] || loginTranslations.en;
}
