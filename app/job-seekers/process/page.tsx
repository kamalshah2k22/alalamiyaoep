import type { Metadata } from "next";
import { Info } from "lucide-react";
import { getPageContent, getProcess, getStats } from "@/lib/data";
import { pageMetadata } from "@/lib/seo";
import { Container, Section } from "@/components/ui/layout";
import { PhBlock } from "@/components/ui/placeholder";
import { Stepper } from "@/components/ui/stepper";
import { ArrowLink } from "@/components/ui/button";
import { PageHero } from "@/components/sections/page-hero";
import { CtaBand } from "@/components/sections/cta-band";

export async function generateMetadata(): Promise<Metadata> {
  const { meta } = await getPageContent("process");
  return pageMetadata({ ...meta, path: "/job-seekers/process" });
}

export default async function ProcessPage() {
  const [page, process, stats] = await Promise.all([getPageContent("process"), getProcess("jobSeeker"), getStats()]);
  return (
    <>
      <PageHero
        variant="band"
        eyebrow={page.hero.eyebrow}
        title={page.hero.title}
        lead={
          <>
            {process.intro} There are {stats.jobSeekerSteps} steps in total.
          </>
        }
        crumbs={[
          { name: "Home", path: "/" },
          { name: "For job seekers", path: "/job-seekers" },
          { name: "Recruitment process", path: "/job-seekers/process" },
        ]}
      />

      <Section>
        <Container>
          <div className="grid gap-12 lg:grid-cols-12">
            <PhBlock status={process.status} note={process.note} className="lg:col-span-8">
              <h2 className="sr-only">The steps</h2>
              <Stepper steps={process.steps} detailed youDoLabel={page.youDoLabel} />
            </PhBlock>
            <aside className="lg:col-span-4">
              <div className="space-y-5 lg:sticky lg:top-28">
                <div className="rounded-2xl border border-border bg-surface-alt p-6">
                  <p className="flex gap-3 text-[0.9375rem]">
                    <Info className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
                    <span>{process.caveat}</span>
                  </p>
                </div>
                <div className="rounded-2xl border border-border bg-surface p-6">
                  <h2 className="text-h3">Before you start</h2>
                  <ul className="mt-3 space-y-1">
                    <li>
                      <ArrowLink href="/job-seekers/fields">See which trades are needed</ArrowLink>
                    </li>
                    <li>
                      <ArrowLink href="/job-seekers/stay-safe">Learn how to avoid fraud</ArrowLink>
                    </li>
                  </ul>
                </div>
              </div>
            </aside>
          </div>
        </Container>
      </Section>

      <CtaBand title={page.cta.title} text={page.cta.text} audience="jobSeeker" />
    </>
  );
}
