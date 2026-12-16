/**
 * Verifies every legacy URL against a running server.
 *   BASE_URL=http://localhost:3000 npm run check:redirects
 * Expects a single 301 to the mapped path, 410 for removed URLs and 200 for new pages.
 */
import { legacyMap } from "../lib/redirects";

const base = (process.env.BASE_URL || "http://localhost:3000").replace(/\/$/, "");

type Case = { path: string; status: number; location?: string };

const cases: Case[] = [
  ...legacyMap.flatMap(([from, to]) => [
    { path: from, status: 301, location: to },
    { path: `${from}/`, status: 301, location: to },
  ]),
  { path: "/about/", status: 301, location: "/about" },
  { path: "/contact/", status: 301, location: "/contact" },
  { path: "/employers/", status: 301, location: "/employers" },
  { path: "/how-investment-is-changing-sports", status: 410 },
  { path: "/category/uncategorized", status: 410 },
  { path: "/x-12", status: 410 },
  { path: "/cache-3", status: 410 },
  { path: "/r1", status: 410 },
  { path: "/r1-2", status: 410 },
  { path: "/", status: 200 },
  { path: "/about", status: 200 },
  { path: "/contact", status: 200 },
  { path: "/employers/services", status: 200 },
  { path: "/job-seekers/fields/construction-trades", status: 200 },
  { path: "/sitemap.xml", status: 200 },
  { path: "/robots.txt", status: 200 },
  { path: "/this-page-does-not-exist", status: 404 },
  { path: "/job-seekers/fields/not-a-field", status: 404 },
];

async function main() {
  let failed = 0;
  for (const c of cases) {
    const res = await fetch(base + c.path, { redirect: "manual" });
    const loc = res.headers.get("location");
    const locPath = loc ? new URL(loc, base).pathname : undefined;
    const ok = res.status === c.status && (!c.location || locPath === c.location);
    if (!ok) failed++;
    console.log(
      `${ok ? "ok  " : "FAIL"} ${res.status} ${c.path}${loc ? ` -> ${locPath}` : ""}${ok ? "" : `  (expected ${c.status}${c.location ? ` -> ${c.location}` : ""})`}`,
    );
  }
  if (failed) {
    console.error(`\n${failed} check(s) failed.`);
    process.exit(1);
  }
  console.log(`\nAll ${cases.length} checks passed.`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
