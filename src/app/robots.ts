import { DATA } from "@/data/resume";
import type { MetadataRoute } from "next";
import { allPosts } from "content-collections";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  const hasPublishedPosts = allPosts.some((post) => post.published);

  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: hasPublishedPosts ? undefined : "/blog/",
    },
    sitemap: `${DATA.url}/sitemap.xml`,
    host: DATA.url,
  };
}
