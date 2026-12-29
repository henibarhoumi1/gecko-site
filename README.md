# GECKO website

The public site for GECKO Creative Studio, Tunis. English and French, static, built with [Astro](https://astro.build), served by Cloudflare.
Website V2 (December 2026), in the "Powder room" identity shared with Gecko's documents.

## Run it

```
npm install
npm run dev      # http://localhost:4321/en/
npm run build    # static files in dist/
```

## Where things live

| What | File |
|---|---|
| Plans (Test, Presence, Growth, Custom): promise, price, what's in, what's apart | `src/data/plans.ts` |
| The goals we work towards, how a month works, work around the month, who it's for | `src/data/offer.ts` |
| Questions, in six groups (all on Offer; the ones marked `home` on the home page) | `src/data/faq.ts` |
| The trade pages: Pilates and wellness, food, fashion | `src/data/niches.ts` (words), `src/components/Scene.astro` (drawings) |
| Every line of the site in French, beside its English | `src/i18n/copy.txt` (one line each: `English¦Français`) |
| Contact details, Web3Forms key, client portal address | `src/data/site.ts` |
| Project types and budget ranges in the enquiry form | `src/data/enquiry.ts` |
| Work: one Markdown file per project | `src/content/work/*.md` (copy `_template.md`; fields in `src/content.config.ts`) |
| Reels and posters | `public/work/` |
| The three Gecko reels (Pilates, food, fashion) and the photograph in the client portal (`shot-7.webp`) | `public/work/reels/` (words, timing and pictures in `tools/reel/film.html`; made by `tools/reel/make.sh`) |
| Photographs (the site makes WebP sizes itself) | `src/assets/photos/` |
| Logo SVGs (lockup, short), stitched gecko | `src/assets/brand/` |
| Colours, the eight type sizes, boxes, buttons, forms | `src/styles/site.css` (rules at the top) |
| Pages: home, offer, work, studio, contact, join, privacy; `[niche].astro` makes `/pilates/`, `/food/`, `/fashion/` | `src/pages/[lang]/` |
| Shared blocks: section head, goals, plans, month, client portal (`Portal.astro`), questions, closing field | `src/components/` |
| Where enquiries go | `src/scripts/intake.ts` |
| Motion: section links, reveals, films on screen (no scroll library, no frame loop) | `src/scripts/motion.ts` |
| Share images (1200×630), one per page and language | `public/og/` (made by `tools/share/render.py`) |

### Add or publish a project

Copy a file in `src/content/work/`, change the fields, put the reel and poster in `public/work/`.
`status: draft` keeps it off the site entirely (no card, no page). `status: published` puts it on the Work page and gives it its own page at `/en/work/<file-name>/`.
`showBrand: true` only with the brand's written OK.

## Fonts

- **Instrument Serif** (titles, names, emphasis) and **Instrument Sans** (everything you read): SIL Open Font
  License, `public/fonts/OFL-*.txt`. Latin subsets, self-hosted.

## Languages

Every page exists at `/en/` and `/fr/`. The code is written in English: `t('Start a project')` looks that exact line up
in `src/i18n/copy.txt` and returns the page's language. To change a translation, edit its line there. To change an English line,
change it in the page or data file **and** in the first column of `copy.txt`. A line that is missing stops the build, so a page never
ships half translated. `*word*` is the stressed word: set in italic.
`/` opens the language someone chose last time, or their browser's, or English (`src/pages/index.astro`).

## Enquiries

The contact form saves each enquiry as a website lead in GECKO's Pipeline in the Gecko app (repo `gecko-ops`,
Supabase function `submit_website_lead`). Builds of `main` write to the live database, every other build to the
testing one. "Sent" only shows once the enquiry is saved. If saving fails: with a Web3Forms key in
`site.formKey` it is emailed; without one, the visitor gets WhatsApp with the enquiry filled in.

## Hosting

Cloudflare Workers serves `dist/` (`wrangler.jsonc`) on `gecko-creative.com`. Security headers: `public/_headers`.
Redirects: `public/_redirects` (old French addresses to their new French page, old Services and Packages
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
