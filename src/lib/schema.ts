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
    founder: { '@type': 'Person', name: OWNER, sameAs: [LINKS.linkedin] },
    sameAs: [LINKS.linkedin],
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
    name: OWNER,
    jobTitle: d.home.eyebrow,
    image: `${SITE}/img/ricard-600.jpg`,
    worksFor: { '@id': `${SITE}/#business` },
    sameAs: [LINKS.linkedin],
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
