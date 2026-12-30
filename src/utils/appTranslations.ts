import type { LanguageCode } from '../translations';

export interface AppTranslations {
  footDesk: string;
  contactTitle: string;
  contactDesc: string;
  contactEmailLabel: string;
  contactEmailSub: string;
  contactPhoneLabel: string;
  contactPhoneSub: string;
  contactHeadquartersLabel: string;
  responseCommitmentQuote: string;
}

export const appTranslations: Record<LanguageCode, AppTranslations> = {
  en: {
    footDesk: 'Direct Contact Desk',
    contactTitle: 'Connect with BRIDGYX',
    contactDesc:
      'Please direct your corporate inquiry to our senior business development desk. We maintain strict compliance and absolute confidentiality with all partner proposals.',
    contactEmailLabel: 'CONFIDENTIAL EMAIL',
    contactEmailSub: 'Submit portfolio sheets, regulatory parameters, or scheduling options.',
    contactPhoneLabel: 'DIRECT PHONE & WHATSAPP',
    contactPhoneSub: 'Chat with a senior business development director in real time.',
    contactHeadquartersLabel: 'REGIONAL HEADQUARTERS',
    responseCommitmentQuote: '"We respond within one business day."',
  },
  es: {
    footDesk: 'Mesa de Contacto Directo',
    contactTitle: 'Conéctese con BRIDGYX',
    contactDesc:
      'Dirija su consulta corporativa a nuestra mesa de desarrollo de negocios. Mantenemos estricto cumplimiento y absoluta confidencialidad.',
    contactEmailLabel: 'CORREO CONFIDENCIAL',
    contactEmailSub: 'Envíe su cartera, parámetros regulatorios o propuestas de agenda.',
    contactPhoneLabel: 'TELÉFONO DIRECTO Y WHATSAPP',
    contactPhoneSub: 'Hable con un director de desarrollo de negocios en tiempo real.',
    contactHeadquartersLabel: 'OFICINA REGIONAL',
    responseCommitmentQuote: '"Respondemos dentro de un día hábil."',
  },
  fr: {
    footDesk: 'Bureau de Contact Direct',
    contactTitle: 'Contacter BRIDGYX',
    contactDesc:
      "Veuillez adresser vos demandes d'entreprise à notre bureau de développement. Nous garantissons une confidentialité absolue.",
    contactEmailLabel: 'E-MAIL CONFIDENTIEL',
    contactEmailSub: 'Envoyez votre portefeuille, vos paramètres réglementaires ou vos propositions.',
    contactPhoneLabel: 'LIGNE DIRECTE ET WHATSAPP',
    contactPhoneSub: 'Discutez en temps réel avec un responsable du développement commercial.',
    contactHeadquartersLabel: 'SIÈGE RÉGIONAL',
    responseCommitmentQuote: '"Nous répondons sous un jour ouvrable."',
  },
  de: {
    footDesk: 'Direktkontakt',
    contactTitle: 'Kontakt mit BRIDGYX',
    contactDesc:
      'Richten Sie Ihre Anfrage an unser Team. Wir garantieren absolute Vertraulichkeit und Einhaltung aller Vorgaben.',
    contactEmailLabel: 'VERTRAULICHE E-MAIL',
    contactEmailSub:
      'Senden Sie uns Portfolio-Unterlagen, regulatorische Parameter oder Terminvorschläge.',
    contactPhoneLabel: 'DIREKTTELEFON & WHATSAPP',
    contactPhoneSub: 'Sprechen Sie direkt mit einem Mitglied der Geschäftsführung.',
    contactHeadquartersLabel: 'REGIONALE ZENTRALE',
    responseCommitmentQuote: '"Wir antworten innerhalb eines Werktages."',
  },
  ko: {
    footDesk: '상담 및 다이렉트 데스크',
    contactTitle: 'BRIDGYX와 연결하기',
    contactDesc:
      '당사의 비즈니스 개발 데스크로 직접 상담을 요청해 주십시오. 모든 파트너 제안에 대해 철저한 보안 및 기밀 유지를 약속드립니다.',
    contactEmailLabel: '비즈니스 제안서 전용 이메일',
    contactEmailSub: '귀사의 회사 소개서, 인허가 조건, 미팅 가능 시간 등을 보내주십시오.',
    contactPhoneLabel: '카카오톡 및 실시간 왓츠앱 문의',
    contactPhoneSub: '현지 임원급 사업 개발 이사와 실시간 즉시 상담이 가능합니다.',
    contactHeadquartersLabel: '아시아/인도 통합 본부',
    responseCommitmentQuote: '"영업일 기준 1일 이내에 답변드립니다."',
  },
  ja: {
    footDesk: '代表・ビジネス相談窓口',
    contactTitle: 'BRIDGYXと接続する',
    contactDesc:
      '当社のビジネス開発窓口へ直接ご相談ください。すべてのパートナー提案および戦略情報について、極めて厳格な機密保持を約束します。',
    contactEmailLabel: '事業提言・公式ご相談窓口（Eメール）',
    contactEmailSub: '貴社製品カタログ、クリアランス等の前提情報、希望面談時間などをお寄せください。',
    contactPhoneLabel: '実時間チャット・直通WhatsApp',
    contactPhoneSub: '現地の事業開発役員とダイレクトにチャット商談が可能です。',
    contactHeadquartersLabel: 'アジア統合・インド統括本社',
    responseCommitmentQuote: '"営業日1日以内に返信いたします。"',
  },
  ru: {
    footDesk: 'Контактная служба',
    contactTitle: 'Связаться с BRIDGYX',
    contactDesc:
      'Пожалуйста, направьте ваш запрос в наш отдел развития. Мы гарантируем абсолютную конфиденциальность и соответствие всем стандартам.',
    contactEmailLabel: 'КОНФИДЕНЦИАЛЬНАЯ ПОЧТА',
    contactEmailSub:
      'Направьте нам портфолио продукции, регуляторные параметры или предложение по графику встреч.',
    contactPhoneLabel: 'ПРЯМАЯ СВЯЗЬ И WHATSAPP',
    contactPhoneSub: 'Свяжитесь с директором по развитию бизнеса в реальном времени.',
    contactHeadquartersLabel: 'РЕГИОНАЛЬНАЯ ШТАБ-КВАРТИРА',
    responseCommitmentQuote: '"Мы отвечаем в течение одного рабочего дня."',
  },
  zh: {
    footDesk: '高管商务对接窗口',
    contactTitle: '与 BRIDGYX 建立联系',
    contactDesc:
      '请将您的商业提案或咨询发送至我们的业务开发团队。我们对所有合作伙伴的战略信息均严格遵守保密协议。',
    contactEmailLabel: '官方提案机密邮箱',
    contactEmailSub: '发送您的公司介绍、资质合规条件、面谈期望时间等关键信息。',
    contactPhoneLabel: '即时通讯直联 WhatsApp',
    contactPhoneSub: '可直接与印度当地的业务开发董事会成员开展实时洽谈沟通。',
    contactHeadquartersLabel: '亚太/印度综合总部',
    responseCommitmentQuote: '"我们会在一个工作日内回复。"',
  },
  ar: {
    footDesk: 'مكتب الاتصال المباشر',
    contactTitle: 'اتصل بـ BRIDGYX',
    contactDesc:
      'الرجاء توجيه استفسارك التجاري إلى مكتب تطوير الأعمال الخاص بنا. نلتزم بالسرية المطلقة واتفاقيات عدم الإفشاء لجميع المقترحات.',
    contactEmailLabel: 'البريد الإلكتروني الرسمي والسرّي للمقترحات',
    contactEmailSub: 'أرسل ملف تعريف شركتك، والامتثال التنظيمي، والأوقات المفضلة للاجتماع.',
    contactPhoneLabel: 'محادثة مباشرة عبر WhatsApp',
    contactPhoneSub: 'يمكنك التحدث مباشرة مع أعضاء مجلس الإدارة التنفيذيين لتطوير الأعمال في الهند.',
    contactHeadquartersLabel: 'المقر الإقليمي للهند وآسيا',
    responseCommitmentQuote: '"نرد خلال يوم عمل واحد."',
  },
};

export function getAppTranslations(language: LanguageCode): AppTranslations {
  return appTranslations[language] || appTranslations.en;
}
