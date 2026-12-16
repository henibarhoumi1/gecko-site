# GECKO website

The public site for GECKO Creative Studio, Tunis. English, static, built with [Astro](https://astro.build), served by Cloudflare.
Website V1 (December 2026), in the brand world v1 identity.

## Run it

```
npm install
npm run dev      # http://localhost:4321/en/
npm run build    # static files in dist/
```

## Where things live

| What | File |
|---|---|
| Every heading and line on the home page | `src/data/home.ts` |
| The services list (add a line to add a service) | `src/data/services.ts` |
| Packages (Creative Test, Regular, Pro, Creative Partner) and their notes | `src/data/packages.ts` |
| Contact details, Web3Forms key, client login address | `src/data/site.ts` |
| Project types and budget ranges in the enquiry form | `src/data/enquiry.ts` |
| Selected work: one Markdown file per project | `src/content/work/*.md` (fields explained in `src/content.config.ts`) |
| Reels and posters | `public/work/` |
| Photographs (the site makes AVIF/WebP sizes itself) | `src/assets/photos/` |
| Header logo (one-line and short, black PNGs sized for the header) | `public/brand/` |
| Footer logo SVGs (lockup, short), stitched gecko | `src/assets/brand/` |
| Colours, type, buttons, shared styles | `src/styles/site.css` |
| Home page sections | `src/components/home/` |
| Pages: work, services, packages, studio, contact, join, privacy | `src/pages/[lang]/` |
| The camera HUD (readouts, dither field, viewfinder, end of take, page heads) | `src/components/hud/` |
| Header, footer, logo | `src/components/` |
| Where enquiries go | `src/scripts/intake.ts` |
| Motion: smooth scroll, glitch, block reveals, bands, rings | `src/scripts/motion.ts` |
| Bands, strip, rings | `src/components/Bands.astro`, `Strip.astro`, `Ring.astro` |

### Add or publish a project

Copy a file in `src/content/work/`, change the fields, put the reel and poster in `public/work/`.
`status: draft` keeps it off the site entirely (no card, no page). `status: published` puts it on the home page and gives it its own page at `/en/work/<file-name>/`.
`showBrand: true` only with the brand's written OK.

## Fonts

- **Instrument Serif** (logo, headlines, names) and **Archivo** (everything you read): SIL Open Font License,
  `public/fonts/OFL-*.txt`. Latin subsets, self-hosted.
- **The loud voice** (the statement and the price) runs in Archivo at 125% width, weight 900.
  The brand face for it is **Monument Extended** (Pangram Pangram). GECKO's copy is personal-use only and may not be
  redistributed, so it is **not in this repo**. After buying a commercial web licence, follow the note at the top
  of `src/styles/site.css` (one `@font-face` and one variable).
- Fraunces is no longer used.

## Enquiries

The contact form saves each enquiry as a website lead in GECKO's Pipeline in the Gecko app (repo `gecko-ops`,
Supabase function `submit_website_lead`). Builds of `main` write to the live database, every other build to the
testing one. "Sent" only shows once the enquiry is saved. If saving fails: with a Web3Forms key in
`site.formKey` it is emailed; without one, the visitor gets WhatsApp with the enquiry filled in.

## Hosting

Cloudflare Workers serves `dist/` (`wrangler.jsonc`) on `gecko-creative.com`. Security headers: `public/_headers`.
Redirects: `public/_redirects` (`/` to `/en/`, French addresses to English for now, pages of the previous site to
the matching home section). Build variable `PUBLIC_LIVE=1` on the live build hides draft projects.

The previous site (French and English, pricing, solutions, FAQ…) is kept on the branch `archive/site-v3`.

## Making changes

- `main` is the live site: Cloudflare Workers Builds deploys every push to `main` to gecko-creative.com within a minute or two.
  Work on a branch and open a pull request; Cloudflare builds a preview for it and the `check` workflow must be green before merging.
- Commit messages say what changed ("Header: short logo on scroll"), not "f" or "k", so a bad change can be found and reverted.
- Local design tools that inject scripts into pages (impeccable live, for example) must be stopped and their changes to
  `src/layouts/Base.astro` undone before committing. `.impeccable/` is ignored, and the check fails if a page loads anything from localhost.

## Still open

- A free Web3Forms key in `site.formKey`, so every enquiry is also emailed.
- A commercial Monument Extended web licence, if the loud voice should use it.
- French version (add `'fr'` in `src/i18n/locales.ts` and French copy).
