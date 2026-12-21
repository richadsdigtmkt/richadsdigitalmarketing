import { defineConfig } from 'astro/config';

export default defineConfig({
  site: process.env.SITE_URL || 'https://richadsdigitalmarketing.com',
  base: process.env.BASE_PATH || '/',
});
