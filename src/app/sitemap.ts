import { DATA } from "@/data/resume";
import type { MetadataRoute } from "next";
import { allPosts } from "content-collections";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = allPosts
    .filter((post) => post.published)
    .map((post) => ({
      url: `${DATA.url}/blog/${post._meta.path.replace(/\.mdx$/, "")}`,
      lastModified: new Date(post.updatedAt ?? post.publishedAt),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    }));

  return [
    {
      url: DATA.url,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${DATA.url}/story`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    ...posts,
  ];
}
