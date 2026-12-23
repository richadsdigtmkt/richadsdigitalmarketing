// Datos editables de la web. Cambia aquí contacto, medición y formulario.

export const BRAND = 'RichAds Digital Marketing';
export const OWNER = 'Ricard Rodríguez Parra';
export const SITE = 'https://richadsdigitalmarketing.com';
export const CONTACT_EMAIL = 'richadsdigitalmarketing@gmail.com';
export const PHONE = '+34 693 690 011';
export const PHONE_RAW = '+34693690011';
export const WHATSAPP = '34693690011';
export const NIF = 'ES46720960W';
export const ADDRESS = {
  street: 'Carrer Navarra 67, 2º 1ª',
  postal: '08320',
  city: 'El Masnou',
  region: 'Barcelona',
  countryCode: 'ES',
};

// Contenedor de Google Tag Manager. GA4 y Google Ads se configuran dentro de GTM.
// Vacío = sin medición ni banner de cookies.
export const GTM_ID: string = (import.meta.env.PUBLIC_GTM_ID as string) ?? 'GTM-WGNPLB7Z';

// Clave de localStorage donde se guarda la elección de cookies.
export const CONSENT_KEY = 'ra_consent';

// Formulario: usa el mismo servidor que Tracking-Check (Cloud Run), que guarda el contacto
// en la hoja "Tracking-Check Leads" y avisa al Gmail. El dominio tiene que estar en ALLOWED_ORIGINS.
export const LEAD_API = 'https://tracking-check-1065360973123.europe-west1.run.app';

// Herramienta de competencia en Google Ads (servicio competencia-check en Cloud Run, repo tracking-check, carpeta competencia/).
// Vacío = la página se ve pero el análisis no se lanza.
export const COMPETENCIA_API = '';

export const LANGS = ['es', 'ca', 'de', 'en'] as const;
export type Lang = (typeof LANGS)[number];
export const DEFAULT_LANG: Lang = 'es';

// Clientes que se pueden nombrar como referencia (aprobado por Ricard el 22/12/2026).
export const CLIENTS = ['SpeicherArt', 'Konsolen Reparatur', 'Graphodata', 'Data Unit', 'Zürich Laser', 'Friedmann Forklifts', 'HKK Bionics', 'Betten', 'TOWASAN', 'FTW Gaming', 'āsmi Ayurveda', 'Belvano'];

/** Logos de clientes (public/img/clients), en gris y atenuados en la web. */
export const CLIENT_LOGOS: { name: string; file: string; w: number }[] = [
  { name: 'SpeicherArt', file: 'speicherart', w: 243 },
  { name: 'Konsolen Reparatur', file: 'konsolen', w: 420 },
  { name: 'Graphodata Trademark', file: 'graphodata', w: 400 },
  { name: 'Data Unit', file: 'dataunit', w: 96 },
  { name: 'Zürich Laser', file: 'zurichlaser', w: 420 },
  { name: 'Friedmann Forklifts', file: 'friedmann', w: 344 },
  { name: 'HKK Bionics', file: 'hkk', w: 226 },
  { name: 'Betten', file: 'betten', w: 312 },
  { name: 'TOWASAN', file: 'towasan', w: 95 },
  { name: 'FTW Gaming', file: 'ftw', w: 92 },
  { name: 'āsmi Ayurveda', file: 'asmi', w: 220 },
  { name: 'Belvano', file: 'belvano', w: 420 },
];

/** Reseñas reales de Fiverr (texto original, sin editar). */
export type Review = { id: string; user: string; country: string; date: string; lang: 'es' | 'de' | 'en'; stars: number; text: string; excerpt?: boolean };
export const REVIEWS: Review[] = [
  { id: 'mybabywish', user: 'mybabywish', country: 'CH', date: '2026-07', lang: 'de', stars: 5, text: 'Die Zusammenarbeit war durchgehend professionell und angenehm. Ricard arbeitet strukturiert, erklärt seine Optimierungen klar und verständlich und geht auf unsere fachlichen Rahmenbedingungen ein. Besonders schätze ich, dass er bei strategischen Fragen vorher Rücksprache hält, statt eigenmächtig umzusetzen. Antworten kommen schnell, die Datenanalyse ist fundiert. Klare Empfehlung und gern wieder.' },
  { id: 'orellwitzig', user: 'orellwitzig', country: 'CH', date: '2026-03', lang: 'en', stars: 5, text: "Been working with Ricard for a while now and honestly couldn't be happier. Our Google Ads campaigns run smoothly, the results are consistently good, and I never have to worry about anything. Does great work, communicates well, and just gets it done" },
  { id: 'pauledenton', user: 'pauledenton', country: 'CA', date: '2026-05', lang: 'en', stars: 5, excerpt: true, text: 'Ricard has been exceptional to work with. He successfully implemented and managed Google Ads campaigns for our company across three different European countries, which has been vital to our European expansion. From the beginning, Ricard demonstrated strong technical expertise, excellent communication, and a clear understanding of international digital marketing.' },
  { id: 'ftw_gaming', user: 'ftw_gaming', country: 'DE', date: '2026-02', lang: 'de', stars: 5, text: 'Ich arbeite jetzt fast 1 Jahr mit Richard und es ist wirklich super. Die schneller Kontakt und ist immer proaktiv an der Sache. Macht sich auch Gedanken zu Optimierungen. Zudem hat er vollumfänglich das tracking eingerichtet was von vielen Agenturen abgelehnt wurde. Ich kann Richard daher nur empfehlen. Besonders wenn man Anfänger ist, ist die Preis/ Leistung unschlagbar' },
  { id: 'vdcloud', user: 'vdcloud', country: 'ES', date: '2025-10', lang: 'es', stars: 5, text: 'Ricard fue muy atento y desempeñó su labor de manera excelente. En todo momento explicó el proceso con claridad y actuó de forma muy profesional.' },
  { id: 'uivana', user: 'uivana', country: 'ES', date: '2025-04', lang: 'es', stars: 5, text: 'Su trabajo fue muy rápido y profesional. Analizó rápidamente las necesidades de las campañas y elaboró un plan estratégico muy acertado.' },
];

export const LINKS = {
  trackingCheck: 'https://tracking-check.de/',
  linkedin: 'https://www.linkedin.com/in/ricardworks/',
  fiverr: 'https://www.fiverr.com/richadsdigmkt',
};

// Valoración en Fiverr (comprobada el 22/12/2026 con el conector de Fiverr). Actualizar de vez en cuando.
export const FIVERR = { rating: '4,9', ratingEn: '4.9', reviews: 131, level: 'Pro · Top Rated' };
