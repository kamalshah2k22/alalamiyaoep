import type { Metadata } from "next";
import Link from "next/link";
import { Check } from "lucide-react";
import { getFields, getJobSeekerCommitments, getPageContent } from "@/lib/data";
import { pageMetadata } from "@/lib/seo";
import { Container, Section, SectionHeader } from "@/components/ui/layout";
import { IconTile } from "@/components/ui/icon";
import { PhBlock } from "@/components/ui/placeholder";
import { ButtonLink } from "@/components/ui/button";
import { PageHero } from "@/components/sections/page-hero";
import { LinkCards } from "@/components/sections/link-cards";
import { StaySafePanel } from "@/components/sections/stay-safe-panel";
import { CtaBand } from "@/components/sections/cta-band";

export async function generateMetadata(): Promise<Metadata> {
  const { meta } = await getPageContent("jobSeekers");
  return pageMetadata({ ...meta, path: "/job-seekers" });
}

export default async function JobSeekersPage() {
  const [page, home, commitments, fields] = await Promise.all([
    getPageContent("jobSeekers"),
    getPageContent("home"),
    getJobSeekerCommitments(),
    getFields(),
  ]);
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
          { name: "For job seekers", path: "/job-seekers" },
        ]}
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/contact#register-interest" size="lg">
            {page.register.cta}
          </ButtonLink>
          <ButtonLink href="/job-seekers/process" size="lg" variant="secondary">
            How it works
          </ButtonLink>
        </div>
      </PageHero>

      <Section labelledBy="start-title">
        <Container>
          <SectionHeader id="start-title" title={page.start.title} />
          <LinkCards cards={page.cards} />
        </Container>
      </Section>

      <Section tone="alt" labelledBy="fields-title" size="compact">
        <Container>
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <SectionHeader id="fields-title" title="Fields we recruit for" className="mb-0 md:mb-0" />
          </div>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {fields.map((f) => (
              <li key={f.slug}>
                <Link
                  href={`/job-seekers/fields/${f.slug}`}
                  className="flex min-h-16 items-center gap-4 rounded-2xl border border-border bg-surface px-4 py-3 transition-colors hover:border-primary"
                >
                  <IconTile name={f.icon} size="sm" />
                  <span>
                    <span className="block font-semibold">{f.title}</span>
                    <span className="block text-sm text-muted">{f.summary}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <Section tone="ink" labelledBy="commit-title">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <SectionHeader id="commit-title" title={page.commitments.title} className="mb-0 md:mb-0" />
            </div>
            <PhBlock status={commitments.status} note={commitments.note} className="lg:col-span-7">
              <ul className="space-y-3">
                {commitments.items.map((c) => (
                  <li
                    key={c}
                    className="flex gap-3 rounded-2xl border border-border bg-surface p-5"
                    data-reveal
                    suppressHydrationWarning
                  >
                    <Check className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </PhBlock>
          </div>
        </Container>
      </Section>

      <StaySafePanel title={home.staySafe.title} text={home.staySafe.text} cta={home.staySafe.cta} />

      <CtaBand title={page.register.title} text={page.register.text} audience="jobSeeker" />
    </>
  );
}
