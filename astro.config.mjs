// Build configuration for The Coded Self: static output that keeps every URL the Jekyll site published.
import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://www.thecodedself.com",
  // Jekyll published every page as /path/ (directory index), so links and output keep the trailing slash.
  trailingSlash: "always",
  build: { format: "directory" },
  // The home page took over About and Work With Me, and the post list moved to /blog/.
  // The old paths stay reachable as redirects so existing links and bookmarks keep working.
  redirects: {
    "/about/": "/#about",
    "/work-with-me/": "/#work-with-me",
    // "Resume" read like a job application; the page is now Experience.
    "/resume/": "/experience/",
    "/page2/": "/blog/page2/",
    "/page3/": "/blog/page3/",
    "/page4/": "/blog/page4/",
  },
  markdown: {
    shikiConfig: {
      themes: { light: "github-light", dark: "github-dark" },
    },
  },
});
