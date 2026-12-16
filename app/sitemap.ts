import type { MetadataRoute } from "next";
import { getFields } from "@/lib/data";
import { siteUrl } from "@/lib/env";

const STATIC_ROUTES: { path: string; priority: number }[] = [
  { path: "/", priority: 1 },
  { path: "/employers", priority: 0.9 },
  { path: "/employers/services", priority: 0.8 },
  { path: "/employers/destinations", priority: 0.7 },
  { path: "/employers/why-us", priority: 0.7 },
  { path: "/job-seekers", priority: 0.9 },
  { path: "/job-seekers/process", priority: 0.8 },
  { path: "/job-seekers/fields", priority: 0.8 },
  { path: "/job-seekers/stay-safe", priority: 0.7 },
  { path: "/about", priority: 0.6 },
  { path: "/contact", priority: 0.8 },
  { path: "/privacy", priority: 0.2 },
  { path: "/terms", priority: 0.2 },
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const fields = await getFields();
  const url = (p: string) => `${siteUrl}${p === "/" ? "" : p}`;
  return [
    ...STATIC_ROUTES.map((r) => ({ url: url(r.path), changeFrequency: "monthly" as const, priority: r.priority })),
    ...fields.map((f) => ({
      url: url(`/job-seekers/fields/${f.slug}`),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
