# Image plan

No photographs are on the site yet. Every image position shows a calm designed fallback, a tinted panel with a line pattern, until a real image is supplied. In development and preview the fallback also shows the brief, so reviewers can see what belongs there.

## Rules for every image

- **Real and licensed.** Use the agency's own photographs, or stock with a licence that covers commercial web use. Record the source and licence in the table below.
- **No real candidates or workers without written consent.** Do not show anyone as a "placed worker" unless they have agreed in writing.
- **No identifiable documents.** No passports, CNICs, visas or contracts where text can be read.
- **Safe working conditions.** Hard hats, vests, gloves and eye protection where the task needs them.
- **No client logos or branded sites** without the client's written permission.
- Supply at least 1600px on the long edge. Next.js serves AVIF and WebP at the right size automatically.

## How to add an image

1. Put the file in `public/images/`, for example `public/images/home-hero.jpg`.
2. In the content file listed below, set `src` to the path: `src: "/images/home-hero.jpg"`.
3. Check the `alt` text still describes what is actually in the photo, and update it if not.

## Image slots

Status for all slots: **not supplied**. Source and licence: **to be recorded**.

| Page                                    | Content file and key                            | Shape                            | Brief                                                                                      | Alt text (update to match the real photo)                                                   |
| --------------------------------------- | ----------------------------------------------- | -------------------------------- | ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------- |
| Home, hero                              | `content/pages.ts` home.hero.image              | 5:4 mobile, 16:11 desktop        | Wide, calm site scene: workers in PPE, structure or cranes, soft light                     | Construction workers in safety gear on a large building site at dusk                        |
| Employers overview, hero                | `content/pages.ts` employers.hero.image         | 4:3                              | Supervisor or engineer on a site, professional and calm                                    | Site engineer and foreman reviewing drawings beside a building under construction           |
| Job seekers overview, hero              | `content/pages.ts` jobSeekers.hero.image        | 4:3                              | Dignified portrait of a worker in PPE on site, not identifiable as a real placed candidate | Technician in a hard hat smiling on a construction site                                     |
| About, hero                             | `content/pages.ts` about.hero.image             | 4:3                              | Islamabad city view, daylight, no people                                                   | Islamabad skyline with the Margalla Hills in the background                                 |
| Services: construction labour           | `content/services.ts` construction-labour       | 4:3 (also home industries, 16:9) | Construction site with workers in full PPE                                                 | Construction workers in hard hats and high-visibility vests working on a concrete structure |
| Services: heavy equipment operators     | `content/services.ts` heavy-equipment-operators | 4:3                              | Heavy equipment in operation, operator visible in PPE                                      | Excavator operator at the controls of a tracked excavator on an earthworks site             |
| Services: technical staff               | `content/services.ts` technical-staff           | 4:3                              | Technician at work on electrical or mechanical equipment                                   | Electrician wearing safety glasses and gloves testing a distribution board                  |
| Services: AC and HVAC                   | `content/services.ts` ac-hvac-technicians       | 4:3                              | AC or HVAC technician working on equipment                                                 | HVAC technician servicing a rooftop air conditioning unit                                   |
| Services: labour visa and documentation | `content/services.ts` labour-visa-support       | 4:3                              | Office documentation work, no identifiable personal documents visible                      | Recruitment officer reviewing a document file at an office desk                             |
| Services: HR consulting                 | `content/services.ts` hr-consulting             | 4:3 (also home industries, 16:9) | Meeting or interview setting, professional and calm                                        | Two professionals discussing a recruitment plan at a meeting table                          |
| Field: construction trades              | `content/fields.ts` construction-trades         | 16:9 card, 4:3 page hero         | Tradesperson at work on a construction site, full PPE                                      | Mason in a hard hat laying concrete blocks on a building site                               |
| Field: heavy equipment                  | `content/fields.ts` heavy-equipment             | 16:9 card, 4:3 page hero         | Heavy plant with operator, safe working conditions                                         | Operator climbing into the cab of a wheel loader on a construction site                     |
| Field: electrical and mechanical        | `content/fields.ts` electrical-mechanical       | 16:9 card, 4:3 page hero         | Welder or electrician at work, full PPE                                                    | Welder in a protective helmet and gloves welding a steel joint                              |
| Field: AC and HVAC                      | `content/fields.ts` ac-hvac                     | 16:9 card, 4:3 page hero         | AC technician working on an outdoor unit                                                   | Technician checking pressure gauges on an air conditioning unit                             |
| Field: drivers and mechanics            | `content/fields.ts` drivers-mechanics           | 16:9 card, 4:3 page hero         | Fleet workshop or heavy vehicle, worker in PPE                                             | Mechanic in overalls inspecting the engine of a truck in a workshop                         |
| Field: general labour                   | `content/fields.ts` general-labour              | 16:9 card, 4:3 page hero         | General site work, team in full PPE                                                        | Site labourers in hard hats and vests moving materials on a construction site               |

Images are cropped to the shape with `object-cover`, so keep the subject near the centre.

## Other visual assets

| Asset             | Status                                                                                                                                              |
| ----------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| Logo              | A temporary monogram mark (`components/layout/logo.tsx`, `app/icon.svg`). Replace with the agency's real logo when supplied, as an SVG if possible. |
| Open Graph images | Generated from text and brand colours (`app/**/opengraph-image.tsx`). No photo needed.                                                              |
| Office map        | Shows the address and a "Get directions" link until `site.mapEmbedUrl` is supplied.                                                                 |
| Client logos      | None. To be added only with each client's written permission.                                                                                       |
