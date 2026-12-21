import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, CheckCircle, AlertTriangle, Play, HelpCircle, Activity, Globe, Compass, CalendarRange, ChevronRight } from 'lucide-react';
import { journeySteps } from '../data/blueprintData';
import { useLanguage } from '../LanguageContext';

interface RepresentationMattersProps {
  onContactClick: () => void;
  onNavigate?: (route: string) => void;
}

const getLocalizedMattersData = (lang: string) => {
  const data: Record<string, {
    traditionalProblems: Array<{ id: string, title: string, desc: string }>;
    representationPillars: Array<{ id: string, title: string, desc: string }>;
    stepsList: Array<{ id: string, num: string, title: string, desc: string }>;
    journeyDetails: Record<string, { months: string, title: string, objectives: string[], actions: string }>;
  }> = {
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

  return data[lang] || data['en'];
};

export default function RepresentationMatters({ onContactClick, onNavigate }: RepresentationMattersProps) {
  const [activeStep, setActiveStep] = useState<number>(0);
  const [journeyPhase, setJourneyPhase] = useState<'foundation' | 'development' | 'growth' | 'expansion'>('foundation');
  const { t, language } = useLanguage();
  const { traditionalProblems, representationPillars, stepsList, journeyDetails } = getLocalizedMattersData(language);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, route: string) => {
    if (!onNavigate) return;
    e.preventDefault();
    onNavigate(route);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="bg-white min-h-screen py-12 md:py-16 text-left">
      <div className="max-w-7xl mx-auto px-6">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-8">
          <ol className="flex flex-wrap items-center gap-x-2 text-[11px] font-medium text-slate-400">
            <li>
              <a
                href="/"
                onClick={(e) => handleLinkClick(e, 'overview')}
                className="hover:text-gold-600 transition-colors"
              >
                {t('navHome')}
              </a>
            </li>
            <li>
              <ChevronRight className="w-3 h-3 text-slate-300" />
            </li>
            <li className="text-navy-900 font-semibold" aria-current="page">
              {t('navRep')}
            </li>
          </ol>
        </nav>
        
        {/* Header Section */}
        <div className="max-w-3xl mb-16">
          <span className="uppercase tracking-[2.5px] text-[10px] font-bold text-gold-500 block mb-2">{t('repLabel')}</span>
          <h1 className="heading-serif text-4xl md:text-5xl text-navy-900 tracking-tight leading-none">
            {t('repTitle')}
          </h1>
          <p className="text-slate-600 mt-4 text-base font-light leading-relaxed">
            {t('repDesc')}
          </p>
        </div>

        {/* SECTION 1: THE TRADITIONAL VS BRIDGYX COMPARATIVE SPLIT */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-20">
          
          {/* Traditional Card */}
          <div className="bg-slate-50 rounded-2xl p-8 border border-slate-200/60 text-left">
            <div className="flex items-center gap-x-3 text-red-600 mb-6">
              <AlertTriangle className="w-5 h-5 flex-shrink-0" />
              <h2 className="font-sans font-bold text-lg text-navy-900 uppercase tracking-wider">{t('tradTitle')}</h2>
            </div>
            
            <div className="space-y-6">
              {traditionalProblems.map((prob) => (
                <div key={prob.id} className="border-b border-slate-200/60 pb-5 last:border-0 last:pb-0">
                  <h3 className="font-sans font-bold text-navy-900 text-sm flex items-center gap-x-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-red-400"></span>
                    {prob.title}
                  </h3>
                  <p className="text-xs text-slate-500 leading-relaxed font-light mt-1.5">
                    {prob.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* BRIDGYX Representation Card */}
          <div className="bg-navy-900 text-white rounded-2xl p-8 border border-gold-500/20 text-left relative overflow-hidden shadow-lg shadow-navy-950/25">
            <div className="absolute top-0 right-0 w-32 h-32 bg-gold-500/5 rounded-full blur-2xl"></div>
            
            <div className="flex items-center gap-x-3 text-gold-500 mb-6">
              <CheckCircle className="w-5 h-5 flex-shrink-0" />
              <h2 className="font-sans font-bold text-lg uppercase tracking-wider">{t('bridTitle')}</h2>
            </div>

            <div className="space-y-6">
              {representationPillars.map((pillar) => (
                <div key={pillar.id} className="border-b border-slate-800 pb-5 last:border-0 last:pb-0">
                  <h3 className="font-sans font-bold text-gold-500 text-sm flex items-center gap-x-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-gold-500"></span>
                    {pillar.title}
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed font-light mt-1.5">
                    {pillar.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* SECTION 2: THE BRIDGYX DIAGRAM */}
        <div className="bg-slate-50 rounded-2xl p-8 border border-slate-100 text-center mb-20">
          <span className="uppercase tracking-[2px] text-[9px] font-bold text-slate-400">{t('flowLabel')}</span>
          <h2 className="font-serif text-xl text-navy-900 mt-2 mb-8">{t('flowTitle')}</h2>
          
          <div className="flex flex-col md:flex-row items-center justify-center gap-y-6 md:gap-x-12 max-w-3xl mx-auto">
            {/* Client */}
            <div className="bg-white rounded-xl px-6 py-4 shadow-xs border border-slate-100 w-full md:w-56 text-center">
              <span className="text-[10px] font-mono text-slate-400 uppercase">{t('flowCompany')}</span>
              <div className="font-sans font-bold text-navy-900 mt-1">{t('flowPrincipal')}</div>
            </div>
            
            <ChevronRight className="w-5 h-5 text-gold-500 rotate-90 md:rotate-0" />

            {/* BRIDGYX */}
            <div className="bg-navy-900 rounded-xl px-6 py-5 border border-gold-500/30 w-full md:w-64 text-center shadow-lg relative">
              <span className="text-[10px] font-mono text-gold-500 uppercase tracking-widest">{t('flowConductor')}</span>
              <div className="font-serif text-lg font-bold text-white mt-1">{t('flowTeam')}</div>
              <p className="text-[9px] text-slate-400 mt-1">{t('flowDesc')}</p>
            </div>

            <ChevronRight className="w-5 h-5 text-gold-500 rotate-90 md:rotate-0" />

            {/* India Market */}
            <div className="bg-white rounded-xl px-6 py-4 shadow-xs border border-slate-100 w-full md:w-56 text-center">
              <span className="text-[10px] font-mono text-slate-400 uppercase">{t('flowEcosystem')}</span>
              <div className="font-sans font-bold text-navy-900 mt-1">{t('flowMarketSpace')}</div>
            </div>
          </div>
          
          <p className="text-xs text-slate-500 mt-8 max-w-md mx-auto font-light leading-relaxed">
            {t('flowBottomText')}
          </p>
        </div>

        {/* SECTION 3: HOW BRIDGYX WORKS - STEP BY STEP */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-20">
          
          {/* Left: Step selection */}
          <div className="lg:col-span-5">
            <span className="uppercase tracking-[2.5px] text-[10px] font-bold text-gold-500 block mb-2">{t('methodLabel')}</span>
            <h2 className="heading-serif text-3xl text-navy-900 leading-tight">
              {t('methodTitle')}
            </h2>
            <p className="text-slate-500 text-sm mt-3 font-light leading-relaxed">
              {t('methodDesc')}
            </p>

            <div className="mt-8 flex flex-col gap-y-3">
              {stepsList.map((step, index) => {
                const isActive = activeStep === index;
                return (
                  <button
                    key={step.id}
                    onClick={() => setActiveStep(index)}
                    className={`flex items-center gap-x-4 p-4 rounded-xl text-left transition-all border cursor-pointer ${
                      isActive 
                        ? 'bg-navy-900 border-gold-500 text-white shadow shadow-navy-900/10' 
                        : 'bg-white border-slate-100 hover:border-slate-300 text-slate-700'
                    }`}
                  >
                    <span className={`font-mono text-xs font-bold ${isActive ? 'text-gold-500' : 'text-slate-400'}`}>
                      {step.num}
                    </span>
                    <span className="font-sans font-bold text-sm flex-1">{step.title}</span>
                    <ArrowRight className={`w-4 h-4 transition-transform ${isActive ? 'text-gold-500 translate-x-1' : 'text-slate-300'}`} />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Step detailed view */}
          <div className="lg:col-span-7 bg-slate-50 rounded-2xl p-8 border border-slate-200/40 relative min-h-[300px] flex flex-col justify-between">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStep}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="text-left"
              >
                <div className="flex items-center justify-between border-b border-slate-200 pb-4 mb-6">
                  <div>
                    <span className="font-mono text-xs font-bold text-gold-500">METHODOLOGY STAGE {stepsList[activeStep].num}</span>
                    <h3 className="font-serif text-2xl font-bold text-navy-900 mt-1">{stepsList[activeStep].title}</h3>
                  </div>
                  <span className="text-slate-300 font-mono text-4xl font-extrabold">{stepsList[activeStep].num}</span>
                </div>

                <p className="text-slate-600 font-light text-sm leading-relaxed mb-6">
                  {stepsList[activeStep].desc}
                </p>

                {/* Specific Delivery Benchmarks for the active methodology stage */}
                <div className="bg-white rounded-xl p-5 border border-slate-200/50">
                  <h4 className="font-sans font-bold text-xs text-navy-900 uppercase tracking-wider mb-3">{t('keyStageLabel')}</h4>
                  <ul className="space-y-2.5 text-xs text-slate-500 font-light">
                    <li className="flex gap-x-2"><span className="text-gold-500 font-bold">•</span> {t('stepDeliverable1')}</li>
                    <li className="flex gap-x-2"><span className="text-gold-500 font-bold">•</span> {t('stepDeliverable2')}</li>
                    <li className="flex gap-x-2"><span className="text-gold-500 font-bold">•</span> {t('stepDeliverable3')}</li>
                  </ul>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="mt-8 pt-4 border-t border-slate-200/60 flex items-center justify-between text-xs text-slate-400">
              <span>{t('stepFooterLeft')}</span>
              <span>{t('stepFooterRight')}</span>
            </div>
          </div>

        </div>

        {/* SECTION 4: YOUR 12-MONTH JOURNEY */}
        <div className="bg-navy-900 text-white rounded-3xl p-8 md:p-12 border border-gold-500/20 relative overflow-hidden shadow-xl shadow-navy-950/30">
          <div className="absolute top-0 right-0 w-64 h-64 bg-gold-500/5 rounded-full blur-3xl"></div>
          
          <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-8 pb-8 border-b border-slate-800">
            <div className="max-w-xl text-left">
              <span className="uppercase tracking-[2px] text-[10px] font-bold text-gold-500 block mb-2">{t('journeyLabel')}</span>
              <h2 className="heading-serif text-3xl text-white tracking-tight">{t('journeyTitle')}</h2>
              <p className="text-slate-400 text-xs mt-3 font-light leading-relaxed">
                {t('journeyDesc')}
              </p>
            </div>

            {/* Quick interactive phase selectors */}
            <div className="flex flex-wrap gap-2 self-start lg:self-center">
              {(['foundation', 'development', 'growth', 'expansion'] as const).map((p) => (
                <button
                  key={p}
                  onClick={() => setJourneyPhase(p)}
                  className={`px-4 py-2 rounded-xl text-xs font-semibold uppercase tracking-wider border cursor-pointer transition-colors ${
                    journeyPhase === p 
                      ? 'bg-gold-500 border-gold-500 text-navy-900 font-bold shadow' 
                      : 'bg-navy-800 border-slate-800 hover:border-slate-700 text-slate-300'
                  }`}
                >
                  {p === 'foundation' ? (language === 'es' ? 'Fundación' : language === 'fr' ? 'Fondation' : language === 'de' ? 'Fundament' : language === 'ko' ? '기반 구축' : language === 'ja' ? '基盤構築' : language === 'ru' ? 'Подготовка' : language === 'zh' ? '奠定根基' : language === 'ar' ? 'التأسيس' : 'foundation') :
                   p === 'development' ? (language === 'es' ? 'Desarrollo' : language === 'fr' ? 'Développement' : language === 'de' ? 'Entwicklung' : language === 'ko' ? '시장 개발' : language === 'ja' ? '市場開拓' : language === 'ru' ? 'Развитие' : language === 'zh' ? '深度开拓' : language === 'ar' ? 'التطوير' : 'development') :
                   p === 'growth' ? (language === 'es' ? 'Crecimiento' : language === 'fr' ? 'Croissance' : language === 'de' ? 'Wachstum' : language === 'ko' ? '상업적 성장' : language === 'ja' ? '商業展開' : language === 'ru' ? 'Рост' : language === 'zh' ? '销售转化' : language === 'ar' ? 'النمو' : 'growth') :
                   (language === 'es' ? 'Expansión' : language === 'fr' ? 'Expansion' : language === 'de' ? 'Expansion' : language === 'ko' ? '지역적 확장' : language === 'ja' ? '規模拡大' : language === 'ru' ? 'Экспансия' : language === 'zh' ? '区域裂变' : language === 'ar' ? 'التوسع' : 'expansion')}
                </button>
              ))}
            </div>
          </div>

          {/* Interactive Phase detailed content */}
          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 text-left">
            <div className="lg:col-span-5 flex flex-col justify-between">
              <div>
                <span className="font-mono text-sm font-bold text-gold-500 block mb-1">
                  {journeyDetails[journeyPhase].months}
                </span>
                <h3 className="heading-serif text-2xl text-white">
                  {journeyDetails[journeyPhase].title}
                </h3>
                <p className="text-slate-400 text-xs mt-3 font-light leading-relaxed">
                  {journeyDetails[journeyPhase].actions}
                </p>
              </div>

              <div className="mt-8 pt-4 border-t border-slate-800 text-[11px] text-slate-500 font-mono">
                {t('journeyFooter')}
              </div>
            </div>

            <div className="lg:col-span-7 bg-navy-800/40 rounded-2xl p-6 border border-slate-800">
              <h4 className="font-sans font-bold text-xs text-gold-500 uppercase tracking-widest mb-4">{t('journeyObjHeader')}</h4>
              <div className="space-y-4">
                {journeyDetails[journeyPhase].objectives.map((obj, idx) => (
                  <div key={idx} className="flex gap-x-3 items-start">
                    <div className="w-5 h-5 bg-gold-500/10 rounded-lg flex items-center justify-center flex-shrink-0 text-gold-500 mt-0.5">
                      <span className="font-mono text-[10px] font-bold">{idx + 1}</span>
                    </div>
                    <span className="text-xs text-slate-300 leading-relaxed font-light">{obj}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>

        {/* SECTION 5: NEXT STEPS & INTERNAL LINKS */}
        <div className="mt-16 bg-slate-50 rounded-3xl p-8 md:p-10 border border-slate-100 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-xl">
            <span className="uppercase tracking-[2px] text-[10px] font-bold text-gold-600 block mb-2">
              {t('footDesk')}
            </span>
            <h2 className="heading-serif text-2xl md:text-3xl text-navy-900 leading-tight">
              {t('ctaTitle')}
            </h2>
            <p className="text-xs md:text-sm text-slate-600 font-light leading-relaxed mt-3">
              {t('ctaDesc')}
            </p>
            <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-xs font-semibold text-navy-900">
              <a
                href="/programs"
                onClick={(e) => handleLinkClick(e, 'programs')}
                className="inline-flex items-center gap-x-1.5 hover:text-gold-600 transition-colors"
              >
                <span>{t('navProg')}</span>
                <ArrowRight className="w-3.5 h-3.5 text-gold-500" />
              </a>
              <a
                href="/industries"
                onClick={(e) => handleLinkClick(e, 'industries')}
                className="inline-flex items-center gap-x-1.5 hover:text-gold-600 transition-colors"
              >
                <span>{t('navIndustries')}</span>
                <ArrowRight className="w-3.5 h-3.5 text-gold-500" />
              </a>
              <a
                href="/mice"
                onClick={(e) => handleLinkClick(e, 'mice')}
                className="inline-flex items-center gap-x-1.5 hover:text-gold-600 transition-colors"
              >
                <span>{t('navMice')}</span>
                <ArrowRight className="w-3.5 h-3.5 text-gold-500" />
              </a>
              <a
                href="/faq"
                onClick={(e) => handleLinkClick(e, 'faq')}
                className="inline-flex items-center gap-x-1.5 hover:text-gold-600 transition-colors"
              >
                <span>{t('navFaq')}</span>
                <ArrowRight className="w-3.5 h-3.5 text-gold-500" />
              </a>
            </div>
          </div>

          <button
            onClick={onContactClick}
            className="w-full lg:w-auto px-8 py-4 bg-navy-900 hover:bg-black text-white text-xs tracking-widest uppercase font-bold rounded-xl border border-gold-500/20 flex items-center justify-center gap-x-2 cursor-pointer transition-colors flex-shrink-0"
          >
            <span>{t('btnContactOurDesk')}</span>
            <ArrowRight className="w-4 h-4 text-gold-500" />
          </button>
        </div>

      </div>
    </div>
  );
}
