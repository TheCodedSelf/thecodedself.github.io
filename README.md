# The Coded Self

Keegan Rush's personal site at https://www.thecodedself.com, built with [Astro](https://astro.build). The home page introduces Keegan and his mobile release consulting; the original blog, The Coded Self, lives on as the writing archive at `/blog/`.

## Where things live

- Home page copy: `src/pages/index.astro`. It summarizes each service and links to its page.
- Service pages: `src/pages/mobile-releases.astro` (the lead offer, in full), `ready-to-ship.astro`, `apple-app-rescue.astro` and `software-projects.astro`, sharing `src/layouts/ServiceLayout.astro`. Their titles, URLs and one-line summaries live in `src/site.ts` (`leadService`, `otherServices`), which the home page, sitemap and "More ways I can help" lists read.
- Contact buttons (email links): `src/components/ContactLinks.astro`.
- Writing archive: `/blog/`, `/blog/page2/`…; posts keep their original URLs.
- Old paths that moved (`/about/`, `/work-with-me/`, `/page2/`…) redirect via `redirects` in `astro.config.mjs`.

## Run locally

Requires Node 22 or newer.

1. `npm install`
2. `npm run dev`, then open http://localhost:4321

## Write a post

Add `src/content/posts/YYYY-MM-DD-Some-Title.md`:

```md
---
title: "Some Title"
date: 2026-12-11
slug: "some-title"
---
```

`slug` is the post's public URL (`/some-title/`). Never change it for a published post: links elsewhere depend on it.

## Check before publishing

- `npm run build && npm run verify-urls`: confirms every URL the old Jekyll site published (`scripts/legacy-urls.txt`) still exists as a page or redirect, the current archive pages exist, and internal links (including redirect targets) resolve.
- `npm run check`: type-checks the site.
- `npm run favicons`: after editing `public/favicon.svg`, rebuilds `favicon.ico` and `apple-touch-icon.png` from it. Commit all three.

## Deploy

Pushing to `master` builds and deploys through GitHub Actions (`.github/workflows/deploy.yml`).

## Settings

Site name, blog name, contact address, navigation, social links and the GA4 measurement ID live in `src/site.ts`.
