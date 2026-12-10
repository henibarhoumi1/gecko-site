import { getCollection, type CollectionEntry } from 'astro:content';
// Live builds (PUBLIC_LIVE=1, set on Cloudflare) show published projects only. Preview builds also show
// drafts, clearly marked as placeholders, so new projects can be prepared before they go public.
export const live = import.meta.env.PUBLIC_LIVE === '1';
export type Project = CollectionEntry<'work'>;
export const getWork = async (): Promise<Project[]> =>
  (await getCollection('work', (p) => p.data.status === 'published' || !live)).sort((a, b) => a.data.order - b.data.order);
export const isDraft = (p: Project) => p.data.status === 'draft';
