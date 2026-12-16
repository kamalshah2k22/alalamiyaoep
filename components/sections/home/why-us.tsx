import { getPageContent, getWhyUs } from "@/lib/data";
import { ArrowLink } from "@/components/ui/button";
import { Container, Section, SectionHeader, revealDelay } from "@/components/ui/layout";
import { IconTile } from "@/components/ui/icon";
import { PhBlock } from "@/components/ui/placeholder";

export async function HomeWhyUs() {
  const [page, why] = await Promise.all([getPageContent("home"), getWhyUs()]);
  return (
    <Section labelledBy="why-title">
      <Container>
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <SectionHeader id="why-title" eyebrow={page.why.eyebrow} title={page.why.title} className="mb-0 md:mb-0" />
          <ArrowLink href="/employers/why-us">{page.why.cta}</ArrowLink>
        </div>
        <PhBlock status={why.status} note={why.note} className="mt-10 md:mt-14">
          <ol className="grid gap-px overflow-hidden rounded-3xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
            {why.reasons.map((r, i) => (
              <li
                key={r.id}
                className="flex flex-col bg-surface p-7"
                data-reveal
                suppressHydrationWarning
                style={revealDelay(i)}
              >
                <div className="flex items-center justify-between">
                  <IconTile name={r.icon} />
                  <span aria-hidden="true" className="font-display text-sm font-semibold text-accent-text">
                    0{i + 1}
                  </span>
                </div>
                <h3 className="mt-6 text-h3">{r.title}</h3>
                <p className="mt-2 text-[0.9375rem] text-muted">{r.summary}</p>
              </li>
            ))}
          </ol>
        </PhBlock>
      </Container>
    </Section>
  );
}
