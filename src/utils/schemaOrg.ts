export interface FaqEntry {
  question: string;
  answer: string;
}

export function buildAboutArticleSchema(params: {
  originUrl: string;
  headline: string;
  description: string;
  authorName: string;
  publisherName: string;
  location: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: params.headline,
    description: params.description,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${params.originUrl}#about`,
    },
    author: {
      '@type': 'Person',
      name: params.authorName,
      jobTitle: 'Founder & Principal Architect',
    },
    publisher: {
      '@type': 'Organization',
      name: params.publisherName,
      address: {
        '@type': 'PostalAddress',
        addressCountry: 'IN',
      },
    },
    datePublished: '2026-01-15',
    dateModified: '2026-12-05',
  };
}

export function buildLegalFaqSchema(faqs: FaqEntry[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}
