import type { MetadataRoute } from "next";
import { BASE_URL, LIVE } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  return LIVE
    ? { rules: { userAgent: "*", allow: "/" }, sitemap: `${BASE_URL}/sitemap.xml` }
    : { rules: { userAgent: "*", disallow: "/" } };
}
