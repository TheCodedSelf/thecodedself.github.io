# The Coded Self

Keegan Rush's blog at https://www.thecodedself.com, built with [Astro](https://astro.build).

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

- `npm run build && npm run verify-urls`: confirms every URL the old Jekyll site published (`scripts/legacy-urls.txt`) still exists and internal links resolve.
- `npm run check`: type-checks the site.

## Deploy

Pushing to `master` builds and deploys through GitHub Actions (`.github/workflows/deploy.yml`).

## Settings

Site title, navigation, social links and the GA4 measurement ID live in `src/site.ts`.
