// Checks the built site still serves every URL the Jekyll site published (as a page or a redirect to one),
// plus the current pages, feed, sitemap and robots.txt, and that every root-relative image or link in the output
// (including each redirect's target) points at a file that exists, and that no link or emphasis is glued to the word before it.
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

const outputDir = new URL("../dist/", import.meta.url).pathname;
const legacyPaths = readFileSync(new URL("legacy-urls.txt", import.meta.url), "utf8").split("\n").filter(Boolean);
const failures = [];

const builtFileForPath = (path) => {
  const decoded = decodeURIComponent(path.split(/[?#]/)[0]);
  return decoded.endsWith("/") ? join(outputDir, decoded, "index.html") : join(outputDir, decoded);
};

const currentPaths = [
  "/mobile-releases/", "/ready-to-ship/", "/apple-app-rescue/", "/software-projects/", "/experience/",
  "/blog/", "/blog/page2/", "/feed.xml", "/sitemap.xml", "/robots.txt", "/favicon.ico", "/CNAME"];
for (const path of [...legacyPaths, ...currentPaths]) {
  if (!existsSync(builtFileForPath(path))) failures.push(`missing page: ${path}`);
}

const htmlFiles = readdirSync(outputDir, { recursive: true }).filter((file) => file.endsWith(".html"));
for (const file of htmlFiles) {
  const html = readFileSync(join(outputDir, file), "utf8");
  // Astro drops a line break written directly before an inline element, gluing it to the previous word
  // ("likeRetro Keypad"). A letter right before one of these tags is almost always that bug.
  for (const [glued] of html.matchAll(/[A-Za-z,.]<(?:a|em|cite|strong)[ >][^<]{0,30}/g)) {
    failures.push(`missing space before inline element in ${file}: ${glued}`);
  }
  for (const [, url] of html.matchAll(/(?:src|href)="(\/[^"]*)"/g)) {
    // Other GitHub Pages projects (e.g. /Hush-Time, /gettraverse) live on the same domain but outside this repo.
    const isOtherProjectSite = /^\/(Hush-Time|gettraverse)\b/.test(url);
    if (!url.startsWith("//") && !isOtherProjectSite && !existsSync(builtFileForPath(url))) {
      failures.push(`broken link in ${file}: ${url}`);
    }
  }
}

if (failures.length) {
  console.error(failures.join("\n"));
  process.exit(1);
}
console.log(`OK: ${legacyPaths.length} legacy URLs present; links in ${htmlFiles.length} pages resolve.`);
