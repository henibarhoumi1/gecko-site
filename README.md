# GECKO website

The public site for GECKO Creative Studio, Tunis. English, static, built with [Astro](https://astro.build), served by Cloudflare.
Website V2 (December 2026), in the "paper and ink" identity shared with Gecko's documents.

## Run it

```
npm install
npm run dev      # http://localhost:4321/en/
npm run build    # static files in dist/
```

## Where things live

| What | File |
|---|---|
| Monthly plans (Presence, Growth, Custom) and the lines under them | `src/data/plans.ts` |
| How a month works, work around the month, how we work, who it's for | `src/data/offer.ts` |
| Questions (home and Offer) | `src/data/faq.ts` |
| Contact details, Web3Forms key, client workspace address | `src/data/site.ts` |
| Project types and budget ranges in the enquiry form | `src/data/enquiry.ts` |
| Work: one Markdown file per project | `src/content/work/*.md` (copy `_template.md`; fields in `src/content.config.ts`) |
| Reels and posters | `public/work/` |
| Photographs (the site makes WebP sizes itself) | `src/assets/photos/` |
| Logo SVGs (lockup, short), stitched gecko | `src/assets/brand/` |
| Colours, the seven type sizes, boxes, buttons, forms | `src/styles/site.css` (rules at the top) |
| Pages: home, offer, work, studio, contact, join, privacy | `src/pages/[lang]/` |
| Shared blocks: section head, plans, month, workspace, questions, closing field | `src/components/` |
| Where enquiries go | `src/scripts/intake.ts` |
| Motion: section links, reveals, films on screen (no scroll library, no frame loop) | `src/scripts/motion.ts` |
| Share image (1200×630) | `public/og.png` |

### Add or publish a project

Copy a file in `src/content/work/`, change the fields, put the reel and poster in `public/work/`.
`status: draft` keeps it off the site entirely (no card, no page). `status: published` puts it on the Work page and gives it its own page at `/en/work/<file-name>/`.
`showBrand: true` only with the brand's written OK.

## Fonts

- **Instrument Serif** (titles, names, emphasis) and **Archivo** (everything you read, normal width): SIL Open Font
  License, `public/fonts/OFL-*.txt`. Latin subsets, self-hosted. Only the `***` stars use Archivo at 125% width, 900.
- Arabic: a matching Arabic face is still to choose before the Arabic version.

## Enquiries

The contact form saves each enquiry as a website lead in GECKO's Pipeline in the Gecko app (repo `gecko-ops`,
Supabase function `submit_website_lead`). Builds of `main` write to the live database, every other build to the
testing one. "Sent" only shows once the enquiry is saved. If saving fails: with a Web3Forms key in
`site.formKey` it is emailed; without one, the visitor gets WhatsApp with the enquiry filled in.

## Hosting

Cloudflare Workers serves `dist/` (`wrangler.jsonc`) on `gecko-creative.com`. Security headers: `public/_headers`.
Redirects: `public/_redirects` (`/` to `/en/`, French addresses to English for now, old Services and Packages
to Offer, pages of the previous site to the matching page). Build variable `PUBLIC_LIVE=1` on the live build hides draft projects.

The previous site (French and English, pricing, solutions, FAQ…) is kept on the branch `archive/site-v3`.

## Making changes

- `main` is the live site: Cloudflare Workers Builds deploys every push to `main` to gecko-creative.com within a minute or two.
  Work on a branch and open a pull request; Cloudflare builds a preview for it and the `check` workflow must be green before merging.
- Commit messages say what changed ("Header: short logo on scroll"), not "f" or "k", so a bad change can be found and reverted.
- Local design tools that inject scripts into pages (impeccable live, for example) must be stopped and their changes to
  `src/layouts/Base.astro` undone before committing. `.impeccable/` is ignored, and the check fails if a page loads anything from localhost.

## Still open

- A free Web3Forms key in `site.formKey`, so every enquiry is also emailed.
- The first real projects in `src/content/work/` (the Work page shows a short note until then).
- French, then Arabic (add the locale in `src/i18n/locales.ts` and the copy; Arabic needs its font).
