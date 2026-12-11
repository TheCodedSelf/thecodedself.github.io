# TODO: things only Keegan can do

## Go live
- [ ] Review the new design locally (`npm install && npm run dev`): home page in light and dark, a post with code, Resume, Portfolio and Work With Me at phone width.
- [ ] Send Claude your GA4 measurement ID (`G-…`) from Google Analytics → Admin → Data streams. It goes in `googleAnalyticsId` in `src/site.ts`; nothing is tracked until it's set.
- [ ] Cutover: merge `astro-migration` into `master` and push, then in GitHub go to Settings → Pages → Source and choose **GitHub Actions**. Confirm the "Deploy to GitHub Pages" run passes and https://www.thecodedself.com loads.
  - Rollback: set Pages → Source back to "Deploy from a branch" (`master`) and revert the merge commit.

## Decide
- [ ] Review the new home page and service pages (`npm run dev`, then `/`, `/mobile-releases/`, `/ready-to-ship/`, `/apple-app-rescue/`, `/software-projects/` and `/blog/`) and answer the open decisions Claude listed: contact address, photo, talk/app links, testimonials, Resume/Portfolio, Twitter/Medium links, and what happens to the separate `mobile-release-consulting` landing page now that `/mobile-releases/` exists.
- [ ] `LICENSE.txt` (MIT) now names you, and it covers the whole repo, including your posts. If you want the posts under different terms (all rights reserved, or CC BY), say so and the license can be limited to the code.
