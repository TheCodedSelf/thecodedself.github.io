# TODO: things only Keegan can do

## Go live
- [ ] Review the site locally (`npm install && npm run dev`) in light and dark, at phone width: `/`, `/mobile-releases/`, `/ready-to-ship/`, `/apple-app-rescue/`, `/software-projects/`, `/blog/`, a post with code, Experience and Portfolio.
- [x] GA4 measurement ID sent (`G-LFH9L26K6K`, set in `src/site.ts`). Tracking starts once the site is deployed.
- [ ] Decide on cookie consent for GA4. Right now the tag loads and sets cookies for every visitor, with no banner. For EU visitors that generally needs consent first. Options: a small consent banner with Google Consent Mode (analytics off until someone accepts), or a cookieless analytics tool instead of GA4.
- [ ] Cutover: merged and pushed to `master` on 2026-12-11. Remaining: in GitHub go to Settings → Pages → Source and choose **GitHub Actions**. Confirm the "Deploy to GitHub Pages" run passes and https://www.thecodedself.com loads.
  - Rollback: set Pages → Source back to "Deploy from a branch" (`master`) and revert the merge commit.

## Get found (search and AI answers)
Runway and the release tools own the plain search "mobile release management", and AI answers mostly list tools for it. Aim for searches nobody owns yet: "mobile release management consultant", "fractional release manager", "hand over a release process", "app store rejection help". AI models recommend names they see in many places, so mentions elsewhere count as much as this site does.

### After cutover (once https://www.thecodedself.com serves the new site)
- [ ] Google Search Console: verify the domain, submit `https://www.thecodedself.com/sitemap.xml`, then use URL Inspection → Request indexing on `/` and `/mobile-releases/`.
- [ ] Bing Webmaster Tools: add the site (it can import from Search Console) and submit the same sitemap. ChatGPT's search leans heavily on Bing's index, so don't skip this one.
- [ ] Check a link preview: paste `https://www.thecodedself.com/mobile-releases/` into a LinkedIn post draft (don't publish) and confirm the droidcon photo and new title show. LinkedIn's Post Inspector refreshes a stale preview.

- [ ] `robots.txt` allows AI training crawlers (GPTBot, Google-Extended, CCBot and others) as well as AI search, so models learn your name and posts. Keep that, or say which to block (`src/pages/robots.txt.ts`).

### Profiles that point here
- [ ] LinkedIn: headline "Fractional mobile release manager" (or close to it) and the website link set to https://www.thecodedself.com/mobile-releases/.
- [ ] GitHub profile: add the website link and the same one-line description.
- [ ] Kodeco author bio and the droidcon/Android Makers speaker page: ask for a link to the site if you can edit them or know who can. Send Claude your Kodeco author page URL so it can join the profiles in the site's structured data.

### Writing (2–4 articles on the blog)
- [ ] Choose which to write first; Claude can outline or draft any of them for your review:
  - A release runbook template or checklist people can copy (the most likely to be linked to and cited).
  - How to stop one person being the only one who can ship.
  - Handling store review rejections across the App Store, Google Play, Huawei and Samsung.
  - What a release handover looks like, and how to know your team is ready to run releases without help.
- [ ] Open each with a plain one-sentence answer to the question in its title; AI answers tend to quote those.

### Mentions elsewhere
- [ ] Pitch mobile dev podcasts and newsletters (release pain is a good topic for a guest slot).
- [ ] Offer a guest post to a mobile dev blog or CI vendor's blog.
- [ ] Answer release questions on Reddit (r/iOSProgramming, r/androiddev) and Hacker News when they come up, with the site in your profile rather than in every answer.

## Decide
### Contact and enquiries
- [ ] Confirm thecodedself@gmail.com as the public contact address (`contactEmail` in `src/site.ts`).
- [ ] Decide whether the contact routes stay as email links (intro call, plus one enquiry per service) or move to a calendar link and/or form. If a form: choose where enquiries land.

### Release audit
- [ ] Settle the audit's price, duration, scope and deliverables. The site calls it standalone and paid but gives no price.

### Home page
- [ ] Keep or replace the photo (it's the old one).

### Proof and links
- [ ] Confirm the store name "Retro Keypad: T9 Keyboard" (vs "Retro T9 Keyboard") and send App Store links for it and Rune Writer if they're live.
- [ ] Check the droidcon talk's one-line description against the final slides.
- [ ] The droidcon photo (site photo and link-preview image) is cropped above the "Photo: Soriya Thach" credit, which is named only in the source code. Check droidcon's photo terms; if they require visible credit, say where it should go.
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
  - Search titles: home "Keegan Rush – Fractional mobile release manager"; `/mobile-releases/` "Mobile release management for iOS & Android – Keegan Rush".
  - `/mobile-releases/` definition sentence: "Mobile release management is the work of getting an app update from a finished build into your users' hands."
  - Link-preview image description: "Keegan Rush speaking at Android Makers by droidcon".

### Other projects
- [ ] Decide what happens to the separate `mobile-release-consulting` landing page now that `/mobile-releases/` covers it. Recommendation: archive it; its audit intake form and email backend can move here once enquiry delivery is decided.

### License
- [ ] `LICENSE.txt` (MIT) now names you, and it covers the whole repo, including your posts. If you want the posts under different terms (all rights reserved, or CC BY), say so and the license can be limited to the code.
