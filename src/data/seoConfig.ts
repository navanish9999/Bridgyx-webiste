export const SITE_URL = 'https://bridgyx.in';
export const SITE_NAME = 'BRIDGYX';
export const DEFAULT_OG_IMAGE = `${SITE_URL}/bridgyx-india-market-entry-og.jpg`;
export const LAST_MODIFIED = '2026-12-20';

export const BUSINESS_INFO = {
  legalName: 'BRIDGYX Private Limited',
  brandName: 'BRIDGYX',
  tagline: 'Connecting Global Business with India.',
  email: 'business@bridgyx.in',
  secondaryEmail: 'vikram@bridgyx.in',
  phone: '+91 76765 82149',
  secondaryPhone: '+91 80501 99677',
  address: {
    streetAddress: '0407, Godrej Ananda, KIADB, Gummanahalli, Bagaluru',
    addressLocality: 'Bengaluru',
    addressRegion: 'Karnataka',
    postalCode: '562149',
    addressCountry: 'IN',
  },
  sameAs: [
    'https://www.linkedin.com/company/bridgyx/',
    'https://www.instagram.com/brid.gyx/',
  ],
  areaServed: [
    'India',
    'United States',
    'South Korea',
    'Japan',
    'Germany',
    'United Kingdom',
    'France',
    'Italy',
    'Netherlands',
    'Sweden',
    'Switzerland',
    'Singapore',
  ],
};

export interface BreadcrumbEntry {
  name: string;
  path: string;
}

export interface RouteSeoMeta {
  title: string;
  description: string;
  keywords: string;
  path: string;
  robots?: string;
  breadcrumbs: BreadcrumbEntry[];
  serviceName?: string;
  serviceDescription?: string;
  serviceType?: string;
}

export const STATIC_ROUTE_SEO: Record<string, RouteSeoMeta> = {
  overview: {
    title: 'BRIDGYX | India Market Entry Consulting & BD Firm',
    description:
      'Enter the Indian market with BRIDGYX. On-ground India market entry consulting, distributor identification, buyer search, and B2B business development.',
    keywords:
      'India Market Entry Consulting, India Market Entry Services, India Business Development, Enter Indian Market, Indian Distributor Identification, Find Distributors in India, India Market Entry Partner, BRIDGYX',
    path: '/',
    breadcrumbs: [{ name: 'Home', path: '/' }],
  },
  'why-representation': {
    title: 'India Market Representation Partner | BRIDGYX',
    description:
      'Why local representation wins in India. BRIDGYX executes on-ground B2B business development, distributor management, and India market validation.',
    keywords:
      'Local Business Development Partner India, India Market Representation, India Market Entry Strategy, India Market Validation, India Sales Channel Development, Indian Business Partnerships',
    path: '/why-representation',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Market Representation', path: '/why-representation' },
    ],
    serviceName: 'India Market Representation & On-Ground Execution',
    serviceDescription:
      'Dedicated local business development representation in India covering market validation, buyer outreach, distributor management, and commercial negotiation.',
    serviceType: 'India Market Entry Consulting',
  },
  programs: {
    title: 'India Market Entry Programs & Services | BRIDGYX',
    description:
      'Structured India market entry services: Market Access and Growth Partner programs for distributor search, B2B lead generation, and expansion.',
    keywords:
      'India Market Entry Programs, India Market Entry Services, India Market Expansion, Indian Importer Identification, Find Buyers in India, India Distribution Partnerships, India B2B Business Development',
    path: '/programs',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Growth Programs', path: '/programs' },
    ],
    serviceName: 'Market Access & Growth Partner Programs',
    serviceDescription:
      'Structured 3-4 month Market Access validation programs and 12-month dedicated Growth Partner representation programs for international companies entering India.',
    serviceType: 'India Market Expansion Strategy',
  },
  industries: {
    title: 'Industries We Serve in India | BRIDGYX',
    description:
      'Sector-focused India market entry consulting for machinery, medical devices, automotive, EV, FMCG, cosmetics, food and beverage, and B2B suppliers.',
    keywords:
      'India Market Entry by Industry, Industrial Machinery Distributors India, Medical Device Market Entry India, FMCG Distributors India, Cosmetics Importers India, Food and Beverage Market Entry India',
    path: '/industries',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Industries', path: '/industries' },
    ],
  },
  mice: {
    title: 'India B2B Trade Missions & MICE Ecosystem | BRIDGYX',
    description:
      'Turn India trade shows, hosted buyer missions, and B2B meetings into commercial contracts through post-event execution and distributor follow-up.',
    keywords:
      'India B2B Meetings, India Trade Missions, Hosted Buyer Programs India, India MICE Ecosystem, Distributor Matchmaking India, Exhibition Representation India',
    path: '/mice',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'MICE Ecosystem', path: '/mice' },
    ],
    serviceName: 'B2B Trade Missions, Matchmaking & MICE Conversion',
    serviceDescription:
      'Structured B2B and G2G meeting arrangement, hosted buyer missions, exhibition representation, and post-event commercial conversion in India.',
    serviceType: 'B2B Meeting Arrangement & Trade Representation',
  },
  faq: {
    title: 'India Market Entry FAQ | BRIDGYX',
    description:
      'Answers on India market entry consulting, distributor identification, local representation, Growth Partner timelines, and target B2B industries.',
    keywords:
      'India Market Entry FAQ, India Business Consulting Questions, Find Distributors in India FAQ, BRIDGYX Representation Model',
    path: '/faq',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'FAQ', path: '/faq' },
    ],
  },
  contact: {
    title: 'Contact BRIDGYX | India Market Entry Consultation',
    description:
      'Connect with BRIDGYX in Bengaluru to discuss India market entry strategy, distributor identification, buyer search, or dedicated representation.',
    keywords:
      'Contact BRIDGYX, India Market Entry Consultation, Schedule India Business Development Call, Bengaluru Market Entry Firm',
    path: '/contact',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Contact', path: '/contact' },
    ],
  },
  'privacy-policy': {
    title: 'Privacy Policy | BRIDGYX',
    description:
      'Review how BRIDGYX governs, safeguards, and handles commercial data, NDA confidentiality, and corporate credentials during engagements.',
    keywords: 'BRIDGYX Privacy Policy, NDA Confidentiality, Corporate Data Governance',
    path: '/privacy-policy',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Privacy Policy', path: '/privacy-policy' },
    ],
  },
  'terms-of-engagement': {
    title: 'Terms of Engagement | BRIDGYX',
    description:
      'Review the operational framework, program cycles, conflict-of-interest policy, and legal terms governing BRIDGYX market representation in India.',
    keywords: 'BRIDGYX Terms of Engagement, India Representation Agreement Terms',
    path: '/terms-of-engagement',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Terms of Engagement', path: '/terms-of-engagement' },
    ],
  },
  'not-found': {
    title: 'Page Not Found | BRIDGYX',
    description:
      'The requested page could not be found. Explore BRIDGYX India market entry consulting, industry pathways, and commercial growth programs.',
    keywords: 'BRIDGYX',
    path: '/404',
    robots: 'noindex, nofollow',
    breadcrumbs: [{ name: 'Home', path: '/' }],
  },
};
