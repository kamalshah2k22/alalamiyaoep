import type { LegalDoc } from "@/content/_schema";
import { Container, Section } from "@/components/ui/layout";
import { LegalReviewTag, Ph, PhBlock } from "@/components/ui/placeholder";
import { PageHero } from "./page-hero";

export function LegalDocument({ doc, path }: { doc: LegalDoc; path: string }) {
  return (
    <>
      <PageHero
        title={doc.title}
        lead={
          <>
            Last updated: <Ph v={doc.updated} />
          </>
        }
        crumbs={[
          { name: "Home", path: "/" },
          { name: doc.title, path },
        ]}
      />
      <Section size="compact">
        <Container narrow>
          <PhBlock status={doc.status} note={doc.note} label="Draft">
            <nav aria-label="On this page" className="mb-10 rounded-2xl border border-border bg-surface-alt p-5">
              <ol className="grid gap-1 sm:grid-cols-2">
                {doc.sections.map((s, i) => (
                  <li key={s.heading}>
                    <a
                      href={`#s-${i + 1}`}
                      className="inline-flex min-h-10 items-center text-[0.9375rem] text-primary hover:underline"
                    >
                      {i + 1}. {s.heading}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
            <div className="space-y-10">
              {doc.sections.map((s, i) => (
                <section key={s.heading} id={`s-${i + 1}`} aria-labelledby={`s-${i + 1}-h`} className="scroll-mt-28">
                  <h2 id={`s-${i + 1}-h`} className="text-h3">
                    {i + 1}. {s.heading}
                    {s.legalReview ? <LegalReviewTag /> : null}
                  </h2>
                  <div className="mt-3 space-y-3 text-muted measure">
                    {s.body.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </div>
                </section>
              ))}
            </div>
          </PhBlock>
        </Container>
      </Section>
    </>
  );
}
