import type { Metadata } from "next";
import { getPageContent, getProcess } from "@/lib/data";
import { pageMetadata } from "@/lib/seo";
import { Card, Container, Section, SectionHeader, revealDelay } from "@/components/ui/layout";
import { IconTile } from "@/components/ui/icon";
import { PhBlock } from "@/components/ui/placeholder";
import { HorizontalSteps } from "@/components/ui/stepper";
import { ButtonLink } from "@/components/ui/button";
import { PageHero } from "@/components/sections/page-hero";
import { LinkCards } from "@/components/sections/link-cards";
import { CtaBand } from "@/components/sections/cta-band";

export async function generateMetadata(): Promise<Metadata> {
  const { meta } = await getPageContent("employers");
  return pageMetadata({ ...meta, path: "/employers" });
}

export default async function EmployersPage() {
  const [page, flow] = await Promise.all([getPageContent("employers"), getProcess("employer")]);
  return (
    <>
      <PageHero
        variant="split"
        eyebrow={page.hero.eyebrow}
        title={page.hero.title}
        lead={page.hero.lead}
        image={page.hero.image}
        crumbs={[
          { name: "Home", path: "/" },
          { name: "For employers", path: "/employers" },
        ]}
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/contact#request-manpower" size="lg">
            Request manpower
          </ButtonLink>
          <ButtonLink href="/employers/services" size="lg" variant="secondary">
            View services
          </ButtonLink>
        </div>
      </PageHero>

      <Section labelledBy="benefits-title">
        <Container>
          <SectionHeader id="benefits-title" title={page.benefits.title} />
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {page.benefits.items.map((b, i) => (
              <li key={b.title} data-reveal suppressHydrationWarning style={revealDelay(i)}>
                <Card className="h-full">
                  <IconTile name={b.icon} />
                  <h3 className="mt-5 text-h3">{b.title}</h3>
                  <p className="mt-2 text-[0.9375rem] text-muted">{b.text}</p>
                </Card>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <Section tone="ink" labelledBy="flow-title">
        <Container>
          <SectionHeader id="flow-title" eyebrow={page.flow.eyebrow} title={page.flow.title} intro={flow.intro} />
          <PhBlock status={flow.status} note={flow.note}>
            <HorizontalSteps steps={flow.steps} />
          </PhBlock>
          <p className="mt-10 text-sm text-muted">{flow.caveat}</p>
        </Container>
      </Section>

      <Section labelledBy="explore-title">
        <Container>
          <SectionHeader id="explore-title" title={page.explore.title} />
          <LinkCards cards={page.cards} />
        </Container>
      </Section>

      <CtaBand title={page.cta.title} text={page.cta.text} audience="employer" />
    </>
  );
}
