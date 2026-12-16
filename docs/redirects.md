# Redirects and removed URLs

The old WordPress site's URLs are mapped to the new structure so that search rankings and old links carry over. The code is in `lib/redirects.ts` (301s) and `proxy.ts` (410s and real 404s). `npm run check:redirects` tests every case below against a running server.

## Permanent redirects (301)

Each old URL redirects in a single hop, with or without a trailing slash.

| Old URL                                                                                    | New URL                         |
| ------------------------------------------------------------------------------------------ | ------------------------------- |
| `/best-overseas-employment-promotors-recruiter-saudi-arab/`                                | `/employers/services`           |
| `/saudi-arab-overseas-job-visa-consultant-in-islamabad-rawalpindi-pakistan/`               | `/employers/destinations`       |
| `/why-al-alamiya-oep-overseas-employment-promotors/`                                       | `/employers/why-us`             |
| `/recruitment-procedure-saudi-arab-dubai-jobs-pakistan/`                                   | `/job-seekers/process`          |
| `/recruitment-fields-overseas-jobs-in-saudi-dubai-qattar/`                                 | `/job-seekers/fields`           |
| `/how-to-process-overseas-employment-saudi-dubai-qatar-visa-uae/`                          | `/job-seekers/process`          |
| `/requirements-of-overseas-employment-in-saudi-arabia/`                                    | `/employers/destinations`       |
| `/Why%20Al-Alamiya%20Overseas%20Employment%20Promoters` (broken link on the old home page) | `/employers/why-us`             |
| `/about/`, `/contact/`                                                                     | `/about`, `/contact`            |
| Any other path ending in `/`                                                               | The same path without the slash |

Trailing slashes are handled by our own rules (`skipTrailingSlashRedirect: true` in `next.config.ts`), so every redirect is a 301 rather than Next.js's default 308.

## Gone (410)

These pages are removed on purpose. A 410 tells search engines to drop them faster than a 404 would.

| URL                                                      | Reason                                                                                                                             |
| -------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| `/how-investment-is-changing-sports/`                    | Off-topic demo post                                                                                                                |
| `/category/uncategorized/`                               | Empty archive                                                                                                                      |
| `/x/`, `/x-N/`, `/cache/`, `/cache-N/`, `/r1/`, `/r1-N/` | Suspicious posts found in the old sitemap. These look like spam injected into the old WordPress install. See the launch checklist. |

## Not found (404)

- Unknown paths render the custom 404 page with a real 404 status.
- Unknown recruitment fields (`/job-seekers/fields/anything`) are rewritten to the 404 page in `proxy.ts`. With Cache Components enabled, `notFound()` called inside a streamed page can only produce a "soft" 404 (status 200 with `noindex`). The proxy check makes it a true 404.

## Adding a redirect

1. Add a `[from, to]` pair to `legacyMap` in `lib/redirects.ts`.
2. Add a test case to `scripts/check-redirects.ts`.
3. Run `npm run build && npm start`, then `npm run check:redirects` in another terminal.
