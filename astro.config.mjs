// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

const SITE_URL = process.env.SITE_URL || 'https://richadsdigitalmarketing.com';
const BASE_PATH = process.env.BASE_PATH ?? '/';

// Direcciones de la web antigua que redirigen (src/layouts/Redirect.astro): fuera del sitemap.
const LEGACY = ['/contacto/', '/servicios/', '/de/dienstleistungen/'];

export default defineConfig({
  site: SITE_URL,
  base: BASE_PATH,
  trailingSlash: 'always',
  integrations: [
    sitemap({
      filter: (page) => !/\/404\/?$/.test(page) && page.replace(/\/$/, '') !== SITE_URL.replace(/\/$/, '') && !LEGACY.includes(new URL(page).pathname),
      i18n: { defaultLocale: 'es', locales: { es: 'es-ES', ca: 'ca-ES', de: 'de-DE', en: 'en' } },
    }),
  ],
});
