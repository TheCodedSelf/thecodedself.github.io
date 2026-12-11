// Build configuration for The Coded Self: static output that keeps every URL the Jekyll site published.
import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://www.thecodedself.com",
  // Jekyll published every page as /path/ (directory index), so links and output keep the trailing slash.
  trailingSlash: "always",
  build: { format: "directory" },
  markdown: {
    shikiConfig: {
      themes: { light: "github-light", dark: "github-dark" },
    },
  },
});
