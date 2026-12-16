/**
 * Old WordPress URLs mapped to the new structure. Documented in docs/redirects.md
 * and tested by `npm run check:redirects`. Each entry is served as a single 301
 * for both the trailing-slash and no-slash form.
 */
export const legacyMap: [from: string, to: string][] = [
  ["/best-overseas-employment-promotors-recruiter-saudi-arab", "/employers/services"],
  ["/saudi-arab-overseas-job-visa-consultant-in-islamabad-rawalpindi-pakistan", "/employers/destinations"],
  ["/why-al-alamiya-oep-overseas-employment-promotors", "/employers/why-us"],
  ["/recruitment-procedure-saudi-arab-dubai-jobs-pakistan", "/job-seekers/process"],
  ["/recruitment-fields-overseas-jobs-in-saudi-dubai-qattar", "/job-seekers/fields"],
  // On-topic articles from the old blog
  ["/how-to-process-overseas-employment-saudi-dubai-qatar-visa-uae", "/job-seekers/process"],
  ["/requirements-of-overseas-employment-in-saudi-arabia", "/employers/destinations"],
  // Broken link on the old home page (space-encoded path)
  ["/Why%20Al-Alamiya%20Overseas%20Employment%20Promoters", "/employers/why-us"],
];

/**
 * Paths that should return 410 Gone: the off-topic demo post, the empty category
 * archive and the suspicious /x-N/, /cache-N/ and /r1/ posts found in the old sitemap.
 * Handled in proxy.ts because redirects cannot send a 410.
 */
export const gonePatterns: RegExp[] = [
  /^\/how-investment-is-changing-sports\/?$/,
  /^\/category\/uncategorized\/?$/,
  /^\/(x|cache|r1)(-\d+)?\/?$/,
];

type Redirect = { source: string; destination: string; statusCode: 301 };

export function buildRedirects(): Redirect[] {
  const out: Redirect[] = [];
  for (const [from, to] of legacyMap) {
    out.push({ source: from, destination: to, statusCode: 301 });
    out.push({ source: `${from}/`, destination: to, statusCode: 301 });
  }
  // Old pages that keep their path but had a trailing slash.
  out.push({ source: "/about/", destination: "/about", statusCode: 301 });
  out.push({ source: "/contact/", destination: "/contact", statusCode: 301 });
  // Any other trailing slash: one 301 to the canonical form.
  out.push({ source: "/:path+/", destination: "/:path+", statusCode: 301 });
  return out;
}
