# Image plan

Every image position now has a photograph. They are **temporary stock photos**, chosen to fit each section, so the site looks finished while the agency's own photography is arranged. Replace them over time, starting with the hero images. Real photos of your own office, team and workers (with consent) build far more trust than stock.

## Current photos: source and licence

All current photos are **CC0 (public domain dedication)**. They may be used commercially, with no attribution required. Each file's source page is recorded in [`public/images/credits.json`](../public/images/credits.json). They came from rawpixel's public domain collection and StockSnap, found through Openverse.

Things to keep in mind with stock photos:

- CC0 covers copyright only. The people shown have not endorsed Al Alamiya, so never caption a stock photo as "our worker", "our client" or "a placement".
- Some photos were taken outside the Gulf. They illustrate the type of work, not a specific project.

| Where it appears                               | File                                            | What it shows                                                     |
| ---------------------------------------------- | ----------------------------------------------- | ----------------------------------------------------------------- |
| Home, hero                                     | `images/home-hero.jpg`                          | Workers pouring concrete on a high-rise site beneath tower cranes |
| Employers overview, hero                       | `images/employers-hero.jpg`                     | Orange tower crane against a blue sky                             |
| Job seekers overview, hero                     | `images/job-seekers-hero.jpg`                   | Worker in a blue hard hat and high-visibility vest on a rooftop   |
| About, hero                                    | `images/about-hero.jpg`                         | Faisal Mosque, Islamabad, at sunset                               |
| Services and home: construction labour         | `images/services/construction-labour.jpg`       | Two workers cutting timber on a site, from above                  |
| Services and home: heavy equipment             | `images/services/heavy-equipment-operators.jpg` | Excavator loading an articulated dump truck                       |
| Services and home: technical staff             | `images/services/technical-staff.jpg`           | Technician at an electrical cabinet                               |
| Services and home: AC and HVAC                 | `images/services/ac-hvac-technicians.jpg`       | Outdoor air conditioning units beside a building                  |
| Services and home: visa and documentation      | `images/services/labour-visa-support.jpg`       | Pen on a printed document                                         |
| Services and home: HR consulting               | `images/services/hr-consulting.jpg`             | Two professionals in a meeting                                    |
| Field: construction trades                     | `images/fields/construction-trades.jpg`         | Tradesperson with a hammer on a work belt                         |
| Field: heavy equipment                         | `images/fields/heavy-equipment.jpg`             | Tracked excavators on an earthworks site                          |
| Field: electrical and mechanical               | `images/fields/electrical-mechanical.jpg`       | Welder at work in a workshop                                      |
| Field: AC and HVAC                             | `images/fields/ac-hvac.jpg`                     | Outdoor air conditioning units                                    |
| Field: drivers and mechanics                   | `images/fields/drivers-mechanics.jpg`           | Mechanic inspecting a vehicle engine                              |
| Field: general labour                          | `images/fields/general-labour.jpg`              | Workers fixing steel reinforcement on a concrete deck             |
| Destinations: Saudi Arabia                     | `images/destinations/saudi-arabia.jpg`          | Riyadh rooftops                                                   |
| Destinations: UAE                              | `images/destinations/uae.jpg`                   | Dubai skyline with the Burj Khalifa                               |
| Destinations: Qatar                            | `images/destinations/qatar.jpg`                 | Doha skyline across the bay                                       |
| Destinations: Kuwait                           | `images/destinations/kuwait.jpg`                | Kuwait Towers                                                     |
| Closing call to action (all pages), decorative | `images/bands/cta-cranes.jpg`                   | Cranes at sunset, under a dark overlay                            |

The source files available without an account are about 1000px wide. They are sharp at the sizes used, but full-width use would look soft. That is why heroes use a half-width photo panel.

## Recommended replacements, in order

1. **About hero:** a photo of your own office or team in Islamabad.
2. **Job seekers hero:** a real trade test or briefing at your office (with written consent from everyone shown).
3. **Home hero:** your own site or trade-test photography, if you have it.
4. **Service and field photos:** from your own trade tests and briefings, where available.

## Rules for every new image

- **Real and licensed.** Your own photographs, or stock with a licence that covers commercial web use. Record the source and licence in `public/images/credits.json`.
- **No real candidates or workers without written consent.** Do not present anyone as a placed worker unless they have agreed in writing.
- **No identifiable documents.** No passports, CNICs, visas or contracts where text can be read.
- **Safe working conditions.** Hard hats, vests, gloves and eye protection where the task needs them.
- **No client logos or branded sites** without the client's written permission.
- At least 1600px on the long edge. Next.js serves AVIF and WebP at the right size automatically.

## How to replace an image

1. Save the new file over the old one in `public/images/` (same name), or add a new file and update `src` in the content file (`content/pages.ts`, `content/services.ts`, `content/fields.ts` or `content/destinations.ts`).
2. Update the `alt` text in the same content file so it describes what is actually in the new photo.
3. Update `public/images/credits.json`.

## Other visual assets

| Asset             | Status                                                                                                                                              |
| ----------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| Logo              | A temporary monogram mark (`components/layout/logo.tsx`, `app/icon.svg`). Replace with the agency's real logo when supplied, as an SVG if possible. |
| Open Graph images | Generated from text and brand colours (`app/**/opengraph-image.tsx`). No photo needed.                                                              |
| Office map        | Shows the address and a "Get directions" link until `site.mapEmbedUrl` is supplied.                                                                 |
| Client logos      | None. To be added only with each client's written permission.                                                                                       |
