# richadsdigitalmarketing.com

Web corporativa de RichAds Digital Marketing (Ricard Rodríguez Parra).

- Astro estático en cuatro idiomas (es, ca, de, en) con rutas traducidas. Publicado en GitHub Pages con GitHub Actions (`.github/workflows/pages.yml`).
- Dominio registrado en Infoal; DNS en Cloudflare (cuenta richadsdigitalmarketing@gmail.com), registros en "Solo DNS" hacia GitHub Pages.
- Textos: `src/i18n/es.ts`, `ca.ts`, `de.ts`, `en.ts`. Datos de contacto, GTM y clientes: `src/config.ts`.
- Medición: GTM-WGNPLB7Z con Consent Mode v2 avanzado (todo denegado por defecto) y banner propio (`src/components/ConsentBanner.astro`), clave `ra_consent`.
- Formulario: usa el servidor de Tracking-Check en Cloud Run (`/api/form-token` y `/api/lead`, source `kontakt`). El dominio tiene que estar en ALLOWED_ORIGINS del servicio.
- Eventos en el dataLayer: `generate_lead` (formulario), `whatsapp_click`, `email_click`, `consent_update`.

## Local

```
npm ci
npm run dev
```
