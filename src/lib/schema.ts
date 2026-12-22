import { ADDRESS, BRAND, CONTACT_EMAIL, LINKS, OWNER, PHONE_RAW, SITE } from '../config';
import type { Dict } from '../i18n/types';

export function businessSchema(d: Dict) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    '@id': `${SITE}/#business`,
    name: BRAND,
    url: `${SITE}/${d.lang}/`,
    logo: `${SITE}/img/logo-full.png`,
    image: `${SITE}/img/og.jpg`,
    email: CONTACT_EMAIL,
    telephone: PHONE_RAW,
    founder: { '@type': 'Person', '@id': `${SITE}/#ricard`, name: OWNER, sameAs: [LINKS.linkedin, LINKS.fiverr] },
    sameAs: [LINKS.linkedin, LINKS.fiverr, LINKS.trackingCheck],
    address: {
      '@type': 'PostalAddress',
      streetAddress: ADDRESS.street,
      postalCode: ADDRESS.postal,
      addressLocality: ADDRESS.city,
      addressRegion: ADDRESS.region,
      addressCountry: ADDRESS.countryCode,
    },
    areaServed: ['ES', 'DE', 'AT', 'CH'],
    knowsLanguage: ['es', 'ca', 'de', 'en'],
    description: d.home.description,
  };
}

export function personSchema(d: Dict) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': `${SITE}/#ricard`,
    name: OWNER,
    url: `${SITE}/${d.lang}/${d.routes.about}/`,
    jobTitle: d.home.eyebrow,
    image: `${SITE}/img/ricard-600.jpg`,
    worksFor: { '@id': `${SITE}/#business` },
    sameAs: [LINKS.linkedin, LINKS.fiverr],
    knowsLanguage: ['es', 'ca', 'de', 'en'],
  };
}

export function serviceSchema(d: Dict, name: string, description: string, url: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name,
    description,
    url,
    provider: { '@id': `${SITE}/#business` },
    areaServed: ['ES', 'DE', 'AT', 'CH'],
    inLanguage: d.lang,
  };
}

export function websiteSchema(d: Dict) {
  return { '@context': 'https://schema.org', '@type': 'WebSite', '@id': `${SITE}/#website`, name: BRAND, alternateName: 'RichAds', url: `${SITE}/`, inLanguage: d.lang, publisher: { '@id': `${SITE}/#business` } };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((x, i) => ({ '@type': 'ListItem', position: i + 1, name: x.name, item: `${SITE}${x.path}` })),
  };
}

export function articleSchema(d: Dict, a: { title: string; description: string; path: string; date: Date; updated?: Date }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: a.title,
    description: a.description,
    inLanguage: d.lang,
    datePublished: a.date.toISOString(),
    dateModified: (a.updated ?? a.date).toISOString(),
    mainEntityOfPage: `${SITE}${a.path}`,
    image: `${SITE}/img/og.jpg`,
    author: { '@type': 'Person', '@id': `${SITE}/#ricard`, name: OWNER, url: `${SITE}/${d.lang}/${d.routes.about}/`, sameAs: [LINKS.linkedin] },
    publisher: { '@id': `${SITE}/#business` },
  };
}
