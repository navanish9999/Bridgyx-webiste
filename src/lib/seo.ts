import {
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
