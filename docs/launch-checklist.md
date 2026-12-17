# Launch checklist

Work through this in order. Nothing here has been done yet: the site has not been pushed or deployed.

## 1. Content

- [ ] Every item in `docs/content-needed.md` supplied and entered.
- [ ] `npm run check:placeholders` reports 0 placeholders.
- [ ] Legal review of privacy policy, terms, fees wording and disclaimer, with review dates set.
- [ ] Stock photos reviewed, and the most important ones (About, heroes) replaced with your own. Sources and licences recorded in `public/images/credits.json`.
- [ ] Owner has read every page on a preview deployment and approved it.

## 2. Repository

- [ ] Owner approves the `rebuild` branch.
- [x] GitHub repository created (github.com/kamalshah2k22/alalamiyaoep) and `rebuild` pushed.
- [ ] Decide whether the repository should stay public. Nothing secret is in it (keys live only in Vercel), but a private repository keeps drafts and internal notes out of view.
- [ ] Merge `rebuild` into `main`, and set `main` as the production branch in Vercel (Settings > Git).
- [ ] Protect `main`: require a pull request before merging.

## 3. Vercel project

- [ ] Import the GitHub repository into Vercel. Framework: Next.js. Root directory: the repository root. Node.js 20 or later.
- [ ] Set environment variables (Project Settings > Environment Variables). See `.env.example` for descriptions.

| Variable                      | Production                                                  | Preview                                  |
| ----------------------------- | ----------------------------------------------------------- | ---------------------------------------- |
| `NEXT_PUBLIC_SITE_URL`        | `https://alalamiyaoep.com` (or the final domain)            | Leave unset                              |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Confirmed WhatsApp number                                   | Same                                     |
| `NEXT_PUBLIC_CONTACT_EMAIL`   | Public address                                              | Same                                     |
| `CONTACT_RECIPIENT_EMAIL`     | Inbox that receives form submissions                        | Same, or a test inbox                    |
| `EMAIL_PROVIDER`              | `resend` (recommended) or `smtp`                            | Empty to log only, or same as production |
| `EMAIL_FROM`                  | For example `Al Alamiya website <website@alalamiyaoep.com>` | Same                                     |
| `RESEND_API_KEY`              | From Resend                                                 | Same                                     |
| `STRICT_PLACEHOLDERS`         | Leave unset (strict by default on production)               | Leave unset                              |

- [ ] If `EMAIL_PROVIDER` is missing in production, the contact form shows "temporarily unavailable" and asks people to call or WhatsApp. Make sure it is set.

## 4. Email delivery (Resend)

- [ ] Create a Resend account and add the domain.
- [ ] Add the SPF, DKIM and (recommended) DMARC records Resend shows to the domain's DNS.
- [ ] Wait for Resend to show the domain as verified.
- [ ] On a preview deployment with the provider set, send one test from each form and confirm both arrive, and that replying goes to the sender (when they gave an email address).

## 5. Domain and DNS

- [ ] **Resolve every placeholder first.** Once a custom domain is attached, production builds fail while any placeholder remains. Until then, the `*.vercel.app` address is a review copy, hidden from search engines.

- [ ] Add `alalamiyaoep.com` and `www.alalamiyaoep.com` in Vercel (Project Settings > Domains). Choose one as primary; the other redirects to it.
- [ ] Update DNS at the registrar as Vercel instructs (A record for the apex, CNAME for www).
- [ ] Lower the DNS TTL a day before switching, to shorten the changeover.
- [ ] Confirm HTTPS works on both names.

## 6. Old WordPress site

- [ ] Take a full backup of the old site (files and database) before switching DNS.
- [ ] The old sitemap listed suspicious pages (`/x-N/`, `/cache-N/`, `/r1/`). This suggests the WordPress install was compromised. Do not leave it running on any public address after the switch. Change any passwords that were used on it, including hosting, email and FTP.
- [ ] If the old site's mailboxes are on the same host, check where email will live before moving DNS.

## 7. After the switch

- [ ] Run `BASE_URL=https://alalamiyaoep.com npm run check:redirects`. All cases should pass.
- [ ] Visit the home page, one page from each section and the contact page on a phone.
- [ ] Send a test from each contact form.
- [ ] Google Search Console: verify the domain (DNS record), submit `https://alalamiyaoep.com/sitemap.xml`, and request removal of the spam URLs if they appear in search results.
- [ ] Check Search Console's Pages report after two to four weeks for unexpected 404s, and add redirects for any that matter.
- [ ] Optional: add Vercel Web Analytics or Speed Insights. Both are cookie-free, but mention them in the privacy policy before enabling. No other tracking is installed.
