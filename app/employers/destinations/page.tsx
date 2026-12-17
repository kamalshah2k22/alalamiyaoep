import type { Metadata } from "next";
import { Info, MapPin } from "lucide-react";
import { getDestinations, getPageContent } from "@/lib/data";
import { pageMetadata } from "@/lib/seo";
import { Container, Section } from "@/components/ui/layout";
import { Ph } from "@/components/ui/placeholder";
import { ImageSlot } from "@/components/ui/image-slot";
import { PageHero } from "@/components/sections/page-hero";
import { DestinationsMap } from "@/components/sections/destinations-map";
import { CtaBand } from "@/components/sections/cta-band";

export async function generateMetadata(): Promise<Metadata> {
  const { meta } = await getPageContent("destinations");
  return pageMetadata({ ...meta, path: "/employers/destinations" });
}

export default async function DestinationsPage() {
  const [page, destinations] = await Promise.all([getPageContent("destinations"), getDestinations()]);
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
          { name: "Destinations", path: "/employers/destinations" },
        ]}
      />

      <Section size="compact">
        <Container>
          <div className="grid items-start gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7" data-reveal suppressHydrationWarning>
              <DestinationsMap destinations={destinations} />
            </div>
            <aside
              className="rounded-2xl border border-border bg-surface-alt p-6 lg:col-span-5"
              data-reveal
              suppressHydrationWarning
            >
              <p className="flex gap-3 text-[0.9375rem] text-muted">
                <Info className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
                <span>{page.editorialNote}</span>
              </p>
              <nav aria-label="Countries on this page" className="mt-5">
                <ul className="grid gap-2">
                  {destinations.map((d) => (
                    <li key={d.slug}>
                      <a
                        href={`#${d.slug}`}
                        className="flex min-h-11 items-center justify-between rounded-xl bg-surface px-4 font-semibold hover:text-primary"
                      >
                        {d.name}
                        <span className="text-sm font-normal text-muted">{d.cities[0]}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </aside>
          </div>
        </Container>
      </Section>

      <Section tone="alt">
        <Container>
          <div className="grid gap-6">
            {destinations.map((d) => (
              <article
                key={d.slug}
                id={d.slug}
                aria-labelledby={`${d.slug}-title`}
                className="grid scroll-mt-28 overflow-hidden rounded-xl border border-border bg-surface lg:grid-cols-12"
                data-reveal
                suppressHydrationWarning
              >
                <ImageSlot
                  image={d.image}
                  sizes="(min-width: 1024px) 400px, 100vw"
                  className="aspect-[16/9] lg:col-span-4 lg:aspect-auto lg:min-h-full"
                />
                <div className="grid gap-8 p-7 md:p-10 lg:col-span-8">
                  <div>
                    <h2 id={`${d.slug}-title`} className="text-h2">
                      {d.status === "placeholder" ? (
                        <Ph v={{ value: d.name, status: "placeholder", note: d.note }} />
                      ) : (
                        d.name
                      )}
                    </h2>
                    <p className="mt-3 flex items-center gap-2 text-sm text-muted">
                      <MapPin className="size-4 text-primary" aria-hidden="true" />
                      <span className="sr-only">{page.citiesLabel}: </span>
                      {d.cities.join(", ")}
                    </p>
                    <p className="mt-4 text-muted measure">{d.overview}</p>
                  </div>
                  <div className="grid gap-8 sm:grid-cols-2">
                    <div>
                      <h3 className="text-sm font-semibold tracking-[0.06em] uppercase">{page.sectorsLabel}</h3>
                      <ul className="mt-3 space-y-2">
                        {d.sectors.map((s) => (
                          <li key={s} className="rounded-lg bg-surface-alt px-3 py-2 text-[0.9375rem]">
                            {s}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold tracking-[0.06em] uppercase">{page.goodToKnowLabel}</h3>
                      <ul className="mt-3 list-disc space-y-2 ps-5 text-[0.9375rem] text-muted marker:text-accent">
                        {d.goodToKnow.map((g) => (
                          <li key={g}>{g}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
          <p className="mt-8 text-sm text-muted">{page.clientsNote}</p>
        </Container>
      </Section>

      <CtaBand title={page.cta.title} text={page.cta.text} audience="employer" />
    </>
  );
}
