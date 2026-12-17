import type { MetadataRoute } from "next";
import { isLaunched, siteUrl } from "@/lib/env";

export default function robots(): MetadataRoute.Robots {
  // Keep previews and review copies (placeholders still in place) out of search results.
  if (!isLaunched) {
    return { rules: { userAgent: "*", disallow: "/" } };
  }
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/api/"] },
    sitemap: `${siteUrl}/sitemap.xml`,
    host: siteUrl,
  };
}
