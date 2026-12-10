import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Selected work: one Markdown file per project in src/content/work/. The text under the front matter is the
// project description. `status: draft` keeps a project out of the live site (it still shows, marked as a
// placeholder, on preview builds). Only fill in what is real: empty fields are simply not shown.
const work = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/work' }),
  schema: z.object({
    title: z.string(),                       // the campaign or reel name
    status: z.enum(['published', 'draft']),
    order: z.number(),                       // position in the list
    brand: z.string().optional(),
    showBrand: z.boolean().default(false),   // the brand name is shown only with the brand's OK
    category: z.string().optional(),         // e.g. Food, Fashion, Fragrance
    format: z.string().optional(),           // e.g. Reel · Before and after
    year: z.string().optional(),
    credit: z.string().optional(),
    poster: z.string().optional(),           // /work/... image (9:16)
    clip: z.string().optional(),             // short silent loop for the preview
    video: z.string().optional(),            // the full film
    concept: z.string().optional(),          // the idea, one or two sentences
    production: z.array(z.string()).optional(),
    deliverables: z.array(z.string()).optional(),
    results: z.array(z.object({ label: z.string(), value: z.string() })).optional(),
  }),
});

export const collections = { work };
