# TODO: things only Keegan can do

## Go live
- [ ] Review the site locally (`npm install && npm run dev`) in light and dark, at phone width: `/`, `/mobile-releases/`, `/ready-to-ship/`, `/apple-app-rescue/`, `/software-projects/`, `/blog/`, a post with code, Experience and Portfolio.
- [ ] Send Claude your GA4 measurement ID (`G-…`) from Google Analytics → Admin → Data streams. It goes in `googleAnalyticsId` in `src/site.ts`; nothing is tracked until it's set.
- [ ] Cutover: merge `astro-migration` into `master` and push, then in GitHub go to Settings → Pages → Source and choose **GitHub Actions**. Confirm the "Deploy to GitHub Pages" run passes and https://www.thecodedself.com loads.
  - Rollback: set Pages → Source back to "Deploy from a branch" (`master`) and revert the merge commit.

## Decide
### Contact and enquiries
- [ ] Confirm thecodedself@gmail.com as the public contact address (`contactEmail` in `src/site.ts`).
- [ ] Decide whether the contact routes stay as email links (intro call, plus one enquiry per service) or move to a calendar link and/or form. If a form: choose where enquiries land.

### Release audit
- [ ] Settle the audit's price, duration, scope and deliverables. The site calls it standalone and paid but gives no price.

### Home page
- [ ] Keep or replace the photo (it's the old one).
- [ ] Keep "Mobile releases" in the header navigation, or go back to Writing · Portfolio · Experience.

### Proof and links
- [ ] Confirm the store name "Retro Keypad: T9 Keyboard" (vs "Retro T9 Keyboard") and send App Store links for it and Rune Writer if they're live.
- [ ] Check the droidcon talk's one-line description against the final slides.
- [ ] Testimonials (Uteshlen Nadesan, Shaun Havelaar, 2017) are off the site; the photos are still in the repo. Recommendation: leave them off, since neither is about release work.

### Older pages and links
- [ ] Portfolio is stale (raywenderlich.com era). Choose: trim and refresh, or leave as it is.
- [ ] Review the refreshed Experience page: skill groups, their order and ratings (including the new Runway-era skills), the Runway description, and whether to keep the "smarter than Claude" line.
- [ ] Keep or drop the Twitter and Medium links in the footer.

### Copy
- [ ] Review the wording Claude wrote beyond the brief:
  - `/mobile-releases/`: "Why releases deserve attention"; "for over a decade, and I still ship my own".
  - `/ready-to-ship/`: the situations; "Everything happens in your own developer accounts".
  - `/apple-app-rescue/`: the situations and the four-step approach.
  - `/software-projects/`: the examples.
  - Each service's enquiry button label.

### Other projects
- [ ] Decide what happens to the separate `mobile-release-consulting` landing page now that `/mobile-releases/` covers it. Recommendation: archive it; its audit intake form and email backend can move here once enquiry delivery is decided.

### License
- [ ] `LICENSE.txt` (MIT) now names you, and it covers the whole repo, including your posts. If you want the posts under different terms (all rights reserved, or CC BY), say so and the license can be limited to the code.
