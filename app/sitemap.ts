import type { MetadataRoute } from "next";
import { BASE_URL, services, team } from "@/lib/site";
import { posts } from "@/lib/posts";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "/services", "/medication-management", "/team", "/find-your-therapist", "/faq", "/contact", "/careers", "/privacy",
    ...services.filter((s) => !s.featured).map((s) => s.href), ...team.map((p) => `/team/${p.slug}`), "/blog", ...posts.map((p) => `/blog/${p.slug}`)];
  return paths.map((p) => ({ url: `${BASE_URL}${p}`, changeFrequency: "monthly", priority: p === "" ? 1 : p === "/medication-management" ? 0.9 : 0.7 }));
}
