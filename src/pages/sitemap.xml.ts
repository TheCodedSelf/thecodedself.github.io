// Sitemap at /sitemap.xml, the path search engines already know from the Jekyll site.
import type { APIRoute } from "astro";
import { chunkIntoHomePages, getPostsNewestFirst, homePagePath, postPath } from "../lib/posts";
import { navigation, site } from "../site";

export const GET: APIRoute = async () => {
  const posts = await getPostsNewestFirst();
  const homePages = chunkIntoHomePages(posts).map((_, index) => homePagePath(index + 1));
  const paths = [...homePages, ...navigation.map((link) => link.href), ...posts.map(postPath)];
  const urls = paths.map((path) => `  <url><loc>${new URL(path, site.url).href}</loc></url>`).join("\n");
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  return new Response(body, { headers: { "Content-Type": "application/xml" } });
};
