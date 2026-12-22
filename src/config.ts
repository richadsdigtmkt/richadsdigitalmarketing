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

export const LANGS = ['es', 'ca', 'de', 'en'] as const;
export type Lang = (typeof LANGS)[number];
export const DEFAULT_LANG: Lang = 'es';

// Clientes que se pueden nombrar como referencia (aprobado por Ricard el 22/12/2026).
export const CLIENTS = ['Betten', 'Graphodata', 'Zürich Laser', 'Data Unit', 'Konsolen Reparatur', 'FTW Gaming', 'TOWASAN'];

export const LINKS = {
  trackingCheck: 'https://tracking-check.de/',
  linkedin: 'https://www.linkedin.com/in/ricardworks/',
  fiverr: 'https://www.fiverr.com/richadsdigmkt',
};

// Valoración en Fiverr (comprobada el 22/12/2026 con el conector de Fiverr). Actualizar de vez en cuando.
export const FIVERR = { rating: '4,9', ratingEn: '4.9', reviews: 131, level: 'Pro · Top Rated' };
