# Al Alamiya Overseas Employment Promoters: website

The website for a licensed overseas employment promoter in Islamabad, serving two audiences: Gulf employers who need workers, and Pakistani job seekers looking for safe, legal work abroad.

Built with Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4 and zod. Hosted on Vercel.

- Project status, decisions and test results: [`PROJECT_STATE.md`](PROJECT_STATE.md)
- Content still needed from the owner: [`docs/content-needed.md`](docs/content-needed.md)
- Images: [`docs/image-plan.md`](docs/image-plan.md)
- Old URLs and redirects: [`docs/redirects.md`](docs/redirects.md)
- Going live: [`docs/launch-checklist.md`](docs/launch-checklist.md)

## Running it locally

Requires Node.js 20.9 or later.

```bash
npm install
cp .env.example .env.local   # then edit values if needed
npm run dev                  # http://localhost:3000
```

Without an email provider set, contact form submissions are printed in the terminal instead of emailed.

## Editing content

All text, contact details and lists live in `content/`. You do not need to touch the page code to change wording.

| File                      | What it holds                                                            |
| ------------------------- | ------------------------------------------------------------------------ |
| `content/site.ts`         | Company name, address, phone numbers, WhatsApp, email, office hours, map |
| `content/licence.ts`      | OEP licence details shown on every page                                  |
| `content/pages.ts`        | Headings, intros and page descriptions for every page                    |
| `content/services.ts`     | Employer services                                                        |
| `content/fields.ts`       | Recruitment fields for job seekers (each has its own page)               |
| `content/destinations.ts` | Gulf countries                                                           |
| `content/process.ts`      | Recruitment steps (job seeker, employer and summary)                     |
| `content/company.ts`      | About us, values, why choose us, commitments to job seekers              |
| `content/faqs.ts`         | Frequently asked questions                                               |
| `content/testimonials.ts` | Testimonials (empty; add only with written consent)                      |
| `content/legal.ts`        | Privacy policy, terms, fees wording, fraud guidance                      |
| `content/navigation.ts`   | Header and footer menus                                                  |

The site checks every content file when it builds. If something is missing or the wrong shape, the build stops and names the field.

### Placeholders

Values that are not yet confirmed are wrapped in `ph(...)` with a note on what is needed:

```ts
number: ph("[to be provided]", "OEP licence number from the certificate."),
```

Once the real value is known, replace it and switch to `ok(...)`:

```ts
number: ok("EXAMPLE-0000"), // use the real number from the licence
```

Lists and sections use `status: "placeholder"`, which becomes `status: "verified"` once approved.

- `npm run check:placeholders` lists everything still open.
- In development and preview, placeholders show a dotted outline so reviewers can spot them.
- While any placeholder remains, the site is a **review copy**: markers are shown and search engines are kept out (`noindex` and a blocking `robots.txt`), even on a production deployment.
- Once a custom domain (such as alalamiyaoep.com) is attached in Vercel, production builds **fail** while any placeholder remains, so an unfinished site cannot go live. Set `STRICT_PLACEHOLDERS=false` only for a deliberate exception.

### Writing style

British spelling and sentence case. No em dashes and no emoji. Never state guarantees of jobs or visas, never imply government affiliation, and do not publish figures (years, numbers placed, salaries, fees, success rates) unless they can be evidenced.

## Scripts

| Command                   | What it does                                                                    |
| ------------------------- | ------------------------------------------------------------------------------- |
| `npm run dev`             | Development server                                                              |
| `npm run build`           | Production build (runs the placeholder check first)                             |
| `npm start`               | Serve the production build                                                      |
| `npm run check`           | Typecheck, lint, colour contrast, spelling and placeholders                     |
| `npm run format`          | Format all files with Prettier                                                  |
| `npm run check:redirects` | Test old URLs against a running server (`BASE_URL=https://...` for a live site) |

## Project layout

```
app/            Routes (one folder per page), API route, sitemap, robots, Open Graph images
components/     ui/ (building blocks), layout/ (header, footer, menus), sections/ (page sections)
content/        All site content (see above)
lib/            Data access, environment, email, SEO helpers, redirects, form validation
scripts/        Quality checks
proxy.ts        410 responses for removed URLs and real 404s for unknown fields
docs/           Owner and launch documentation
```
