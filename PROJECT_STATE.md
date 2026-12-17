# Project state

Rebuild of the Al Alamiya Overseas Employment Promoters website. Last updated 16 December 2026.

**Status:** all build phases (0 to 13) are complete on the `rebuild` branch with placeholder content. Nothing has been pushed or deployed. The site is ready for owner review, content and legal sign-off, then launch (see `docs/launch-checklist.md`).

## Phases

| Phase | Work                                                                                                                     | Commit        |
| ----- | ------------------------------------------------------------------------------------------------------------------------ | ------------- |
| 0     | Project readiness report                                                                                                 | (report only) |
| 1–2   | Foundation, design tokens (light and dark), layout shell, typed content layer with zod, placeholder system               | `1960dd7`     |
| 3–4   | UI primitives, reveal-on-scroll motion, home page                                                                        | `df5cdc5`     |
| 5–10  | Employer and job seeker sections, about, contact (forms and API), privacy, terms, 404, redirects, SEO, Open Graph images | `55cc208`     |
| 11    | Performance and accessibility pass                                                                                       | `b542397`     |
| 12    | QA: screenshots in both themes, link check, interaction tests, fixes                                                     | `1f2b293`     |
| 13    | Documentation: this file, `docs/`, README                                                                                | `1f74bb1`     |
| 14    | Review deployments, then a design pass: section photos, dark sections, squarer corners                                   | see git log   |

## Stack

Next.js 16.5 (App Router, Cache Components, Turbopack), React 19, TypeScript (strict), Tailwind CSS v4, zod, Lucide icons, Resend or SMTP for form email. Built for Vercel.

## Design update (December 2026)

After the first deployment the owner asked for a more mature, professional look with real imagery and dark sections:

- **Photos everywhere:** 21 CC0 stock photos (heroes, every service and field, the four destinations, the closing band). Sources are in `public/images/credits.json`, and the plan for replacing them is in `docs/image-plan.md`.
- **Dark sections:** the home and section heroes, the home process timeline, the employer engagement steps, the job seeker commitments, the About values and the closing call to action. They use an `ink` palette (deep green), applied with `<Section tone="ink">` or `class="dark ink"`, so cards and text inside adapt automatically. Both ink palettes pass the contrast check.
- **Heroes:** the photo fills the right half of the screen on desktop and fades into the dark panel. On mobile it is a banner above the text.
- **Cards:** industry cards lead with a photo, destination tiles are photos with the country and cities overlaid, and corners are slightly squarer.
- **Speed:** mobile Lighthouse performance is about the same as before (88–89 on repeat runs). SEO shows 69 on review deployments only, because review copies are deliberately `noindex`. It returns to 100 on the launched site.

## Key decisions

- **Content lives in typed files** (`content/*.ts`), validated with zod when the site builds. There is no CMS. `lib/data` is an async layer, so a CMS or database can replace the files later without changing pages.
- **Placeholders are explicit.** Unknown facts use `ph(value, note)`. While any remain, every deployment is a review copy: markers are shown and search engines are kept out. Once a custom domain is attached in Vercel, production builds fail while any remain. Nothing was invented: licence details, years in business, worker counts, client names, salaries, fees, success rates and testimonials are absent or marked.
- **Two audiences, two paths.** `/employers/*` for Gulf employers and `/job-seekers/*` for Pakistani workers, with separate calls to action and contact forms.
- **Privacy by default.** No analytics, cookies or third-party scripts. Forms do not collect CNIC or passport numbers (the API also rejects messages that contain them), and there are no file uploads. Spam protection is a honeypot field plus rate limiting.
- **Fraud awareness is built in.** A stay-safe page, a fraud panel on job seeker pages, and the licence block with an official verification link on every page.
- **Static where possible.** Every page except the contact API is prerendered. Content is cached and revalidated daily.
- **Accessible motion.** Reveal animations only run after JavaScript loads and are switched off for people who prefer reduced motion.

## Deviations from the brief

| Brief                            | What was done                                                                                    | Why                                                                                                                                                                        |
| -------------------------------- | ------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Floating WhatsApp button         | Floating button on desktop only. On mobile, a fixed bottom bar carries "Call us" and "WhatsApp". | A floating button would cover the bottom bar and page content on small screens.                                                                                            |
| Card focus styling with `:has()` | `focus-within`                                                                                   | `:has()` selectors cost measurable style recalculation on mobile.                                                                                                          |
| Testimonials section             | Hidden in production until real, consented testimonials exist. A marker shows in preview.        | No testimonials may be invented.                                                                                                                                           |
| Redirects                        | 301 for every old URL in one hop, 410 for spam and off-topic pages.                              | Next.js defaults to 308 for its own trailing-slash redirects, so we handle slashes ourselves.                                                                              |
| Unknown recruitment field        | Real 404 via `proxy.ts`                                                                          | With Cache Components, `notFound()` in a streamed page gives a soft 404 (status 200).                                                                                      |
| Rate limiting                    | In memory, 5 submissions per 10 minutes per IP                                                   | Enough for a small site. Each Vercel instance has its own counter, so the limit is approximate. Upgrade to a shared store (for example Upstash) if spam becomes a problem. |
| Mobile performance 90+           | Most pages 84–93 in local Lighthouse runs (see below)                                            | The remaining cost is the React and Next.js runtime.                                                                                                                       |

## Open placeholders

36 at the time of writing. Run `npm run check:placeholders` for the live list. Grouped by page with what is needed: `docs/content-needed.md`. Images: `docs/image-plan.md`.

## Quality results

### Checks

| Check                                                                               | Result                                                                                                                                                                                                                                         |
| ----------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `tsc --noEmit`                                                                      | Pass                                                                                                                                                                                                                                           |
| ESLint                                                                              | Pass, no warnings                                                                                                                                                                                                                              |
| Production build                                                                    | Pass, 31 routes                                                                                                                                                                                                                                |
| Spelling (cspell, en-GB) over content, app and components                           | 0 issues                                                                                                                                                                                                                                       |
| Contrast (`npm run check:contrast`)                                                 | All pairs pass in both themes. Lowest: gold rules on light background 3.44:1 (non-text, minimum 3:1). Lowest text: gold eyebrow text 5.14:1.                                                                                                   |
| Redirects (`npm run check:redirects`)                                               | 34 of 34 pass                                                                                                                                                                                                                                  |
| Internal links (19 sitemap pages, 22 unique URLs)                                   | 0 broken                                                                                                                                                                                                                                       |
| Console errors, warnings and horizontal overflow (19 pages × light and dark, 390px) | None                                                                                                                                                                                                                                           |
| Interaction tests                                                                   | Pass: mobile menu (open, Escape, focus return, close on navigate), desktop submenu, contact tabs from URL hash, form validation focus, successful submission, unique ids                                                                       |
| Contact API                                                                         | Valid submissions accepted. Invalid input 422 with field errors. CNIC numbers rejected. Honeypot silently accepted. Bad JSON 400. Rate limit 429 on the 6th request. Production without an email provider 503 with a call or WhatsApp message. |

### Lighthouse (mobile, local production build, simulated throttling)

Accessibility, best practices and SEO are 100 on every page tested.

| Page                     | Performance | LCP   | TBT        | CLS |
| ------------------------ | ----------- | ----- | ---------- | --- |
| Home                     | 87–88       | 3.0 s | 300–330 ms | 0   |
| Employers                | 91          | 2.9 s | 244 ms     | 0   |
| Services                 | 89          | 3.0 s | 279 ms     | 0   |
| Destinations             | 85          | 3.1 s | 377 ms     | 0   |
| Job seekers              | 89          | 3.0 s | 277 ms     | 0   |
| Recruitment process      | 89          | 2.9 s | 293 ms     | 0   |
| Field page (AC and HVAC) | 84          | 3.0 s | 417 ms     | 0   |
| Stay safe                | 86          | 3.0 s | 379 ms     | 0   |
| About                    | 92          | 2.9 s | 199 ms     | 0   |
| Contact                  | 87          | 3.0 s | 314 ms     | 0   |
| Privacy                  | 93          | 2.8 s | 177 ms     | 0   |

**Honest reading:** several pages are below the 90 target. The LCP element is the page heading, which is text and paints at about 0.44 s without throttling (observed LCP equals first paint). The simulated 3 s comes from Lighthouse charging the JavaScript (about 160 KB compressed, mostly the React and Next.js runtime, the same on every page) at four times CPU slowdown. Things tried:

- Removing `text-wrap: pretty`: helped (about +5).
- Moving decorative SVG patterns to cached files: small gain.
- `font-display: optional`: no change, so it was reverted.
- Inlining CSS: made it worse, because the CSS is duplicated into the page payload. Reverted.

Scores vary by ±5 between runs on this machine. Measure again on the real Vercel deployment with PageSpeed Insights, and watch real-user data in Search Console after launch.

## Working notes

- Branch `rebuild`. Do not push to `main` until the owner approves.
- `next dev` rewrites `AGENTS.md`; commit it with other work to keep the tree clean.
- Scripts: `npm run check` runs typecheck, lint, contrast, spelling and placeholders. `npm run format:check` checks formatting. `check:redirects` needs a running server (`BASE_URL` to point elsewhere).
