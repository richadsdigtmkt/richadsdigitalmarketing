// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

const SITE_URL = process.env.SITE_URL || 'https://richadsdigitalmarketing.com';
const BASE_PATH = process.env.BASE_PATH ?? '/';

export default defineConfig({
  site: SITE_URL,
  base: BASE_PATH,
  trailingSlash: 'always',
  integrations: [
    sitemap({
      filter: (page) => !/\/404\/?$/.test(page) && page.replace(/\/$/, '') !== SITE_URL.replace(/\/$/, ''),
      i18n: { defaultLocale: 'es', locales: { es: 'es-ES', ca: 'ca-ES', de: 'de-DE', en: 'en' } },
    }),
  ],
});
