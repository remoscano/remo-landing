import { getCollection, type CollectionEntry } from 'astro:content';
import { routes, type Lang } from './ui';

type Post = CollectionEntry<'insights'>;
export const postSlug = (p: Post) => p.id.split('/').pop()!;
export const postUrl = (p: Post) => `${routes.insights[p.data.lang]}${postSlug(p)}/`;

// URL della versione nell'altra lingua (se esiste), per hreflang e cambio lingua
export async function postAlternates(p: Post): Promise<Partial<Record<Lang, string>>> {
  const all = await getCollection('insights', (x) => x.data.translationKey === p.data.translationKey && !x.data.draft);
  return Object.fromEntries(all.map((x) => [x.data.lang, postUrl(x)]));
}
export const readingTime = (body = '') => Math.max(1, Math.round(body.split(/\s+/).length / 220));
