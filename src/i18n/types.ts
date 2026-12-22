export type ServiceId = 'google-ads' | 'audit' | 'tracking' | 'leads' | 'cro' | 'consulting' | 'ai';

export interface Service {
  id: ServiceId;
  slug: string;
  name: string; // nombre corto para menús y tarjetas
  card: string; // una o dos frases para la tarjeta de la portada
  title: string; // <title>
  description: string; // meta description
  h1: string;
  lead: string;
  forWhoTitle: string;
  forWho: string[]; // situaciones en las que tiene sentido (síntomas, sin diagnóstico)
  includesTitle: string;
  includes: string[];
  howTitle?: string;
  how?: string[];
  note?: string; // párrafo final opcional
  cta: string;
}

export interface Section {
  h: string;
  p: string[]; // párrafos; se admite HTML sencillo (enlaces, <b>, <br>)
}

export interface Dict {
  lang: string;
  locale: string; // og:locale
  langName: string;
  routes: { services: string; about: string; contact: string; legal: string; privacy: string; cookies: string };
  ui: {
    skip: string;
    nav: { services: string; about: string; contact: string };
    navLabel: string;
    langLabel: string;
    ctaPrimary: string;
    whatsapp: string;
    whatsappText: string;
    moreInfo: string;
    footerLine: string;
    footerLegal: string;
    footerPrivacy: string;
    footerCookies: string;
    footerSettings: string;
    allServices: string;
    otherServices: string;
    notFoundTitle: string;
    notFoundText: string;
    notFoundBack: string;
  };
  cookie: {
    title: string;
    text: string; // admite {privacy} y {cookies}
    privacyLink: string;
    cookiesLink: string;
    necessary: string;
    statistics: string;
    marketing: string;
    accept: string;
    reject: string;
    settings: string;
    save: string;
  };
  home: {
    title: string;
    description: string;
    eyebrow: string;
    h1: string;
    lead: string;
    ctaSecondary: string;
    facts: { value: string; label: string }[];
    servicesTitle: string;
    servicesLead: string;
    howTitle: string;
    howLead: string;
    steps: { h: string; p: string }[];
    reportingNote: string;
    clientsTitle: string;
    clientsLead: string;
    aboutTitle: string;
    aboutText: string;
    aboutLink: string;
    ctaTitle: string;
    ctaText: string;
  };
  about: {
    title: string;
    description: string;
    h1: string;
    lead: string;
    paragraphs: string[];
    factsTitle: string;
    facts: string[];
    clientsTitle: string;
    clientsLead: string;
    notTitle: string;
    notText: string;
  };
  contact: {
    title: string;
    description: string;
    h1: string;
    lead: string;
    direct: string;
    name: string;
    email: string;
    company: string;
    website: string;
    phone: string;
    service: string;
    serviceAny: string;
    message: string;
    privacy: string; // admite {privacy}
    submit: string;
    thanks: string;
    errEmail: string;
    errPrivacy: string;
    errSend: string; // admite {email}
    orDirect: string;
    emailLabel: string;
    replyNote: string;
  };
  legal: { title: string; description: string; h1: string; sections: Section[] };
  privacy: { title: string; description: string; h1: string; updated: string; sections: Section[] };
  cookies: {
    title: string;
    description: string;
    h1: string;
    intro: string[];
    tableHead: { name: string; provider: string; purpose: string; duration: string; type: string };
    rows: { name: string; provider: string; purpose: string; duration: string; type: string }[];
    after: Section[];
  };
  services: Service[];
}
