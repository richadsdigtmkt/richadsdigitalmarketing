import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from '../config';

export type Post = CollectionEntry<'blog'>;
export const postLang = (p: Post) => p.id.split('/')[0] as Lang;
export const postSlug = (p: Post) => p.id.split('/')[1];
export const minutes = (p: Post) => Math.max(1, Math.round((p.body ?? '').split(/\s+/).length / 200));

/** Artículos publicados, del más nuevo al más antiguo. Los borradores solo salen con PREVIEW_DRAFTS=1. */
export async function getPosts(lang?: Lang): Promise<Post[]> {
  const drafts = process.env.PREVIEW_DRAFTS === '1';
  const all = await getCollection('blog', (p) => (drafts || !p.data.draft) && (!lang || p.id.startsWith(`${lang}/`)));
  return all.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}
