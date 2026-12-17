import type { Metadata } from "next";
import { CircleCheck, Megaphone, Receipt, TriangleAlert } from "lucide-react";
import { getFees, getFraudGuidance, getPageContent } from "@/lib/data";
import { pageMetadata } from "@/lib/seo";
import { Container, Section } from "@/components/ui/layout";
import { LegalReviewTag, Ph, PhBlock } from "@/components/ui/placeholder";
import { PageHero } from "@/components/sections/page-hero";
import { LicenceBlock } from "@/components/sections/licence-block";
import { CtaBand } from "@/components/sections/cta-band";

export async function generateMetadata(): Promise<Metadata> {
  const { meta } = await getPageContent("staySafe");
  return pageMetadata({ ...meta, path: "/job-seekers/stay-safe" });
}

export default async function StaySafePage() {
  const [page, guide, fees, seekers] = await Promise.all([
    getPageContent("staySafe"),
    getFraudGuidance(),
    getFees(),
    getPageContent("jobSeekers"),
  ]);
  return (
    <>
      <PageHero
        variant="band"
        eyebrow={page.hero.eyebrow}
        title={page.hero.title}
        lead={guide.intro}
        crumbs={[
          { name: "Home", path: "/" },
          { name: "For job seekers", path: "/job-seekers" },
          { name: "Stay safe", path: "/job-seekers/stay-safe" },
        ]}
      />

      <Section>
        <Container>
          <PhBlock status={guide.status} note={guide.note}>
            <div className="grid gap-6 lg:grid-cols-2">
              <section
                aria-labelledby="warning-title"
                className="rounded-2xl border border-danger/25 bg-danger-soft p-7 md:p-9"
                data-reveal
                suppressHydrationWarning
              >
                <h2 id="warning-title" className="flex items-center gap-3 text-h2">
                  <TriangleAlert className="size-7 shrink-0 text-danger" aria-hidden="true" />
                  {page.warningTitle}
                </h2>
                <ul className="mt-6 space-y-3">
                  {guide.warningSigns.map((w) => (
                    <li key={w} className="flex gap-3">
                      <span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 rounded-full bg-danger" />
                      <span>{w}</span>
                    </li>
                  ))}
                </ul>
              </section>
              <section
                aria-labelledby="checks-title"
                className="rounded-2xl border border-border bg-surface p-7 md:p-9"
                data-reveal
                suppressHydrationWarning
              >
                <h2 id="checks-title" className="flex items-center gap-3 text-h2">
                  <CircleCheck className="size-7 shrink-0 text-primary" aria-hidden="true" />
                  {page.checksTitle}
                </h2>
                <ol className="mt-6 space-y-3">
                  {guide.checks.map((c, i) => (
                    <li key={c} className="flex gap-3">
                      <span className="inline-flex size-7 shrink-0 items-center justify-center rounded-full bg-primary-soft text-sm font-semibold text-primary">
                        {i + 1}
                      </span>
                      <span className="pt-0.5">{c}</span>
                    </li>
                  ))}
                </ol>
              </section>
            </div>
          </PhBlock>
        </Container>
      </Section>

      <Section tone="alt">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12">
            <section aria-labelledby="licence-title" className="lg:col-span-5">
              <h2 id="licence-title" className="text-h2">
                {page.licenceTitle}
              </h2>
              <p className="mt-3 text-muted measure">{page.licenceText}</p>
              <LicenceBlock className="mt-6" />
            </section>
            <div className="space-y-6 lg:col-span-7">
              <section aria-labelledby="fees-title" className="rounded-2xl border border-border bg-surface p-7 md:p-9">
                <h2 id="fees-title" className="flex flex-wrap items-center gap-3 text-h2">
                  <Receipt className="size-7 shrink-0 text-accent-text" aria-hidden="true" />
                  {fees.heading}
                  <LegalReviewTag />
                </h2>
                <p className="mt-4 measure">
                  <Ph v={fees.body} />
                </p>
              </section>
              <section
                aria-labelledby="report-title"
                className="rounded-2xl border border-border bg-surface p-7 md:p-9"
              >
                <h2 id="report-title" className="flex items-center gap-3 text-h2">
                  <Megaphone className="size-7 shrink-0 text-primary" aria-hidden="true" />
                  {page.reportTitle}
                </h2>
                <p className="mt-4 measure">
                  <Ph v={guide.report} />
                </p>
              </section>
            </div>
          </div>
        </Container>
      </Section>

      <CtaBand title={seekers.register.title} text={seekers.register.text} audience="jobSeeker" />
    </>
  );
}
