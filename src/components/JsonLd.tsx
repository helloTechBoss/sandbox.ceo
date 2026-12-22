const BASE = 'https://www.sandbox.ceo';

export function WebSiteJsonLd() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Sandbox Group',
    alternateName: ['Sandbox.CEO', 'Sandbox Corporate Services'],
    url: BASE,
    inLanguage: ['zh-Hant', 'en', 'zh-Hans'],
    publisher: {
      '@type': 'Organization',
      name: 'Sandbox Group',
      url: BASE,
    },
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />;
}

export function OrgJsonLd() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': ['Organization', 'LocalBusiness', 'FinancialService'],
    name: 'Sandbox Group',
    legalName: 'Tech Boss Limited',
    alternateName: ['Sandbox Corporate Services', 'Tech Boss Limited', 'Sandbox.CEO'],
    url: BASE,
    logo: `${BASE}/logo.png`,
    image: `${BASE}/opengraph-image`,
    description: 'Hong Kong compliance and licensing specialists — MSO, SFC, AML, TCSP corporate services and RegTech solutions.',
    telephone: '+85292318254',
    email: 'hello@sandbox.ceo',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Room 1002B, 10/F, Metro Centre II, 21 Lam Hing Street',
      addressLocality: 'Kowloon Bay',
      addressRegion: 'Kowloon',
      addressCountry: 'HK',
    },
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '09:00',
      closes: '18:00',
    },
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'customer service',
      telephone: '+85292318254',
      email: 'hello@sandbox.ceo',
      availableLanguage: ['Chinese', 'English'],
    },
    hasCredential: {
      '@type': 'EducationalOccupationalCredential',
      credentialCategory: 'Trust or Company Service Provider (TCSP) Licence',
      identifier: 'TC011116',
      recognizedBy: {
        '@type': 'GovernmentOrganization',
        name: 'Companies Registry, Hong Kong SAR',
      },
    },
    knowsAbout: [
      'Hong Kong MSO Licence Application & Renewal',
      'Money Service Operator (MSO) Acquisition & Form 4 Approval',
      'SFC Licensing Hong Kong (Type 1–9)',
      'AML/CFT Compliance & Inspection Readiness',
      'Hong Kong TCSP & Company Secretarial Services',
      'DPMS Registration Hong Kong',
      'Regulatory Technology (RegTech)',
    ],
    areaServed: { '@type': 'Country', name: 'Hong Kong' },
    serviceArea: { '@type': 'Country', name: 'Hong Kong' },
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />;
}

export function ServiceJsonLd({ name, description, url }: { name: string; description: string; url: string }) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name,
    description,
    url: url.startsWith('http') ? url : `${BASE}${url}`,
    provider: {
      '@type': 'Organization',
      name: 'Sandbox Group',
      url: BASE,
    },
    areaServed: { '@type': 'Country', name: 'Hong Kong' },
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />;
}

export function BreadcrumbJsonLd({ items }: { items: { name: string; item: string }[] }) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((crumb, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: crumb.name,
      item: crumb.item,
    })),
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />;
}

export function FaqPageJsonLd({ faqs }: { faqs: { question: string; answer: string }[] }) {
  if (!faqs.length) return null;
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(f => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })),
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />;
}

export function ArticleJsonLd({ title, description, slug, publishedAt, modifiedAt, url, inLanguage, section }: {
  title: string; description: string; slug: string; publishedAt?: Date | null; modifiedAt?: Date | null;
  url?: string; inLanguage?: string; section?: string;
}) {
  const pageUrl = url ?? `${BASE}/insights/${slug}`;
  const effectiveModified =
    publishedAt && modifiedAt && modifiedAt < publishedAt
      ? publishedAt
      : (modifiedAt ?? publishedAt);
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: title,
    description,
    url: pageUrl,
    mainEntityOfPage: { '@type': 'WebPage', '@id': pageUrl },
    inLanguage,
    articleSection: section || undefined,
    image: `${BASE}/opengraph-image`,
    datePublished: publishedAt?.toISOString(),
    dateModified: effectiveModified?.toISOString(),
    author: { '@type': 'Organization', name: 'Sandbox Group Compliance Team', url: `${BASE}/about` },
    publisher: {
      '@type': 'Organization',
      name: 'Sandbox Group',
      logo: { '@type': 'ImageObject', url: `${BASE}/logo.png` },
    },
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />;
}

export function WebPageJsonLd({ name, description, url, inLanguage, dateModified }: {
  name: string; description: string; url: string; inLanguage?: string; dateModified?: string;
}) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name,
    description,
    url: url.startsWith('http') ? url : `${BASE}${url}`,
    ...(inLanguage ? { inLanguage } : {}),
    ...(dateModified ? { dateModified } : {}),
    publisher: {
      '@type': 'Organization',
      name: 'Sandbox Group',
      legalName: 'Tech Boss Limited',
      url: BASE,
    },
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />;
}
