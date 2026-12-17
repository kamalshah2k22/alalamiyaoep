# Content needed from the owner

Everything below is a placeholder or a draft on the site today. Nothing here was made up as fact: where a real figure is needed, the site shows a clear marker such as "[to be provided]" or leaves the item out.

`npm run check:placeholders` lists every open item with its file and note (36 at the time of writing). Until they are all resolved the site runs as a review copy (markers shown, hidden from search engines). Once the real domain is attached in Vercel, builds fail while any remain, so none can go live by accident.

To resolve an item, edit the value in the content file and change `ph(...)` to `ok(...)`. For a section, change `status: "placeholder"` to `status: "verified"`.

## Most important: licence and legal

These affect trust and compliance on every page.

| Item                       | Where                                                      | What is needed                                                                              |
| -------------------------- | ---------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| OEP licence number         | `content/licence.ts` number                                | Exactly as printed on the licence                                                           |
| Issuing authority          | `content/licence.ts` authority                             | Confirm the wording on the licence                                                          |
| Licence status             | `content/licence.ts` status                                | For example "Valid", checked against the official register                                  |
| Valid until                | `content/licence.ts` validUntil                            | Expiry or renewal date                                                                      |
| Verification link          | `content/licence.ts` verifyUrl                             | The exact public page where anyone can check an OEP licence (currently the BE&OE home page) |
| Fees and charges           | `content/legal.ts` fees.body, `content/faqs.ts` question 5 | What, if anything, job seekers pay, and how. Needs legal review.                            |
| Privacy policy             | `content/legal.ts` privacy                                 | Draft written. Legal review, then set the review date.                                      |
| Terms of use               | `content/legal.ts` terms                                   | Draft written. Legal review, then set the review date.                                      |
| Site disclaimer            | `content/site.ts` disclaimer                               | Approve the wording at the foot of every page                                               |
| Fraud guidance             | `content/legal.ts` fraudGuidance                           | Confirm the advice and the correct channels for reporting fraud                             |
| "Are you licensed?" answer | `content/faqs.ts` question 1                               | Confirm once the licence details are supplied                                               |

## Contact details

| Item            | Where                            | What is needed                                                 |
| --------------- | -------------------------------- | -------------------------------------------------------------- |
| WhatsApp number | `content/site.ts` whatsapp       | Which number is on WhatsApp (currently the first phone number) |
| Office hours    | `content/site.ts` officeHours    | Real opening days and times                                    |
| Contact person  | `content/site.ts` contactPerson  | Name and title, and confirmation that they agree to be named   |
| Map pin         | `content/site.ts` geo            | Exact office coordinates                                       |
| Map embed       | `content/site.ts` mapEmbedUrl    | Google Maps "Embed a map" URL for the office                   |
| Email address   | `.env` NEXT_PUBLIC_CONTACT_EMAIL | Recommended: an address on the company domain, such as info@   |

## Home page

- Photos: temporary CC0 stock photos are in place everywhere. Replace them with your own over time, starting with the heroes (see `docs/image-plan.md`).
- Testimonials: the section is hidden until real testimonials are supplied, each with the person's written consent to be quoted (`content/testimonials.ts`).
- Statistics: the site only shows counts it can work out from the content (countries and fields). Add years in business or workers placed only when they can be evidenced.

## Employers

| Item                   | Where                                   | What is needed                                                         |
| ---------------------- | --------------------------------------- | ---------------------------------------------------------------------- |
| Engagement steps       | `content/process.ts` employerProcess    | Confirm the five steps match how you work                              |
| Why choose us          | `content/company.ts` whyUs, whyUsDetail | Confirm each reason is true and can be backed up                       |
| Kuwait                 | `content/destinations.ts`               | Confirm you actively recruit for Kuwait, or remove it                  |
| Destination notes      | `content/destinations.ts`               | Optional: review the sectors and "good to know" notes for each country |
| Client names and logos | Not shown                               | Only with each client's written permission                             |
| Service photos         | `content/services.ts`                   | Optional: replace stock with your own (see the image plan)             |

## Job seekers

| Item               | Where                                             | What is needed                                       |
| ------------------ | ------------------------------------------------- | ---------------------------------------------------- |
| Recruitment steps  | `content/process.ts` jobSeekerProcess             | Confirm the seven steps and wording                  |
| Process summary    | `content/process.ts` overviewProcess              | Confirm the six-step summary on the home page        |
| Field requirements | `content/fields.ts` requirements (all six fields) | Typical requirements employers ask for in each field |
| Our commitments    | `content/company.ts` jobSeekerCommitments         | Confirm you will keep every commitment listed        |
| Field photos       | `content/fields.ts`                               | Optional: replace stock with your own                |

## About

| Item          | Where                              | What is needed                                                       |
| ------------- | ---------------------------------- | -------------------------------------------------------------------- |
| Company story | `content/company.ts` about.story   | Approve or replace, including the founding year if you want it shown |
| Mission       | `content/company.ts` about.mission | Approve                                                              |
| Values        | `content/company.ts` about.values  | Approve                                                              |

## Branding

- Real logo, as SVG if possible. A temporary monogram is in place.
- Confirm the brand colours (deep green and gold) or supply brand guidelines.
