import type { MetadataRoute } from "next";
import { deployEnv, siteUrl } from "@/lib/env";

export default function robots(): MetadataRoute.Robots {
  // Keep preview deployments out of search results.
  if (deployEnv !== "production") {
    return { rules: { userAgent: "*", disallow: "/" } };
  }
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/api/"] },
    sitemap: `${siteUrl}/sitemap.xml`,
    host: siteUrl,
  };
}
