# Work log

- 2026-12-11: Migrated the blog from Jekyll 3.3.1 / Minimal Mistakes to Astro 7 with a new single-column light/dark design, to drop the unmaintained Ruby/jQuery stack. Every published URL, `/feed.xml` (full content) and `/sitemap.xml` are preserved and checked by `npm run verify-urls`.
- 2026-12-11: Removed Disqus comments and the dead Universal Analytics tag; added opt-in GA4 (set `googleAnalyticsId` in `src/site.ts`), per owner decision.
- 2026-12-11: Converted kramdown-only syntax in posts (attribute lists, spaced image paths, capitalized code languages) to CommonMark so Astro renders them as before.
- 2026-12-11: Deploy moves from GitHub Pages' built-in Jekyll build to a GitHub Actions workflow.
