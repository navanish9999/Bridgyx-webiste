import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { HelpCircle, ChevronDown, ChevronUp, MessageSquare } from 'lucide-react';
import { useLanguage } from '../LanguageContext';

interface FAQSectionProps {
  onContactClick: () => void;
}

interface LocalizedFAQItem {
  id: string;
  question: string;
  answer: string;
  category: 'general' | 'programs' | 'mice';
}

const getLocalizedFAQs = (lang: string): LocalizedFAQItem[] => {
  const data: Record<string, LocalizedFAQItem[]> = {
    en: [
      {
        id: 'faq-1',
        question: 'How does BRIDGYX differ from a traditional business consulting firm?',
        answer: 'Traditional consultants deliver reports, slide decks, and recommendations, then step away. BRIDGYX operates as your dedicated on-ground execution force. We represent your company, open doors using our established network, manage daily follow-ups, and negotiate commercial contracts. We measure our success entirely by your commercial growth and realized sales in India.',
        category: 'general'
      },
      {
        id: 'faq-2',
        question: 'Why is standard market entry via local distributors often unsuccessful in India?',
        answer: 'Distributors represent dozens of brands and prioritize what is easiest to sell today. They do not invest in your brand building, nor do they proactively solve regulatory, marketing, or complex positioning challenges. With BRIDGYX as your local partner, you have an independent, strategic advocate managing those distributors and directly developing relationships with key accounts to safeguard your long-term success.',
        category: 'general'
      },
      {
        id: 'faq-3',
        question: 'Who will actually represent our brand in India?',
        answer: "Under our Growth Partner Program, you receive a dedicated, experienced business development professional in India who operates as an integrated extension of your internal team. They are backed by BRIDGYX's senior management, industry relations, and administrative infrastructure, giving you instant, premium corporate capability from day one.",
        category: 'programs'
      },
      {
        id: 'faq-4',
        question: 'What is the commitment term for the Growth Partner Program?',
        answer: 'Our Growth Partner Program operates on a 12-month cycle. India is a relationship-driven market where sustainable commercial momentum takes time to build. A 12-month horizon ensures we can establish trust, complete necessary regulatory positioning, secure initial partners, and build a recurring commercial stream.',
        category: 'programs'
      },
      {
        id: 'faq-5',
        question: 'How does BRIDGYX leverage the MICE Ecosystem to accelerate commercial sales?',
        answer: 'We view Meetings, Incentives, Conferences, and Exhibitions (MICE) not merely as events, but as high-conversion commercial channels. We design curated hosted-buyer missions, targeted trade show pavillons, and executive forums to bring premium decision-makers together. Once the event concludes, our on-ground team takes immediate ownership of the follow-ups and commercial negotiations, converting temporary event interactions into permanent commercial accounts.',
        category: 'mice'
      },
      {
        id: 'faq-6',
        question: 'Which industries does BRIDGYX specialize in?',
        answer: 'We have built strong, active commercial pathways across Healthcare, Beauty & Personal Care, Advanced Manufacturing, Industrial Products, and B2B Technology/SaaS. Our relationships span Tier-1 distributors, hospital chains, retail conglomerates, manufacturing OEMs, and corporate technology buyers.',
        category: 'general'
      }
    ],
    es: [
      {
        id: 'faq-1',
        question: '¿En qué se diferencia BRIDGYX de una consultora de negocios tradicional?',
        answer: 'Los consultores tradicionales entregan informes, presentaciones y recomendaciones, y luego se retiran. BRIDGYX opera como su fuerza de ejecución dedicada sobre el terreno. Representamos a su empresa, abrimos puertas utilizando nuestra red establecida, gestionamos el seguimiento diario y negociamos contratos comerciales. Medimos nuestro éxito enteramente por su crecimiento comercial y ventas realizadas en la India.',
        category: 'general'
      },
      {
        id: 'faq-2',
        question: '¿Por qué el ingreso estándar al mercado a través de distribuidores locales suele fallar en la India?',
        answer: 'Los distribuidores representan docenas de marcas y priorizan lo que es más fácil de vender hoy. No invierten en la construcción de su marca, ni resuelven proactivamente desafíos regulatorios, de marketing o de posicionamiento complejos. Con BRIDGYX como su socio local, usted tiene un defensor independiente y estratégico que gestiona a esos distribuidores y desarrolla relaciones directas con cuentas clave para salvaguardar su éxito a largo plazo.',
        category: 'general'
      },
      {
        id: 'faq-3',
        question: '¿Quién representará realmente a nuestra marca en la India?',
        answer: 'Bajo nuestro Programa de Socios de Crecimiento, usted recibe un profesional experimentado y dedicado en desarrollo de negocios en la India que opera como una extensión integrada de su equipo interno. Están respaldados por la alta dirección, las relaciones industriales y la infraestructura administrativa de BRIDGYX, lo que le brinda una capacidad corporativa instantánea y de primer nivel desde el primer día.',
        category: 'programs'
      },
      {
        id: 'faq-4',
        question: '¿Cuál es el plazo de compromiso para el Programa de Socios de Crecimiento?',
        answer: 'Nuestro Programa de Socios de Crecimiento opera en un ciclo de 12 meses. La India es un mercado impulsado por las relaciones, donde el impulso comercial sostenible toma tiempo para construirse. Un horizonte de 12 meses garantiza que podamos establecer confianza, completar el posicionamiento regulatorio necesario, asegurar los socios iniciales y construir un flujo comercial recurrente.',
        category: 'programs'
      },
      {
        id: 'faq-5',
        question: '¿Cómo aprovecha BRIDGYX el ecosistema MICE para acelerar las ventas comerciales?',
        answer: 'Vemos las reuniones, incentivos, conferencias y exhibiciones (MICE) no simplemente como eventos, sino como canales comerciales de alta conversión. Diseñamos misiones de compradores alojados seleccionados, pabellones de ferias comerciales específicas y foros ejecutivos para reunir a los tomadores de decisiones de primer nivel. Una vez que concluye el evento, nuestro equipo en el terreno asume la propiedad inmediata de los seguimientos y negociaciones comerciales, convirtiendo las interacciones temporales del evento en cuentas comerciales de la India.',
        category: 'mice'
      },
      {
        id: 'faq-6',
        question: '¿En qué industrias se especializa BRIDGYX?',
        answer: 'Hemos construido caminos comerciales activos y fuertes en salud, belleza y cuidado personal, manufactura avanzada, productos industriales y tecnología B2B/SaaS. Nuestras relaciones abarcan distribuidores de primer nivel, cadenas de hospitales, conglomerados minoristas, OEM de fabricación y compradores de tecnología corporativa.',
        category: 'general'
      }
    ],
    fr: [
      {
        id: 'faq-1',
        question: 'En quoi BRIDGYX diffère-t-il d’un cabinet de conseil traditionnel ?',
        answer: "Les consultants traditionnels livrent des rapports et des recommandations, puis s'en vont. BRIDGYX opère comme votre force d'exécution dédiée sur le terrain. Nous représentons votre entreprise, ouvrons des portes grâce à notre réseau établi, gérons le suivi quotidien et négocions les contrats commerciaux. Nous mesurons notre succès uniquement à votre croissance commerciale et à vos ventes réelles en Inde.",
        category: 'general'
      },
      {
        id: 'faq-2',
        question: "Pourquoi l'entrée standard sur le marché via des distributeurs locaux échoue-t-elle souvent en Inde ?",
        answer: "Les distributeurs représentent des dizaines de marques et privilégient ce qui est le plus facile à vendre aujourd'hui. Ils n'investissent pas dans la construction de votre marque, et ne résolvent pas les défis réglementaires, marketing ou de positionnement. Avec BRIDGYX comme partenaire local, vous disposez d'un défenseur stratégique indépendant gérant ces distributeurs et développant des relations directes avec les comptes clés.",
        category: 'general'
      },
      {
        id: 'faq-3',
        question: 'Qui représentera réellement notre marque en Inde ?',
        answer: "Dans le cadre de notre programme de partenariat de croissance, vous bénéficiez d'un professionnel du développement commercial dédié et expérimenté en Inde, agissant comme une extension intégrée de votre équipe. Il est soutenu par la direction de BRIDGYX, ses relations industrielles et son infrastructure administrative, vous offrant une capacité opérationnelle immédiate.",
        category: 'programs'
      },
      {
        id: 'faq-4',
        question: 'Quelle est la durée d’engagement pour le programme de partenariat de croissance ?',
        answer: "Notre programme fonctionne sur un cycle de 12 mois. L'Inde est un marché relationnel où la dynamique commerciale prend du temps à s'installer. Un horizon de 12 mois permet d'établir la confiance, de finaliser le positionnement réglementaire, de sécuriser les premiers partenaires et de créer un flux récurrent.",
        category: 'programs'
      },
      {
        id: 'faq-5',
        question: 'Comment BRIDGYX s’appuie-t-il sur l’écosystème MICE pour accélérer les ventes ?',
        answer: "Nous considérons le MICE (Meetings, Incentives, Conferences, Exhibitions) non pas comme de simples événements, mais comme des canaux commerciaux à forte conversion. Nous organisons des missions d'acheteurs invités, des pavillons dédiés et des forums exécutifs pour réunir les décideurs clés. Après l'événement, notre équipe assure le suivi pour convertir ces contacts temporaires en comptes permanents.",
        category: 'mice'
      },
      {
        id: 'faq-6',
        question: 'Dans quels secteurs BRIDGYX se spécialise-t-il ?',
        answer: "Nous avons établi des canaux commerciaux solides dans la santé, la beauté et les soins personnels, la fabrication de pointe, les produits industriels et la technologie B2B/SaaS. Nos relations couvrent les distributeurs de premier plan, les chaînes d'hôpitaux, les conglomérats de vente au détail et les acheteurs industriels.",
        category: 'general'
      }
    ],
    de: [
      {
        id: 'faq-1',
        question: 'Wie unterscheidet sich BRIDGYX von einer traditionellen Unternehmensberatung?',
        answer: 'Traditionelle Berater liefern Berichte und Empfehlungen und ziehen sich dann zurück. BRIDGYX arbeitet als Ihre engagierte operative Kraft vor Ort. Wir vertreten Ihr Unternehmen, öffnen Türen über unser etabliertes Netzwerk, verwalten die tägliche Nachverfolgung und verhandeln Verträge. Wir messen unseren Erfolg ausschließlich an Ihrem kommerziellen Wachstum und den realisierten Umsätzen in Indien.',
        category: 'general'
      },
      {
        id: 'faq-2',
        question: 'Warum ist der Standard-Markteintritt über lokale Händler in Indien oft erfolglos?',
        answer: 'Händler vertreten Dutzende von Marken und priorisieren das, was sich heute am einfachsten verkaufen lässt. Sie investieren nicht in Ihren Markenaufbau und lösen regulatorische oder marketingtechnische Herausforderungen nicht proaktiv. Mit BRIDGYX als lokalem Partner haben Sie einen unabhängigen, strategischen Fürsprecher, der diese Händler steuert und Direktbeziehungen aufbaut.',
        category: 'general'
      },
      {
        id: 'faq-3',
        question: 'Wer wird unsere Marke tatsächlich in Indien vertreten?',
        answer: 'Im Rahmen unseres Wachstumspartner-Programms erhalten Sie einen engagierten, erfahrenen Geschäftsentwicklungsexperten in Indien, der als integrierte Erweiterung Ihres internen Teams agiert. Unterstützt durch das Senior-Management und die Infrastruktur von BRIDGYX erhalten Sie ab dem ersten Tag erstklassige Kapazitäten.',
        category: 'programs'
      },
      {
        id: 'faq-4',
        question: 'Wie lange ist die Vertragslaufzeit für das Wachstumspartner-Programm?',
        answer: 'Unser Wachstumspartner-Programm läuft in einem 12-Monats-Zyklus. Indien ist ein beziehungsorientierter Markt, in dem nachhaltiges Wachstum Zeit benötigt. Ein Horizont von 12 Monaten stellt sicher, dass wir Vertrauen aufbauen, die regulatorische Positionierung abschließen, erste Partner sichern und einen wiederkehrenden Strom aufbauen können.',
        category: 'programs'
      },
      {
        id: 'faq-5',
        question: 'Wie nutzt BRIDGYX das MICE-Ökosystem, um den Vertrieb zu beschleunigen?',
        answer: 'Wir betrachten MICE (Meetings, Incentives, Conferences, Exhibitions) nicht nur als Events, sondern als Vertriebskanäle mit hoher Konvertierung. Wir konzipieren gehostete Einkäufermissionen und Fachforen, um Top-Entscheider zusammenzubringen. Nach der Veranstaltung übernimmt unser Team vor Ort die Nachverfolgung, um Kontakte in dauerhafte Konten umzuwandeln.',
        category: 'mice'
      },
      {
        id: 'faq-6',
        question: 'Auf welche Branchen ist BRIDGYX spezialisiert?',
        answer: 'Wir haben starke Vertriebswege in den Bereichen Gesundheitswesen, Schönheit & Körperpflege, fortschrittliche Fertigung, Industrieprodukte und B2B-Technologie/SaaS aufgebaut. Unsere Beziehungen umfassen führende Distributoren, Krankenhausketten, Einzelhandelskonglomerate und Industrie-OEMs.',
        category: 'general'
      }
    ],
    ko: [
      {
        id: 'faq-1',
        question: 'BRIDGYX는 기존 비즈니스 컨설팅 회사와 어떻게 다릅니까?',
        answer: '기존 컨설턴트는 보고서, 슬라이드 자료, 권장 사항을 제공한 후 물러납니다. 반면 BRIDGYX는 현지에서 귀사의 전담 실행 부서로 활동합니다. 당사는 귀사를 대리하여 구축된 네트워크를 통해 문을 열고, 일일 후속 조치를 관리하며, 상업 계약을 협상합니다. 당사는 인도 현지에서의 실질적인 상업적 성장과 매출 실적만으로 성공을 측정합니다.',
        category: 'general'
      },
      {
        id: 'faq-2',
        question: '인도에서 현지 유통업체를 통한 표준 시장 진입이 종종 실패하는 이유는 무엇입니까?',
        answer: '일반 유통업체는 수십 개의 브랜드를 대리하며 오늘 당장 팔기 가장 쉬운 것에 집중합니다. 귀사의 브랜드 구축에 투자하지 않으며, 복잡한 인허가, 마케팅 또는 제품 포지셔닝 문제를 능동적으로 해결하지 않습니다. BRIDGYX가 현지 파트너가 되면, 이러한 유통업체들을 관리하고 핵심 고객사들과 직접 관계를 구축하여 장기적인 성공을 보호하는 독립적이고 전략적인 대변인을 갖게 됩니다.',
        category: 'general'
      },
      {
        id: 'faq-3',
        question: '인도에서 실제로 당사 브랜드를 대표하는 사람은 누구입니까?',
        answer: '당사의 성장 파트너 프로그램에 참여하시면, 내부 팀의 일원처럼 긴밀히 협력하는 인도 현지의 숙련되고 헌신적인 전담 사업 개발 전문가가 배정됩니다. 이들은 BRIDGYX의 임원진, 업계 네트워크 및 행정 인프라의 지원을 받아 첫날부터 높은 수준의 기업 운영 역량을 즉각 가동합니다.',
        category: 'programs'
      },
      {
        id: 'faq-4',
        question: '성장 파트너 프로그램의 약정 기간은 어떻게 됩니까?',
        answer: '성장 파트너 프로그램은 12개월 주기로 운영됩니다. 인도는 관계 중심의 시장으로, 지속 가능한 상업적 추진력을 구축하는 데 시간이 필요합니다. 12개월의 사업 기간을 통해 신뢰를 쌓고, 필요한 인허가 절차를 마치며, 초기 파트너를 확보하고 지속적인 상업적 매출 흐름을 공고히 할 수 있습니다.',
        category: 'programs'
      },
      {
        id: 'faq-5',
        question: 'BRIDGYX는 MICE 에코시스템을 어떻게 가동하여 판매 성과를 가속합니까?',
        answer: '당사는 MICE(회의, 포상관광, 컨퍼런스, 전시회)를 단순한 행사 기획이 아닌, 고효율 상업 채널로 정의합니다. 검증된 바이어 초청 미션, 타깃 공동 파빌리온 및 임원 포럼을 직접 기획하여 핵심 의사결정자들을 한자리에 모읍니다. 행사가 종료되면 온그라운드 전담 팀이 직접 밀착 후속 협상을 이어받아, 일회성 이벤트 연결을 지속적인 비즈니스 계약으로 전환합니다.',
        category: 'mice'
      },
      {
        id: 'faq-6',
        question: 'BRIDGYX가 전문으로 하는 산업 분야는 무엇입니까?',
        answer: '당사는 헬스케어, 뷰티 및 퍼스널 케어, 첨단 제조, 산업용 제품 및 B2B 테크/SaaS 분야에서 강력하고 활발한 판매망을 구축했습니다. 당사의 네트워크는 인도 내 최상위 유통사, 대형 병원 체인, 유통 대기업, 글로벌 OEM 및 기업용 기술 바이어들을 망라합니다.',
        category: 'general'
      }
    ],
    ja: [
      {
        id: 'faq-1',
        question: 'BRIDGYXは従来のビジネスコンサルティングファームとどのように異なりますか？',
        answer: '一般的なコンサルタントは調査報告書や提言のスライドを納品して終了しますが、BRIDGYXはインド現地における貴社の「専任実務チーム」として機能します。貴社に代わって実地で動き、確立されたネットワークを駆使して営業開拓を行い、日々の商談の追跡から売買契約の締結交渉まで代行します。私たちはアドバイスではなく、インド市場での実質的な事業成長と売上実績のみを基準に成否を測ります。',
        category: 'general'
      },
      {
        id: 'faq-2',
        question: 'インドにおいて、現地の販売代理店に任せるだけの通常の市場参入が失敗しやすいのはなぜですか？',
        answer: '現地代理店は数多くのブランドを抱えており、今日最も売りやすい製品を優先します。貴社のブランド価値の構築に投資することはなく、複雑な許認可、マーケティング、またはローカルでの位置付けの課題を能動的に解決することもありません。BRIDGYXを現地パートナーに迎えることで、それら代理店を適切にコントロールし、重要顧客との直接的な関係を構築・維持する、独立した戦略的「防御役」が手に入ります。',
        category: 'general'
      },
      {
        id: 'faq-3',
        question: 'インドでは、実際に誰が私たちのブランドを代表して活動するのですか？',
        answer: '「グローカル・パートナーシップ」に基づき、貴社の社内チームの延長線として機能する、インド現地の経験豊富なビジネス開発マネージャーが専任で配属されます。彼らはBRIDGYXの役員陣、業界ネットワーク、法務・行政インフラの強力なバックアップを受けて活動するため、進出初日から最高水準の現地営業活動がスタートできます。',
        category: 'programs'
      },
      {
        id: 'faq-4',
        question: 'グローカル・パートナーシップの基本契約期間はどのくらいですか？',
        answer: '当プログラムは12ヶ月サイクルを基本期間としています。インドは深く「関係性」に依存する市場であり、長期的な信頼を獲得し商業的なモメンタムを確立するには時間が必要です。12ヶ月の期間を確保することで、信頼関係を醸成し、必要な許認可手続きを完了させ、初期パートナーとの継続的な取引基盤を構築します。',
        category: 'programs'
      },
      {
        id: 'faq-5',
        question: 'BRIDGYXは、販売を加速するためにどのようにMICEエコシステムを活用しますか？',
        answer: '私たちはMICE（会議、インセンティブ、学会、展示会）を単なるイベント運営ではなく、成約率の極めて高い「B2B販売チャネル」と捉えています。厳選されたバイイング意思決定者を招集する招待ミッション、国別パビリオン、エグゼクティブフォーラムなどを自社で企画設計します。イベント終了後は、私たちの現地チームが直ちにフォローアップと商談を引き継ぎ、一過性の出会いを定常の販売アカウントへと確実に昇華させます。',
        category: 'mice'
      },
      {
        id: 'faq-6',
        question: 'BRIDGYXが強みを持つ特定の産業分野はどこですか？',
        answer: '医療・ライフサイエンス、ビューティー＆化粧品、先進製造業、産業用機器、およびB2Bソフトウェア/SaaS分野で、非常に強固で活発な販路を開拓してきました。私たちのネットワークは、現地の最大手一次代理店、総合病院グループ、小売コングロマリット、大手OEMメーカー、企業のIT購買部門に直結しています。',
        category: 'general'
      }
    ],
    ru: [
      {
        id: 'faq-1',
        question: 'Чем BRIDGYX отличается от традиционной консалтинговой фирмы?',
        answer: 'Обычные консультанты предоставляют отчеты и рекомендации, после чего их работа завершается. BRIDGYX действует как ваша выделенная команда исполнения на месте. Мы представляем вашу компанию, открываем двери с помощью налаженных связей, ведем ежедневную работу с клиентами и согласовываем коммерческие контракты. Мы измеряем свой успех исключительно вашим коммерческим ростом и реальными объемами продаж в Индии.',
        category: 'general'
      },
      {
        id: 'faq-2',
        question: 'Почему стандартный выход на рынок через местных дистрибьюторов в Индии часто не приносит успеха?',
        answer: 'Дистрибьюторы представляют десятки брендов и уделяют основное внимание тому, что легче продать сегодня. Они не инвестируют в продвижение вашего бренда и не решают сложные регуляторные, маркетинговые или позиционные задачи. С BRIDGYX вы получаете независимого стратегического представителя, управляющего дистрибьюторами и напрямую развивающего отношения с ключевыми клиентами.',
        category: 'general'
      },
      {
        id: 'faq-3',
        question: 'Кто именно будет представлять наш бренд в Индии?',
        answer: 'В рамках программы «Партнер по росту» вы получаете опытного специалиста по развитию бизнеса в Индии, работающего как продолжение вашей внутренней команды. Он опирается на поддержку руководства, отраслевые связи и административную инфраструктуру BRIDGYX, обеспечивая вам корпоративные возможности премиум-класса с первого дня.',
        category: 'programs'
      },
      {
        id: 'faq-4',
        question: 'Каков минимальный срок участия в программе «Партнер по росту»?',
        answer: 'Наша программа рассчитана на 12-месячный цикл. Индия — рынок, построенный на личных отношениях, где создание устойчивого коммерческого импульса требует времени. 12-месячный горизонт гарантирует построение доверия, прохождение регуляторных процедур, привлечение партнеров и создание регулярного потока продаж.',
        category: 'programs'
      },
      {
        id: 'faq-5',
        question: 'Как BRIDGYX использует экосистему MICE для ускорения коммерческих продаж?',
        answer: 'Мы рассматриваем встречи, инсентив-туры, конференции и выставки (MICE) не просто как мероприятия, а как высокоэффективные каналы продаж. Мы организуем целевые миссии закупщиков, специализированные выставочные павильоны и форумы для руководителей. После завершения мероприятия наша команда на месте берет на себя переговоры, переводя контакты в постоянные контракты.',
        category: 'mice'
      },
      {
        id: 'faq-6',
        question: 'В каких отраслях специализируется BRIDGYX?',
        answer: 'Мы создали устойчивые каналы сбыта в сфере здравоохранения, красоты и личной гигиены, передового производства, промышленных товаров и B2B-технологий/SaaS. Наши связи охватывают дистрибьюторов первого уровня, сети больниц, розничные конгломераты, OEM-производителей и корпоративных покупателей.',
        category: 'general'
      }
    ],
    zh: [
      {
        id: 'faq-1',
        question: 'BRIDGYX 与传统商业咨询公司有何不同？',
        answer: '传统的咨询公司只负责递交报告、幻灯片和改进建议，然后便抽身离去。而 BRIDGYX 是您在印度当地专属的“执行部队”。我们直接代办代表您的公司，利用已建立的深厚网络敲开目标大门，管理每日的商业跟进，并谈判最终的销售合同。我们完全以您在印度的实际商业增长和实现的销售订单来衡量成功。',
        category: 'general'
      },
      {
        id: 'faq-2',
        question: '为什么依靠印度本地分销商的常规市场进入方式往往无法成功？',
        answer: '普通分销商同时代理几十个品牌，必然优先销售今天最容易卖出去的产品。他们不会对您的品牌建设进行投资，也无法主动解决复杂的法规、营销或本地化重新定位等痛点。有 BRIDGYX 担任您的实地伙伴，您就拥有了一个独立且具战略意义的“维护者”，帮您管理这些分销商，并直接开发与核心买家的关键大客户关系，以保障您的长远利益。',
        category: 'general'
      },
      {
        id: 'faq-3',
        question: '在印度，实际代表我们品牌进行商业开发的是谁？',
        answer: '在我们的“专属增长伙伴计划”下，您将获得一位在印度当地、经验丰富的专属业务开发经理，他将作为您海外团队的无缝延伸。他们背后有 BRIDGYX 的高级管理层、行业协会关系和行政合规基础设施的全力支持，让您从第一天起就立即拥有最顶尖的本地企业运作能力。',
        category: 'programs'
      },
      {
        id: 'faq-4',
        question: '专属增长伙伴计划的签约服务期限是多久？',
        answer: '我们的增长伙伴计划基于 12 个月的完整服务周期运行。印度是一个深度依赖“商业人脉关系”的特殊市场，建立起可持续的销售动能需要时间。12 个月的运作框架确保我们能与核心利益相关者建立信任、完成必须的法规注册与定位、锁定第一批合作伙伴并建立稳定的重复回购贸易流。',
        category: 'programs'
      },
      {
        id: 'faq-5',
        question: 'BRIDGYX 如何调动 MICE 会展生态系统来加速销售合同的转化？',
        answer: '我们不仅将 MICE（会议、奖励旅游、国际会议、展览）视为普通的活动物流。在 BRIDGYX，我们将其作为具有极高商业转化率的精密销售载体。我们亲自策划受邀买家团、目标国别展馆以及高级决策论坛，将第一线决策者组织在一起。展会一结束，我们的实地团队就立即全面接管跟进和合同谈判，将短暂的展会互动沉淀为永久的销售客户。',
        category: 'mice'
      },
      {
        id: 'faq-6',
        question: 'BRIDGYX 重点专注于哪些具体的产业领域？',
        answer: '我们在医疗健康、美容与个人护理、先进制造、工业产品以及企业 B2B 科技/SaaS 领域构建了极其强大且高频活跃的销售通路。我们的直通关系网覆盖了印度的一级分销商、大型连锁医院、头部零售巨头、制造 OEM 厂商以及企业的技术采购决策部门。',
        category: 'general'
      }
    ],
    ar: [
      {
        id: 'faq-1',
        question: 'كيف تختلف BRIDGYX عن شركات الاستشارات التجارية التقليدية؟',
        answer: 'يسلم المستشارون التقليديون التقارير والعروض التقديمية والتوصيات، ثم يبتعدون. تعمل BRIDGYX كقوة تنفيذية مخصصة لك على الأرض. نحن نمثل شركتك، ونفتح الأبواب باستخدام شبكتنا الراسخة، وندير المتابعات اليومية، ونفاوض على العقود التجارية. نحن نقيس نجاحنا بالكامل من خلال نموك التجاري ومبيعاتك الفعلية في الهند.',
        category: 'general'
      },
      {
        id: 'faq-2',
        question: 'لماذا غالبًا ما يفشل دخول السوق القياسي عبر الموزعين المحليين في الهند؟',
        answer: 'يمثل الموزعون عشرات العلامات التجارية ويعطون الأولوية لما هو أسهل للبيع اليوم. لا يستثمرون في بناء علامتك التجارية، ولا يحلون بشكل استباقي التحديات التنظيمية أو التسويقية المعقدة. مع وجود BRIDGYX كشريك محلي، سيكون لديك مدافع استراتيجي مستقل يدير هؤلاء الموزعين ويرعى العلاقات مع كبار المشترين.',
        category: 'general'
      },
      {
        id: 'faq-3',
        question: 'من الذي سيمثل علامتنا التجارية بالفعل في الهند؟',
        answer: 'بموجب برنامج شريك النمو الخاص بنا، تحصل على محترف تطوير أعمال متفرغ وذو خبرة في الهند يعمل كامتداد متكامل لفريقك الداخلي. هذا المحترف مدعوم من الإدارة العليا لـ BRIDGYX، وعلاقاتنا الصناعية، والبنية التحتية الإدارية، مما يمنحك قدرة مؤسسية ممتازة من اليوم الأول.',
        category: 'programs'
      },
      {
        id: 'faq-4',
        question: 'ما هي مدة الالتزام لبرنامج شريك النمو التجاري؟',
        answer: 'يعمل برنامج شريك النمو الخاص بنا على دورة تشغيلية مدتها 12 شهرًا. الهند سوق مدفوع بالعلاقات حيث يستغرق بناء الزخم التجاري المستدام وقتًا. يضمن الأفق الزمني الممتد لـ 12 شهرًا إمكانية بناء الثقة وتأمين التموضع التنظيمي وجلب الشركاء وتأمين تدفق مستمر للطلبات.',
        category: 'programs'
      },
      {
        id: 'faq-5',
        question: 'كيف توظف BRIDGYX منظومة MICE لتسريع المبيعات والصفقات؟',
        answer: 'نحن لا ننظر إلى منظومة MICE (الاجتماعات، الحوافز، المؤتمرات، المعارض) كمجرد فعاليات لوجستية. في BRIDGYX، نقوم بتوظيفها كقناة مبيعات عالية التحويل لجمع كبار صناع القرار. بمجرد انتهاء الفعالية، يتولى فريقنا على الأرض الملكية الفورية للمتابعات والمفاوضات، وتحويل اتصالات الفعاليات المؤقتة إلى حسابات تجارية دائمة.',
        category: 'mice'
      },
      {
        id: 'faq-6',
        question: 'ما هي الصناعات والقطاعات التي تتخصص فيها BRIDGYX؟',
        answer: 'لقد بنينا مسارات تجارية قوية ونشطة عبر قطاعات الرعاية الصحية، التجميل والعناية الشخصية، التصنيع المتقدم، المنتجات الصناعية، وتكنولوجيا المؤسسات B2B/SaaS. تشمل شبكة علاقاتنا كبار الموزعين، سلاسل المستشفيات، تكتلات التجزئة، والمصنعين الأصليين (OEM).',
        category: 'general'
      }
    ]
  };

  return data[lang] || data['en'];
};

export default function FAQSection({ onContactClick }: FAQSectionProps) {
  const [expandedId, setExpandedId] = useState<string | null>('faq-1');
  const [activeCategory, setActiveCategory] = useState<'all' | 'general' | 'programs' | 'mice'>('all');
  const { t, language } = useLanguage();

  const localizedFAQs = getLocalizedFAQs(language);

  const filteredFAQs = localizedFAQs.filter(item => {
    if (activeCategory === 'all') return true;
    return item.category === activeCategory;
  });

  const toggleAccordion = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  // Localized filters list
  const categories = [
    { id: 'all', label: language === 'ko' ? '전체 질문' : language === 'ja' ? 'すべての質問' : language === 'zh' ? '全部答疑' : language === 'ar' ? 'جميع الأسئلة' : language === 'es' ? 'Todas las Preguntas' : language === 'fr' ? 'Toutes les Questions' : language === 'de' ? 'Alle Fragen' : language === 'ru' ? 'Все вопросы' : 'All Questions' },
    { id: 'general', label: language === 'ko' ? '일반 및 이의 제기' : language === 'ja' ? '一般・よくある質問' : language === 'zh' ? '一般与运营模式' : language === 'ar' ? 'الأسئلة العامة والاعتراضات' : language === 'es' ? 'General y Objeciones' : language === 'fr' ? 'Questions Générales' : language === 'de' ? 'Allgemein & Einwände' : language === 'ru' ? 'Общие вопросы' : 'General & Objections' },
    { id: 'programs', label: language === 'ko' ? '상업 프로그램' : language === 'ja' ? '進出プログラム' : language === 'zh' ? '合作项目明细' : language === 'ar' ? 'البرامج التجارية والتعاقد' : language === 'es' ? 'Programas Comerciales' : language === 'fr' ? 'Programmes de Croissance' : language === 'de' ? 'Wachstumsprogramme' : language === 'ru' ? 'Коммерческие программы' : 'Commercial Programs' },
    { id: 'mice', label: language === 'ko' ? 'MICE 에코시스템' : language === 'ja' ? 'MICE会展エステ' : language === 'zh' ? 'MICE 会展生态' : language === 'ar' ? 'منظومة المعارض MICE' : language === 'es' ? 'Ecosistema MICE' : language === 'fr' ? 'Écosystème MICE' : language === 'de' ? 'MICE-Ökosystem' : language === 'ru' ? 'Экосистема MICE' : 'MICE Ecosystem' }
  ];

  return (
    <div className="bg-white min-h-screen py-12 md:py-16 text-left" dir={language === 'ar' ? 'rtl' : 'ltr'}>
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header Section */}
        <div className="max-w-3xl mb-12">
          <span className="uppercase tracking-[2.5px] text-[10px] font-bold text-gold-500 block mb-2">{t('faqLabel')}</span>
          <h1 className="heading-serif text-4xl md:text-5xl text-navy-900 tracking-tight leading-none">
            {t('faqTitle')}
          </h1>
          <p className="text-slate-600 mt-4 text-base font-light leading-relaxed">
            {t('faqDesc')}
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap gap-2 mb-10 border-b border-slate-100 pb-6">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => {
                setActiveCategory(cat.id as any);
                setExpandedId(null);
              }}
              className={`px-4.5 py-2 rounded-xl text-xs font-semibold uppercase tracking-wider border cursor-pointer transition-colors ${
                activeCategory === cat.id 
                  ? 'bg-navy-900 border-navy-900 text-white font-bold' 
                  : 'bg-white border-slate-250 text-slate-500 hover:border-slate-350 hover:text-slate-700'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Accordion Layout with Side Desk Promo */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* FAQ Accordions */}
          <div className="lg:col-span-8 space-y-4">
            {filteredFAQs.map((item) => {
              const isOpen = expandedId === item.id;
              return (
                <div 
                  key={item.id} 
                  className={`border rounded-2xl transition-all duration-300 overflow-hidden ${
                    isOpen 
                      ? 'bg-slate-50 border-gold-500/40' 
                      : 'bg-white border-slate-200/60 hover:border-slate-300'
                  }`}
                >
                  <button
                    onClick={() => toggleAccordion(item.id)}
                    className="w-full py-5 px-6 flex items-center justify-between text-left gap-x-4 cursor-pointer"
                  >
                    <span className="font-sans font-bold text-navy-900 text-sm md:text-base pr-4">
                      {item.question}
                    </span>
                    <span className={`flex-shrink-0 text-slate-400 ${language === 'ar' ? 'mr-auto ml-0' : 'ml-auto mr-0'}`}>
                      {isOpen ? <ChevronDown className="w-5 h-5 text-gold-500 rotate-180 transition-transform duration-200" /> : <ChevronDown className="w-5 h-5 transition-transform duration-200" />}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="border-t border-slate-200/60 bg-white"
                      >
                        <div className="p-6 text-slate-600 font-light text-xs md:text-sm leading-relaxed">
                          {item.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {/* Quick Contact Promo Desk */}
          <div className="lg:col-span-4 bg-navy-900 text-white rounded-2xl p-6 border border-gold-500/20 relative overflow-hidden shadow-lg shadow-navy-950/20 sticky top-28">
            <div className="absolute top-0 right-0 w-32 h-32 bg-gold-500/5 rounded-full blur-2xl"></div>
            
            <span className="uppercase tracking-[2px] text-[9px] font-bold text-gold-500 block mb-1">
              {language === 'ko' ? '직접 비즈니스 대행 서비스' :
               language === 'ja' ? '実務代表代行窓口' :
               language === 'zh' ? '代表处高管咨询' :
               language === 'ar' ? 'المساعدة المباشرة والسريعة' :
               language === 'es' ? 'ASISTENCIA DIRECTA' :
               language === 'fr' ? 'ASSISTANCE DIRECTE' :
               language === 'de' ? 'DIREKTE UNTERSTÜTZUNG' :
               language === 'ru' ? 'ПРЯМАЯ ПОМОЩЬ' :
               'DIRECT ASSISTANCE'}
            </span>
            <h3 className="font-serif text-xl font-bold text-white mb-3">
              {language === 'ko' ? '여전히 궁금한 점이 있으십니까?' :
               language === 'ja' ? 'その他のご質問がありますか？' :
               language === 'zh' ? '还有其他疑问吗？' :
               language === 'ar' ? 'هل لا تزال لديك أسئلة؟' :
               language === 'es' ? '¿Aún tiene preguntas?' :
               language === 'fr' ? 'Vous avez des questions ?' :
               language === 'de' ? 'Haben Sie noch Fragen?' :
               language === 'ru' ? 'Остались вопросы?' :
               'Still have questions?'}
            </h3>
            <p className="text-slate-400 text-xs font-light leading-relaxed mb-6">
              {language === 'ko' ? '당사의 글로벌 사업 개발 전문가들이 준비되어 있습니다. 귀사의 인도 진출 비즈니스 전략 검토를 위해 대표 담당 데스크에 직접 문의해 주시기 바랍니다.' :
               language === 'ja' ? '当社のエグゼクティブ実務メンバーがサポートいたします。貴社のインド進出戦略について、まずはお気軽にご相談ください。' :
               language === 'zh' ? '我们的商务拓展专家随时为您提供协助。请直接联系我们的代表处，针对您在印度的企业战略进行机密、专业的评估与对焦。' :
               language === 'ar' ? 'متخصصو تطوير الأعمال لدينا مستعدون لتقديم المساعدة. اتصل بمكتب التمثيل الخاص بنا مباشرة للحصول на مراجعة سرية لاستراتيجية شركتك في الهند.' :
               language === 'es' ? 'Nuestros profesionales de desarrollo de negocios están listos para ayudar. Póngase en contacto directo con nuestro escritorio de representación para una revisión confidencial.' :
               language === 'fr' ? 'Nos professionnels du développement sont prêts à vous aider. Contactez directement notre bureau de représentation pour un examen confidentiel de votre stratégie.' :
               language === 'de' ? 'Unsere Experten für Geschäftsentwicklung stehen Ihnen gerne zur Verfügung. Wenden Sie sich direkt an uns für eine vertrauliche Prüfung Ihrer Strategie.' :
               language === 'ru' ? 'Наши специалисты по развитию бизнеса готовы помочь. Свяжитесь напрямую с нашей службой представительства для конфиденциального обсуждения вашей стратегии.' :
               'Our business development professionals are ready to assist. Contact our representation desk directly for a confidential review of your corporate strategy in India.'}
            </p>

            <div className="space-y-4 border-t border-slate-800 pt-6">
              <div className="flex gap-x-3 items-center text-xs text-slate-300">
                <span className="w-1.5 h-1.5 rounded-full bg-gold-500 flex-shrink-0"></span>
                <span>
                  {language === 'ko' ? '영업일 기준 1일 이내 신속한 응답 보장' :
                   language === 'ja' ? '営業日1日以内の確実な初期レスポンス' :
                   language === 'zh' ? '承诺 1 个工作日内进行首次专业答复' :
                   language === 'ar' ? 'الالتزام بالرد في غضون يوم عمل واحد' :
                   language === 'es' ? 'Respuesta comprometida en 1 día hábil' :
                   language === 'fr' ? 'Réponse garantie sous 1 jour ouvrable' :
                   language === 'de' ? 'Antwort innerhalb von 1 Werktag garantiert' :
                   language === 'ru' ? 'Ответ гарантирован в течение 1 рабочего дня' :
                   'Response committed in 1 business day'}
                </span>
              </div>
              <div className="flex gap-x-3 items-center text-xs text-slate-300">
                <span className="w-1.5 h-1.5 rounded-full bg-gold-500 flex-shrink-0"></span>
                <span>
                  {language === 'ko' ? '고위 임원진과 직접 비즈니스 상담 연결' :
                   language === 'ja' ? '役員・シニアエグゼクティブ直通デスク' :
                   language === 'zh' ? '直通企业高级管理层的沟通渠道' :
                   language === 'ar' ? 'قناة اتصال مباشرة مع كبار التنفيذيين' :
                   language === 'es' ? 'Contacto directo con alta dirección ejecutiva' :
                   language === 'fr' ? 'Contact direct avec la direction de l\'entreprise' :
                   language === 'de' ? 'Direkter Kontakt zu Führungskräften' :
                   language === 'ru' ? 'Прямой контакт с руководством компании' :
                   'Direct senior executive contact desk'}
                </span>
              </div>
            </div>

            <button
              onClick={onContactClick}
              className="w-full mt-8 py-3.5 bg-gold-500 hover:bg-gold-600 text-navy-900 font-extrabold text-xs tracking-widest uppercase rounded-xl transition-colors flex items-center justify-center gap-x-2 cursor-pointer shadow shadow-gold-500/10"
            >
              <MessageSquare className="w-4 h-4" />
              <span>{t('btnContact')}</span>
            </button>
          </div>

        </div>

      </div>
    </div>
  );
}
