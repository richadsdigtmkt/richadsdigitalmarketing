import type { Dict, ServiceId } from '../i18n/types';
import { LANGS, type Lang } from '../config';
import { es } from '../i18n/es';
import { ca } from '../i18n/ca';
import { de } from '../i18n/de';
import { en } from '../i18n/en';

export const DICTS: Record<Lang, Dict> = { es, ca, de, en };

export type PageKey = 'home' | 'services' | 'cases' | 'about' | 'contact' | 'legal' | 'privacy' | 'cookies';

const base = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Ruta (sin base) de una página en un idioma. */
export function pathFor(lang: Lang, page: PageKey, serviceId?: ServiceId): string {
  const d = DICTS[lang];
  if (page === 'home') return `/${lang}/`;
  if (page === 'services' && serviceId) {
    const s = d.services.find((x) => x.id === serviceId)!;
    return `/${lang}/${d.routes.services}/${s.slug}/`;
  }
  return `/${lang}/${d.routes[page]}/`;
}

/** Misma página en todos los idiomas, para hreflang y el selector de idioma. */
export function alternates(page: PageKey, serviceId?: ServiceId): Record<Lang, string> {
  return Object.fromEntries(LANGS.map((l) => [l, pathFor(l, page, serviceId)])) as Record<Lang, string>;
}

export const url = (p: string) => `${base}${p}`;

/** Sustituye {clave} por valores. */
export function fill(text: string, vars: Record<string, string>): string {
  return text.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? vars[k] : m));
}

export function waUrl(d: Dict, phone: string): string {
  return `https://wa.me/${phone}?text=${encodeURIComponent(d.ui.whatsappText)}`;
}
