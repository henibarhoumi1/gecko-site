import { getCollection, type CollectionEntry } from 'astro:content';
// Only projects marked `status: published` are built. A project marked `draft` does not exist on the site at all
// (no card, no page, no sitemap entry) until it is published.
export type Project = CollectionEntry<'work'>;
export const getWork = async (): Promise<Project[]> =>
  (await getCollection('work', (p) => p.data.status === 'published')).sort((a, b) => a.data.order - b.data.order);
