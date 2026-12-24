import type { MetadataRoute } from "next";
import { SITE } from "@/data/site";
import { getAllPosts } from "@/lib/mdx";
import { NEWSPAPERS } from "@/data/newspapers";
import { STATES, stateSlug } from "@/data/states";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE.url;
  const now = new Date();

  const staticPages = [
    { url: `${base}/`, lastModified: now, changeFrequency: "weekly" as const, priority: 1 },
    { url: `${base}/packages`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.9 },
    { url: `${base}/about`, lastModified: now, changeFrequency: "yearly" as const, priority: 0.6 },
    { url: `${base}/contact`, lastModified: now, changeFrequency: "yearly" as const, priority: 0.6 },
    { url: `${base}/blog`, lastModified: now, changeFrequency: "weekly" as const, priority: 0.7 },
    { url: `${base}/press-release`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.9 },
    { url: `${base}/vs-wire-services`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.8 },
    { url: `${base}/legal/terms`, lastModified: now, changeFrequency: "yearly" as const, priority: 0.3 },
    { url: `${base}/legal/privacy`, lastModified: now, changeFrequency: "yearly" as const, priority: 0.3 },
    { url: `${base}/legal/cookies`, lastModified: now, changeFrequency: "yearly" as const, priority: 0.3 },
  ];

  // 20.12.2026: the real revision date, so search engines see which articles changed.
  const blog = getAllPosts().map((p) => ({
    url: `${base}/blog/${p.slug}`,
    lastModified: new Date(p.updated || p.date),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  // One page per state, each carrying that state's own newspaper and cities.
  // These are service pages, not the network listing, so they are indexed.
  const states = NEWSPAPERS.filter((n) => n.state && STATES[n.state]).map((n) => ({
    url: `${base}/press-release/${stateSlug(n.state!)}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  // NOTE: /our-network, /order and /admin/* are intentionally EXCLUDED
  // from the sitemap to protect the network from indexing.
  return [...staticPages, ...states, ...blog];
}
