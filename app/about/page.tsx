import type { Metadata } from "next";
import { Clock, MapPin, Phone, UserRound } from "lucide-react";
import { getAbout, getPageContent, getSite } from "@/lib/data";
import { pageMetadata } from "@/lib/seo";
import { Container, Section, SectionHeader, revealDelay } from "@/components/ui/layout";
import { IconTile } from "@/components/ui/icon";
import { Ph, PhBlock } from "@/components/ui/placeholder";
import { PageHero } from "@/components/sections/page-hero";
import { LicenceBlock } from "@/components/sections/licence-block";
import { OfficeMap } from "@/components/sections/office-map";
import { CtaBand } from "@/components/sections/cta-band";

export async function generateMetadata(): Promise<Metadata> {
  const { meta } = await getPageContent("about");
  return pageMetadata({ ...meta, path: "/about" });
}

export default async function AboutPage() {
  const [page, about, site, home] = await Promise.all([
    getPageContent("about"),
    getAbout(),
    getSite(),
    getPageContent("home"),
  ]);
  const person = site.contactPerson;
  return (
    <>
      <PageHero
        variant="split"
        eyebrow={page.hero.eyebrow}
        title={page.hero.title}
        lead={<Ph v={about.mission}>{about.mission.value}</Ph>}
        image={page.hero.image}
        crumbs={[
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ]}
      />

      <Section labelledBy="story-title">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4">
              <SectionHeader
                id="story-title"
                eyebrow={page.storyTitle}
                title={page.storyHeading}
                className="mb-0 md:mb-0"
              />
            </div>
            <PhBlock status={about.story.status} note={about.story.note} className="lg:col-span-8">
              <div className="space-y-5 text-[1.0625rem] measure">
                {about.story.value.map((p, i) => (
                  <p
                    key={i}
                    className={i === 0 ? "text-lead font-medium text-fg" : "text-muted"}
                    data-reveal
                    suppressHydrationWarning
                  >
                    {p}
                  </p>
                ))}
              </div>
            </PhBlock>
          </div>
        </Container>
      </Section>

      <Section tone="alt" labelledBy="values-title">
        <Container>
          <SectionHeader id="values-title" title={page.valuesTitle} />
          <PhBlock status={about.values.status} note={about.values.note}>
            <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {about.values.items.map((v, i) => (
                <li
                  key={v.id}
                  className="rounded-2xl border border-border bg-surface p-6"
                  data-reveal
                  suppressHydrationWarning
                  style={revealDelay(i)}
                >
                  <IconTile name={v.icon} />
                  <h3 className="mt-5 text-h3">{v.title}</h3>
                  <p className="mt-2 text-[0.9375rem] text-muted">{v.text}</p>
                </li>
              ))}
            </ul>
          </PhBlock>
        </Container>
      </Section>

      <Section labelledBy="people-title">
        <Container>
          <div className="grid gap-10 lg:grid-cols-2">
            <section aria-labelledby="people-title">
              <h2 id="people-title" className="text-h2">
                {page.peopleTitle}
              </h2>
              {person.show ? (
                <div className="mt-6 flex items-center gap-5 rounded-3xl border border-border bg-surface p-6">
                  <span
                    className="inline-flex size-20 shrink-0 items-center justify-center rounded-2xl bg-surface-alt text-muted"
                    title="Photo placeholder: supply a consented portrait"
                  >
                    <UserRound className="size-9" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-display text-lg font-semibold">
                      <Ph v={person.name} />
                    </p>
                    <p className="text-muted">
                      <Ph v={person.title} />
                    </p>
                    <a
                      href={`tel:${site.phones[0].tel}`}
                      className="mt-2 inline-flex min-h-11 items-center gap-2 font-semibold text-primary hover:underline"
                    >
                      <Phone className="size-4" aria-hidden="true" />
                      {site.phones[0].display}
                    </a>
                  </div>
                </div>
              ) : null}
              <h2 className="mt-10 text-h3">{page.complianceTitle}</h2>
              <p className="mt-3 text-muted measure">{about.compliance}</p>
              <LicenceBlock className="mt-6" />
            </section>

            <section aria-labelledby="office-title">
              <h2 id="office-title" className="text-h2">
                {page.officeTitle}
              </h2>
              <ul className="mt-6 space-y-3 text-[0.9375rem]">
                <li className="flex gap-3">
                  <MapPin className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
                  <span>
                    {site.address.line1}, {site.address.line2}, {site.address.area}, {site.address.city}
                  </span>
                </li>
                <li className="flex gap-3">
                  <Clock className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
                  <Ph v={site.officeHours} />
                </li>
              </ul>
              <OfficeMap site={site} className="mt-6" />
            </section>
          </div>
        </Container>
      </Section>

      <CtaBand title={home.cta.title} text={home.cta.text} />
    </>
  );
}
