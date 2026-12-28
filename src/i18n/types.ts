export type ServiceId = 'ai' | 'ads' | 'seo' | 'tracking' | 'leads' | 'cro' | 'social' | 'consulting';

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

export interface CaseStudy {
  client?: string; // nombre del cliente (solo clientes aprobados)
  url?: string;
  image?: string; // nombre base en public/img, p. ej. case-graphodata
  stat?: { v: string; l: string }; // cifra destacada cuando el caso va sin nombre ni imagen
  ai?: string; // cómo se usó la IA
  aiShort?: string; // resumen de una frase para la portada
  blocks?: { h: string; p: string }[]; // trabajo por apartados; si existe, sustituye a work
  tools?: string[];
  sector: string;
  market: string;
  services: string;
  title: string;
  situation: string;
  work?: string;
  result: string;
}

export interface Section {
  h: string;
  p: string[]; // párrafos; se admite HTML sencillo (enlaces, <b>, <br>)
}

export interface Dict {
  lang: string;
  locale: string; // og:locale
  langName: string;
  routes: { services: string; cases: string; about: string; contact: string; legal: string; privacy: string; cookies: string };
  ui: {
    skip: string;
    nav: { services: string; cases: string; about: string; contact: string };
    linkedin: string;
    fiverr: string;
    fiverrShort: string;
    navLabel: string;
    langLabel: string;
    themeLabel: string;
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
    modesTitle: string;
    modesLead: string;
    modes: { h: string; p: string; tag: string }[];
    servicesTitle: string;
    servicesLead: string;
    casesTitle: string;
    casesLead: string;
    casesLink: string;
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
  reviews: {
    title: string;
    lead: string;
    link: string;
    translation: string;
    excerpt: string;
    months: string[];
    countries: Record<string, string>;
    t: Record<string, string>;
  };
  blog: { nav: string; title: string; description: string; h1: string; lead: string; read: string; minutes: string; updated: string; service: string; related: string; };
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
    linkedinText: string;
  };
  cases: {
    title: string;
    description: string;
    h1: string;
    lead: string;
    labels: { situation: string; work: string; result: string; ai: string; tools: string };
    note: string;
    items: CaseStudy[];
    moreTitle: string;
    moreLead: string;
    more: CaseStudy[];
    aiTitle: string;
    aiLead: string;
    aiPoints: { h: string; p: string }[];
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
