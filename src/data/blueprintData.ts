import { Initiative, FAQItem } from '../types';

export const initiatives: Initiative[] = [
  {
    id: 'healthcare',
    industry: 'Healthcare & Life Sciences',
    subType: 'Medical Devices',
    description:
      'A leading South Korean medical device manufacturer establishing a premium distributor network and regulatory compliance pathway across Tier-1 and Tier-2 Indian cities.',
    progress: 68,
    phase: 'Phase 3 of 4: Distributor Onboarding',
  },
  {
    id: 'beauty',
    industry: 'Beauty & Personal Care',
    subType: 'Premium K-Beauty',
    description:
      'Premium K-Beauty brand entering modern trade, department stores, and direct-to-consumer e-commerce. First 40+ retail doors secured within 5 months on-ground.',
    progress: 82,
    phase: 'Phase 4: Retail Scaling & Marketing',
  },
  {
    id: 'manufacturing',
    industry: 'Advanced Manufacturing',
    subType: 'Precision Auto Components',
    description:
      'European precision component supplier developing deep, long-term OEM contracts with Indian automotive, aerospace, and industrial conglomerates.',
    progress: 45,
    phase: 'Phase 2 of 4: OEM Technical Audits',
  },
  {
    id: 'technology',
    industry: 'Technology & SaaS',
    subType: 'Enterprise B2B',
    description:
      'Enterprise workflow SaaS company from Singapore building its first Indian enterprise customer pipeline through structured executive introductions and pilots.',
    progress: 30,
    phase: 'Phase 1 of 4: Executive Proof-of-Concepts',
  },
];

export const faqItems: FAQItem[] = [
  {
    id: 'faq-1',
    question: 'How does BRIDGYX differ from a traditional business consulting firm?',
    answer:
      'Traditional consultants deliver reports, slide decks, and recommendations, then step away. BRIDGYX operates as your dedicated on-ground execution force. We represent your company, open doors using our established network, manage daily follow-ups, and negotiate commercial contracts. We measure our success entirely by your commercial growth and realized sales in India.',
    category: 'general',
  },
  {
    id: 'faq-2',
    question: 'Why is standard market entry via local distributors often unsuccessful in India?',
    answer:
      'Distributors represent dozens of brands and prioritize what is easiest to sell today. They do not invest in your brand building, nor do they proactively solve regulatory, marketing, or complex positioning challenges. With BRIDGYX as your local partner, you have an independent, strategic advocate managing those distributors and directly developing relationships with key accounts to safeguard your long-term success.',
    category: 'general',
  },
  {
    id: 'faq-3',
    question: 'Who will actually represent our brand in India?',
    answer:
      "Under our Growth Partner Program, you receive a dedicated, experienced business development professional in India who operates as an integrated extension of your internal team. They are backed by BRIDGYX's senior management, industry relations, and administrative infrastructure, giving you instant, premium corporate capability from day one.",
    category: 'programs',
  },
  {
    id: 'faq-4',
    question: 'What is the commitment term for the Growth Partner Program?',
    answer:
      'Our Growth Partner Program operates on a 12-month cycle. India is a relationship-driven market where sustainable commercial momentum takes time to build. A 12-month horizon ensures we can establish trust, complete necessary regulatory positioning, secure initial partners, and build a recurring commercial stream.',
    category: 'programs',
  },
  {
    id: 'faq-5',
    question: 'How does BRIDGYX leverage the MICE Ecosystem to accelerate commercial sales?',
    answer:
      'We view Meetings, Incentives, Conferences, and Exhibitions (MICE) not merely as events, but as high-conversion commercial channels. We design curated hosted-buyer missions, targeted trade show pavillons, and executive forums to bring premium decision-makers together. Once the event concludes, our on-ground team takes immediate ownership of the follow-ups and commercial negotiations, converting temporary event interactions into permanent commercial accounts.',
    category: 'mice',
  },
  {
    id: 'faq-6',
    question: 'Which industries does BRIDGYX specialize in?',
    answer:
      'We have built strong, active commercial pathways across Healthcare, Beauty & Personal Care, Advanced Manufacturing, Industrial Products, and B2B Technology/SaaS. Our relationships span Tier-1 distributors, hospital chains, retail conglomerates, manufacturing OEMs, and corporate technology buyers.',
    category: 'general',
  },
];
