// RSS feed at /feed.xml (the Jekyll feed's path) carrying each post's full HTML, as the old feed did.
import rss from "@astrojs/rss";
import type { APIRoute } from "astro";
import { getPostsNewestFirst, postPath } from "../lib/posts";
import { site } from "../site";

/** Feed readers resolve nothing against the site, so root-relative image and link URLs become absolute. */
function withAbsoluteUrls(html: string): string {
  return html.replace(/(src|href)="\//g, `$1="${site.url}/`);
}

export const GET: APIRoute = async () => {
  const posts = await getPostsNewestFirst();
  return rss({
    title: site.blogTitle,
    description: site.description,
    site: site.url,
    trailingSlash: true,
    items: posts.map((post) => ({
      title: post.data.title,
      pubDate: post.data.date,
      link: postPath(post),
      content: withAbsoluteUrls(post.rendered?.html ?? ""),
    })),
  });
};
