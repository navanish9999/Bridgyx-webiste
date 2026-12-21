import {
  BUSINESS_INFO,
  DEFAULT_OG_IMAGE,
  SITE_NAME,
  SITE_URL,
  type BreadcrumbEntry,
  type RouteSeoMeta,
} from '../data/seoConfig';

export interface FaqSchemaItem {
  question: string;
  answer: string;
}

const DYNAMIC_SCHEMA_ATTR = 'data-bridgyx-schema';

function upsertMetaTag(attr: 'name' | 'property', key: string, value: string): void {
  let tag = document.querySelector(`meta[${attr}="${key}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attr, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', value);
}

function upsertCanonical(url: string): void {
  let link = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!link) {
    link = document.createElement('link');
    link.rel = 'canonical';
    document.head.appendChild(link);
  }
  link.href = url;
}

export function buildBaseGraphSchema() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${SITE_URL}/#organization`,
        name: BUSINESS_INFO.brandName,
        legalName: BUSINESS_INFO.legalName,
        url: SITE_URL,
        logo: `${SITE_URL}/favicon.png`,
        image: DEFAULT_OG_IMAGE,
        description:
          'BRIDGYX is a global business development and India market entry consulting firm helping international companies enter, establish, and expand operations in India.',
        slogan: BUSINESS_INFO.tagline,
        email: BUSINESS_INFO.email,
        telephone: BUSINESS_INFO.phone,
        address: {
          '@type': 'PostalAddress',
          ...BUSINESS_INFO.address,
        },
        contactPoint: [
          {
            '@type': 'ContactPoint',
            contactType: 'sales',
            email: BUSINESS_INFO.email,
            telephone: BUSINESS_INFO.phone,
            areaServed: 'Worldwide',
            availableLanguage: ['English'],
          },
        ],
        sameAs: BUSINESS_INFO.sameAs,
      },
      {
        '@type': 'ProfessionalService',
        '@id': `${SITE_URL}/#service`,
        name: 'BRIDGYX India Market Entry Consulting',
        url: SITE_URL,
        image: DEFAULT_OG_IMAGE,
        provider: { '@id': `${SITE_URL}/#organization` },
        email: BUSINESS_INFO.email,
        telephone: BUSINESS_INFO.phone,
        address: {
          '@type': 'PostalAddress',
          ...BUSINESS_INFO.address,
        },
        areaServed: BUSINESS_INFO.areaServed.map((name) => ({
          '@type': 'Country',
          name,
        })),
        serviceType: [
          'India Market Entry Consulting',
          'India Market Research',
          'Indian Distributor Identification',
          'Indian Importer Identification',
          'B2B Business Development',
          'Local Business Representation',
          'Commercial Partnership Development',
        ],
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: SITE_URL,
        name: SITE_NAME,
        description: 'Global Business Development and India Market Entry Consulting Firm',
        publisher: { '@id': `${SITE_URL}/#organization` },
        inLanguage: 'en',
      },
    ],
  };
}

function buildBreadcrumbSchema(breadcrumbs: BreadcrumbEntry[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: breadcrumbs.map((crumb, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: crumb.name,
      item: `${SITE_URL}${crumb.path === '/' ? '/' : crumb.path}`,
    })),
  };
}

export function applyRouteSeo(meta: RouteSeoMeta, faqs?: FaqSchemaItem[]): void {
  if (typeof document === 'undefined') return;

  const normalizedPath = meta.path === '/' ? '/' : meta.path.replace(/\/+$/, '');
  const canonicalUrl = `${SITE_URL}${normalizedPath}`;

  document.title = meta.title;
  upsertMetaTag('name', 'description', meta.description);
  upsertMetaTag('name', 'keywords', meta.keywords);
  upsertMetaTag('name', 'robots', meta.robots || 'index, follow');
  upsertCanonical(canonicalUrl);

  // OpenGraph
  upsertMetaTag('property', 'og:type', 'website');
  upsertMetaTag('property', 'og:site_name', SITE_NAME);
  upsertMetaTag('property', 'og:url', canonicalUrl);
  upsertMetaTag('property', 'og:title', meta.title);
  upsertMetaTag('property', 'og:description', meta.description);
  upsertMetaTag('property', 'og:image', DEFAULT_OG_IMAGE);
  upsertMetaTag('property', 'og:image:alt', 'BRIDGYX — Connecting Global Business with India');

  // Twitter Cards
  upsertMetaTag('name', 'twitter:card', 'summary_large_image');
  upsertMetaTag('name', 'twitter:url', canonicalUrl);
  upsertMetaTag('name', 'twitter:title', meta.title);
  upsertMetaTag('name', 'twitter:description', meta.description);
  upsertMetaTag('name', 'twitter:image', DEFAULT_OG_IMAGE);

  // Remove previous dynamic route JSON-LD scripts
  document.querySelectorAll(`script[${DYNAMIC_SCHEMA_ATTR}="true"]`).forEach((el) => el.remove());

  // Build route-specific schema graph (only when indexable)
  if (meta.robots?.includes('noindex')) return;

  const graphNodes: Record<string, unknown>[] = [
    {
      '@type': 'WebPage',
      '@id': `${canonicalUrl}#webpage`,
      url: canonicalUrl,
      name: meta.title,
      description: meta.description,
      isPartOf: { '@id': `${SITE_URL}/#website` },
      about: { '@id': `${SITE_URL}/#organization` },
      inLanguage: 'en',
    },
    buildBreadcrumbSchema(meta.breadcrumbs),
  ];

  if (meta.serviceName && meta.serviceDescription) {
    graphNodes.push({
      '@type': 'Service',
      name: meta.serviceName,
      description: meta.serviceDescription,
      serviceType: meta.serviceType || 'India Market Entry Consulting',
      provider: { '@id': `${SITE_URL}/#organization` },
      areaServed: { '@type': 'Country', name: 'India' },
      url: canonicalUrl,
    });
  }

  if (faqs && faqs.length > 0) {
    graphNodes.push({
      '@type': 'FAQPage',
      mainEntity: faqs.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.answer,
        },
      })),
    });
  }

  const script = document.createElement('script');
  script.type = 'application/ld+json';
  script.setAttribute(DYNAMIC_SCHEMA_ATTR, 'true');
  script.textContent = JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': graphNodes,
  });
  document.head.appendChild(script);
}
