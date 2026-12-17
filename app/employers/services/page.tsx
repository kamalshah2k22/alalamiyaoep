import type { Metadata } from "next";
import Link from "next/link";
import { Check } from "lucide-react";
import { getFields, getPageContent, getServices } from "@/lib/data";
import { pageMetadata } from "@/lib/seo";
import { Container, Section, cx } from "@/components/ui/layout";
import { IconTile } from "@/components/ui/icon";
import { ImageSlot } from "@/components/ui/image-slot";
import { ArrowLink, ButtonLink } from "@/components/ui/button";
import { PageHero } from "@/components/sections/page-hero";
import { CtaBand } from "@/components/sections/cta-band";

export async function generateMetadata(): Promise<Metadata> {
  const { meta } = await getPageContent("services");
  return pageMetadata({ ...meta, path: "/employers/services" });
}

export default async function ServicesPage() {
  const [page, services, fields] = await Promise.all([getPageContent("services"), getServices(), getFields()]);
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
          { name: "Services", path: "/employers/services" },
        ]}
      >
        <nav aria-label="Services on this page">
          <ul className="flex flex-wrap gap-2">
            {services.map((s) => (
              <li key={s.slug}>
                <Link
                  href={`#${s.slug}`}
                  className="inline-flex min-h-11 items-center rounded-full border border-border bg-surface px-4 text-sm font-medium hover:border-primary hover:text-primary"
                >
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </PageHero>

      <Section>
        <Container>
          <div className="space-y-20 md:space-y-28">
            {services.map((s, i) => {
              const field = s.relatedField ? fields.find((f) => f.slug === s.relatedField) : undefined;
              const flip = i % 2 === 1;
              return (
                <article
                  key={s.slug}
                  id={s.slug}
                  aria-labelledby={`${s.slug}-title`}
                  className="grid scroll-mt-28 items-start gap-8 lg:grid-cols-12 lg:gap-14"
                >
                  <div
                    className={cx("lg:col-span-5", flip && "lg:order-2 lg:col-start-8")}
                    data-reveal
                    suppressHydrationWarning
                  >
                    <ImageSlot
                      image={s.image}
                      sizes="(min-width: 1024px) 460px, 100vw"
                      className="aspect-[4/3] rounded-2xl"
                      variant={i % 3 === 0 ? "contour" : i % 3 === 1 ? "grid" : "lines"}
                    />
                  </div>
                  <div
                    className={cx("lg:col-span-7", flip && "lg:order-1 lg:col-start-1 lg:row-start-1")}
                    data-reveal
                    suppressHydrationWarning
                  >
                    <div className="flex items-center gap-4">
                      <IconTile name={s.icon} />
                      <span className="font-display text-sm font-semibold text-accent-text">
                        {String(i + 1).padStart(2, "0")} / {String(services.length).padStart(2, "0")}
                      </span>
                    </div>
                    <h2 id={`${s.slug}-title`} className="mt-5 text-h2">
                      {s.title}
                    </h2>
                    <p className="mt-3 text-lead text-muted measure">{s.description}</p>
                    <div className="mt-8 grid gap-8 sm:grid-cols-2">
                      <div>
                        <h3 className="text-sm font-semibold tracking-[0.06em] uppercase">{page.rolesLabel}</h3>
                        <ul className="mt-3 flex flex-wrap gap-2">
                          {s.roles.map((r) => (
                            <li key={r} className="rounded-lg bg-surface-alt px-3 py-1.5 text-sm">
                              {r}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h3 className="text-sm font-semibold tracking-[0.06em] uppercase">{page.supportLabel}</h3>
                        <ul className="mt-3 space-y-2">
                          {s.support.map((p) => (
                            <li key={p} className="flex gap-2.5 text-[0.9375rem]">
                              <Check className="mt-1 size-4 shrink-0 text-primary" aria-hidden="true" />
                              <span>{p}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                    <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2">
                      <ButtonLink href="/contact#request-manpower">{s.cta}</ButtonLink>
                      {field ? (
                        <ArrowLink href={`/job-seekers/fields/${field.slug}`}>
                          Job seeker view: {field.shortTitle}
                        </ArrowLink>
                      ) : null}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </Container>
      </Section>

      <CtaBand title={page.cta.title} text={page.cta.text} audience="employer" />
    </>
  );
}
