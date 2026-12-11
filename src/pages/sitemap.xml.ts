// Sitemap at /sitemap.xml, the path search engines already know from the Jekyll site.
// Lists live pages only; old paths that now redirect (/about/, /work-with-me/, /pageN/) are left out.
import type { APIRoute } from "astro";
import { chunkIntoBlogPages, getPostsNewestFirst, blogPagePath, postPath } from "../lib/posts";
import { leadService, navigation, otherServices, site } from "../site";

export const GET: APIRoute = async () => {
  const posts = await getPostsNewestFirst();
  const blogPages = chunkIntoBlogPages(posts).map((_, index) => blogPagePath(index + 1));
  const paths = [...new Set(["/", leadService.href, ...otherServices.map((service) => service.href), ...blogPages, ...navigation.map((link) => link.href), ...posts.map(postPath)])];
  const urls = paths.map((path) => `  <url><loc>${new URL(path, site.url).href}</loc></url>`).join("\n");
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  return new Response(body, { headers: { "Content-Type": "application/xml" } });
};
