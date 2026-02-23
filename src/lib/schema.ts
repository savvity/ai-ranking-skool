const SITE_URL = 'https://ai-ranking-skool.pages.dev';

export function orgSchema(brand: { name: string; url: string; logo: string; description: string }) {
  return {
    '@type': 'Organization',
    '@id': `${brand.url}/#organization`,
    name: brand.name,
    url: brand.url,
    logo: {
      '@type': 'ImageObject',
      url: `${brand.url}${brand.logo}`,
    },
    description: brand.description,
    sameAs: [
      'https://www.facebook.com/airankingskool',
      'https://www.instagram.com/airankingskool',
      'https://www.tiktok.com/@airankingskool',
      'https://www.linkedin.com/company/airankingskool',
      'https://www.youtube.com/@airankingskool',
    ],
  };
}

export function homePageSchema(brand: {
  name: string;
  description: string;
  url: string;
  logo: string;
  ogImage: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${brand.url}/#website`,
        url: brand.url,
        name: brand.name,
        description: brand.description,
        potentialAction: {
          '@type': 'SearchAction',
          target: { '@type': 'EntryPoint', urlTemplate: `${brand.url}/?s={search_term_string}` },
          'query-input': 'required name=search_term_string',
        },
      },
      orgSchema(brand),
      {
        '@type': 'WebPage',
        '@id': `${brand.url}/#webpage`,
        url: brand.url,
        name: `${brand.name} — Rank #1 in AI-Powered Search`,
        isPartOf: { '@id': `${brand.url}/#website` },
        about: { '@id': `${brand.url}/#organization` },
        description: brand.description,
        inLanguage: 'en-US',
        primaryImageOfPage: {
          '@type': 'ImageObject',
          url: `${brand.url}${brand.ogImage}`,
        },
      },
    ],
  };
}

export function aboutPageSchema(brand: {
  name: string;
  url: string;
  logo: string;
  description: string;
  foundingYear?: number;
}) {
  const pageUrl = `${brand.url}/about/`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        ...orgSchema(brand),
        ...(brand.foundingYear ? { foundingDate: String(brand.foundingYear) } : {}),
      },
      {
        '@type': 'AboutPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: `About — ${brand.name}`,
        isPartOf: { '@id': `${brand.url}/#website` },
        about: { '@id': `${brand.url}/#organization` },
        description: `Learn about ${brand.name} — ${brand.description}`,
        inLanguage: 'en-US',
      },
    ],
  };
}

export function faqSchema(faqs: { question: string; answer: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })),
  };
}

export function breadcrumbSchema(
  siteUrl: string,
  items: { name: string; url: string }[],
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: item.url,
    })),
  };
}
