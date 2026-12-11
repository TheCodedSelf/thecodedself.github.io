# Work log

- 2026-12-11: Migrated the blog from Jekyll 3.3.1 / Minimal Mistakes to Astro 7 with a new single-column light/dark design, to drop the unmaintained Ruby/jQuery stack. Every published URL, `/feed.xml` (full content) and `/sitemap.xml` are preserved and checked by `npm run verify-urls`.
- 2026-12-11: Removed Disqus comments and the dead Universal Analytics tag; added opt-in GA4 (set `googleAnalyticsId` in `src/site.ts`), per owner decision.
- 2026-12-11: Converted kramdown-only syntax in posts (attribute lists, spaced image paths, capitalized code languages) to CommonMark so Astro renders them as before.
- 2026-12-11: Deploy moves from GitHub Pages' built-in Jekyll build to a GitHub Actions workflow.
- 2026-12-11: Replaced "leave a comment" prompts in five posts with an email link, since the site no longer has comments.
- 2026-12-11: `LICENSE.txt` now names Keegan Rush instead of the Minimal Mistakes author; the theme code it covered is gone.
- 2026-12-11: Added `TODO.md` to track actions only the owner can take (GA4 ID, cutover).
- 2026-12-11: Post excerpts skip thematic breaks (`---`), which had become the whole home-page preview for "Perfect is the Enemy of the Good".
- 2026-12-11: The home page is now a personal introduction and mobile release consulting page (merging About and Work With Me); posts moved to `/blog/`, per owner direction to make the blog secondary. Old `/about/`, `/work-with-me/` and `/pageN/` paths redirect, and `verify-urls` checks the new pages and redirect targets.
- 2026-12-11: The site shows "Keegan Rush" as its name; "The Coded Self" stays as the blog's name and the RSS feed title so subscribers see no change.
- 2026-12-11: Home copy draws on the approved wording in the `mobile-release-consulting` positioning brief (Runway line, droidcon talk, audit, handover finish line). Contact uses email links only until booking and enquiry destinations are decided.
- 2026-12-11: Added `/mobile-releases/` with the full release offer (glance, situations, deliverables, engagement, audit, FAQ) and smaller pages for the three secondary services; the home page now summarizes and links to them, per owner feedback that it was getting busy. Services are defined once in `src/site.ts`.
- 2026-12-11: Recorded the owner's open decisions (contact, audit, proof links, old pages, copy review) in `TODO.md` so they're tracked in one place.
- 2026-12-11: Hero now ends "a release process your team owns when I'm done" so it no longer repeats the next heading's "your team can run without me", per owner feedback; the heading keeps the agreed positioning line.
- 2026-12-11: Reworded the "who it's for" lines on the home and `/mobile-releases/` pages so single-app teams and multi-app teams (agencies, white-label, larger businesses) read as equally good fits, per owner feedback that the old order ranked one app first.
- 2026-12-11: Reworded the "Something else irritating you?" card and page around the problems tech can fix (repetitive work, disconnected tools, smarter products, visibility, outgrown spreadsheets) and dropped the word "software", per owner direction that it sounds dated; enquiry subject is now "Tech project". URL stays `/software-projects/`.
- 2026-12-11: Renamed Resume to Experience (`/resume/` redirects), per owner feedback that "resume" read like a job application. Refreshed it from the owner's LinkedIn export (independent work, Runway, Kodeco authorship, ShotFlow end date, languages), added Runway-era skills taken from Runway's stack (Go, React, TypeScript, AWS, DynamoDB, Temporal and others), and removed the out-of-date PDF download. Runway now links to runway.team, and the "not affiliated" line is gone from the home and `/mobile-releases/` pages per owner direction.
