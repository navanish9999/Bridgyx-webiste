import { Initiative, FAQItem, ProgramDetails } from '../types';

export const initiatives: Initiative[] = [
  {
    id: 'healthcare',
    industry: 'Healthcare & Life Sciences',
    subType: 'Medical Devices',
    description: 'A leading South Korean medical device manufacturer establishing a premium distributor network and regulatory compliance pathway across Tier-1 and Tier-2 Indian cities.',
    progress: 68,
    phase: 'Phase 3 of 4: Distributor Onboarding'
  },
  {
    id: 'beauty',
    industry: 'Beauty & Personal Care',
    subType: 'Premium K-Beauty',
    description: 'Premium K-Beauty brand entering modern trade, department stores, and direct-to-consumer e-commerce. First 40+ retail doors secured within 5 months on-ground.',
    progress: 82,
    phase: 'Phase 4: Retail Scaling & Marketing'
  },
  {
    id: 'manufacturing',
    industry: 'Advanced Manufacturing',
    subType: 'Precision Auto Components',
    description: 'European precision component supplier developing deep, long-term OEM contracts with Indian automotive, aerospace, and industrial conglomerates.',
    progress: 45,
    phase: 'Phase 2 of 4: OEM Technical Audits'
  },
  {
    id: 'technology',
    industry: 'Technology & SaaS',
    subType: 'Enterprise B2B',
    description: 'Enterprise workflow SaaS company from Singapore building its first Indian enterprise customer pipeline through structured executive introductions and pilots.',
    progress: 30,
    phase: 'Phase 1 of 4: Executive Proof-of-Concepts'
  }
];

export const faqItems: FAQItem[] = [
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
    answer: 'Under our Growth Partner Program, you receive a dedicated, experienced business development professional in India who operates as an integrated extension of your internal team. They are backed by BRIDGYX\'s senior management, industry relations, and administrative infrastructure, giving you instant, premium corporate capability from day one.',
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
];

export const programs: ProgramDetails[] = [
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
    expectedOutcomes: [
      'Clear, verified feedback on product-market fit and pricing from key decision-makers',
      'Initial letters of intent (LOIs) or draft distribution agreements',
      'Complete operational roadmap for subsequent expansion'
    ]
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
    expectedOutcomes: [
      'Robust, nationwide distributor network with recurring commercial sales',
      'Active contract pipeline with major corporate accounts or retail chains',
      'Complete regulatory compliance, market resilience, and solid brand equity in India'
    ]
  }
];

export const miceCategories = [
  {
    id: 'meetings',
    title: 'Meetings',
    icon: 'Handshake',
    subtitle: 'B2B & G2G Introductions',
    items: ['Qualified Buyer Meetings', 'Distributor Matchmaking', 'Government & Regulatory Meetings', 'Strategic Investor Introductions', 'Industry Association Forums']
  },
  {
    id: 'incentives',
    title: 'Incentives',
    icon: 'PlaneTakeoff',
    subtitle: 'Curated Delegations',
    items: ['Hosted Buyer Programs', 'Delegation Field Visits', 'Market Exploration Missions', 'Executive Fact-Finding Tours', 'Inbound Trade Missions']
  },
  {
    id: 'conferences',
    title: 'Conferences',
    icon: 'Presentation',
    subtitle: 'Industry Leadership',
    items: ['Executive Leadership Forums', 'Industry-Specific Symposia', 'Bilateral Trade Summits', 'Technical Knowledge Exchanges', 'Product Launch Conferences']
  },
  {
    id: 'exhibitions',
    title: 'Exhibitions',
    icon: 'Store',
    subtitle: 'High-Impact Showcases',
    items: ['National Pavilions Design & Setup', 'Bespoke Product Showcases', 'Trade Show Representation', 'Interactive Live Demonstrations', 'Pre-Scheduled Business Matching']
  },
  {
    id: 'beyond',
    title: 'Beyond MICE',
    icon: 'Compass',
    subtitle: 'Post-Event Conversion',
    items: ['Relentless Commercial Negotiation', 'On-Ground Distributor Management', 'Local Follow-Up and Relationship Nurturing', 'Continuous Market Expansion', 'Active Representation']
  }
];

export const journeySteps = [
  {
    id: 'understand',
    title: 'Understand',
    duration: 'Month 1',
    description: 'We audit your product portfolio, evaluate regulatory requirements, perform thorough pricing and competitive analysis, and establish your localized India entry strategy.'
  },
  {
    id: 'position',
    title: 'Position',
    duration: 'Month 2',
    description: 'We adapt your sales materials, refine the value proposition for Indian buyers, identify high-priority target regions, and curate a pre-vetted list of distributors and key accounts.'
  },
  {
    id: 'represent',
    title: 'Represent',
    duration: 'Month 3–5',
    description: 'We initiate direct, professional outreach. Representing your brand on-ground, we arrange product samples, conduct initial pitches, and address technical or commercial objections.'
  },
  {
    id: 'develop',
    title: 'Develop',
    duration: 'Month 6–9',
    description: 'We facilitate commercial negotiations, finalize distribution agreements, assist with regulatory approvals/licenses, and secure first commercial orders for your company.'
  },
  {
    id: 'expand',
    title: 'Expand',
    duration: 'Month 10–12',
    description: 'We scale your operations across primary Indian regions, support your distributors with marketing, monitor key accounts, and build a highly resilient, long-term commercial ecosystem.'
  }
];
