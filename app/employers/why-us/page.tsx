import type { Metadata } from "next";
import { Check } from "lucide-react";
import { getPageContent, getWhyUsDetail } from "@/lib/data";
import { pageMetadata } from "@/lib/seo";
import { Container, Section } from "@/components/ui/layout";
import { IconTile } from "@/components/ui/icon";
import { PhBlock } from "@/components/ui/placeholder";
import { PageHero } from "@/components/sections/page-hero";
import { LicenceBlock } from "@/components/sections/licence-block";
import { CtaBand } from "@/components/sections/cta-band";

export async function generateMetadata(): Promise<Metadata> {
  const { meta } = await getPageContent("whyUs");
  return pageMetadata({ ...meta, path: "/employers/why-us" });
}

export default async function WhyUsPage() {
  const [page, detail] = await Promise.all([getPageContent("whyUs"), getWhyUsDetail()]);
  return (
    <>
      <PageHero
        variant="band"
        eyebrow={page.hero.eyebrow}
        title={page.hero.title}
        lead={page.hero.lead}
        crumbs={[
          { name: "Home", path: "/" },
          { name: "For employers", path: "/employers" },
          { name: "Why Al Alamiya", path: "/employers/why-us" },
        ]}
      />

      <Section>
        <Container>
          <div className="grid gap-12 lg:grid-cols-12">
            <PhBlock status={detail.status} note={detail.note} className="lg:col-span-8">
              <div className="divide-y divide-border">
                {detail.sections.map((s, i) => (
                  <section
                    key={s.id}
                    aria-labelledby={`why-${s.id}`}
                    className="grid gap-5 py-10 first:pt-0 last:pb-0 sm:grid-cols-[auto_1fr] sm:gap-8"
                    data-reveal
                    suppressHydrationWarning
                  >
                    <div className="flex items-center gap-4 sm:flex-col sm:items-start">
                      <IconTile name={s.icon} size="lg" />
                      <span aria-hidden="true" className="font-display text-sm font-semibold text-accent-text">
                        0{i + 1}
                      </span>
                    </div>
                    <div>
                      <h2 id={`why-${s.id}`} className="text-h2">
                        {s.title}
                      </h2>
                      <p className="mt-3 text-lead text-muted measure">{s.lead}</p>
                      <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                        {s.points.map((p) => (
                          <li
                            key={p}
                            className="flex gap-3 rounded-xl border border-border bg-surface p-4 text-[0.9375rem]"
                          >
                            <Check className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
                            <span>{p}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </section>
                ))}
              </div>
            </PhBlock>
            <aside className="lg:col-span-4">
              <div className="lg:sticky lg:top-28">
                <h2 className="mb-4 text-h3">Check our licence</h2>
                <LicenceBlock />
              </div>
            </aside>
          </div>
        </Container>
      </Section>

      <CtaBand title={page.cta.title} text={page.cta.text} audience="employer" />
    </>
  );
}
