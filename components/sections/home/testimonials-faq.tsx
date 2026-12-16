import { Quote } from "lucide-react";
import { getFaqs, getPageContent, getTestimonials } from "@/lib/data";
import { showPlaceholderMarkers } from "@/lib/env";
import { Accordion } from "@/components/ui/accordion";
import { Container, Section, SectionHeader } from "@/components/ui/layout";
import { Ph, PhBlock } from "@/components/ui/placeholder";
import { JsonLd, faqJsonLd } from "@/lib/seo";

/**
 * Testimonials render only with consented quotes. With none, a marked slot
 * shows in development and preview, and the section is omitted in production.
 */
export async function Testimonials() {
  const [page, items] = await Promise.all([getPageContent("home"), getTestimonials()]);
  if (items.length === 0 && !showPlaceholderMarkers) return null;

  return (
    <Section tone="alt" labelledBy="testimonials-title" size="compact">
      <Container>
        <SectionHeader id="testimonials-title" eyebrow={page.testimonials.eyebrow} title={page.testimonials.title} />
        {items.length === 0 ? (
          <PhBlock status="placeholder" note="Add consented testimonials in content/testimonials.ts">
            <figure className="max-w-3xl rounded-3xl border border-dashed border-border-strong/60 bg-surface p-8">
              <Quote className="size-8 text-accent" aria-hidden="true" />
              <blockquote className="mt-4 text-lead text-muted">
                A client quote will appear here once the client has given written permission to publish it.
              </blockquote>
              <figcaption className="mt-4 text-sm text-muted">Name and role of the client</figcaption>
            </figure>
          </PhBlock>
        ) : (
          <ul className="grid gap-5 md:grid-cols-2">
            {items.map((t) => (
              <li key={t.name}>
                <figure className="h-full rounded-3xl border border-border bg-surface p-8">
                  <Quote className="size-8 text-accent" aria-hidden="true" />
                  <blockquote className="mt-4 text-lead">{t.quote}</blockquote>
                  <figcaption className="mt-4 text-sm text-muted">
                    <span className="font-semibold text-fg">{t.name}</span>, {t.role}
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        )}
      </Container>
    </Section>
  );
}

export async function HomeFaq() {
  const [page, faqs] = await Promise.all([getPageContent("home"), getFaqs()]);
  return (
    <Section labelledBy="faq-title">
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <SectionHeader id="faq-title" eyebrow={page.faq.eyebrow} title={page.faq.title} />
          </div>
          <div className="lg:col-span-8" data-reveal suppressHydrationWarning>
            <Accordion
              items={faqs.map((f) => ({
                id: `faq-${f.id}`,
                title: f.question,
                content: (
                  <p>
                    <Ph v={f.answer} />
                  </p>
                ),
              }))}
            />
          </div>
        </div>
      </Container>
      <JsonLd data={faqJsonLd(faqs)} />
    </Section>
  );
}
