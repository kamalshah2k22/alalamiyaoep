import { getPageContent, getProcess } from "@/lib/data";
import { ArrowLink } from "@/components/ui/button";
import { Container, Section, SectionHeader } from "@/components/ui/layout";
import { PhBlock } from "@/components/ui/placeholder";
import { Stepper } from "@/components/ui/stepper";

/** Two-column timeline: sticky intro on the left, line-drawn steps on the right. */
export async function ProcessOverview() {
  const [page, process] = await Promise.all([getPageContent("home"), getProcess("overview")]);
  return (
    <Section tone="ink" labelledBy="process-title">
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <SectionHeader
                id="process-title"
                eyebrow={page.process.eyebrow}
                title={page.process.title}
                intro={process.intro}
                className="mb-6 md:mb-6"
              />
              <p
                className="rounded-xl border border-border bg-surface-alt px-4 py-3 text-sm text-muted"
                data-reveal
                suppressHydrationWarning
              >
                {process.caveat}
              </p>
              <ArrowLink href="/job-seekers/process" className="mt-4">
                {page.process.cta}
              </ArrowLink>
            </div>
          </div>
          <PhBlock status={process.status} note={process.note} className="lg:col-span-7">
            <Stepper steps={process.steps} />
          </PhBlock>
        </div>
      </Container>
    </Section>
  );
}
