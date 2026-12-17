import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getFields, getPageContent } from "@/lib/data";
import { pageMetadata } from "@/lib/seo";
import { Container, Section, revealDelay } from "@/components/ui/layout";
import { IconTile } from "@/components/ui/icon";
import { ImageSlot } from "@/components/ui/image-slot";
import { PageHero } from "@/components/sections/page-hero";
import { CtaBand } from "@/components/sections/cta-band";

export async function generateMetadata(): Promise<Metadata> {
  const { meta } = await getPageContent("fieldsIndex");
  return pageMetadata({ ...meta, path: "/job-seekers/fields" });
}

export default async function FieldsIndexPage() {
  const [page, fields, seekers] = await Promise.all([
    getPageContent("fieldsIndex"),
    getFields(),
    getPageContent("jobSeekers"),
  ]);
  return (
    <>
      <PageHero
        variant="band"
        eyebrow={page.hero.eyebrow}
        title={page.hero.title}
        lead={page.hero.lead}
        crumbs={[
          { name: "Home", path: "/" },
          { name: "For job seekers", path: "/job-seekers" },
          { name: "Recruitment fields", path: "/job-seekers/fields" },
        ]}
      />
      <Section>
        <Container>
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {fields.map((f, i) => (
              <li key={f.slug} data-reveal suppressHydrationWarning style={revealDelay(i)}>
                <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface shadow-card transition-[border-color,transform] focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-primary focus-within:outline-solid hover:-translate-y-0.5 hover:border-primary/50">
                  <ImageSlot
                    image={f.image}
                    sizes="(min-width: 1024px) 370px, (min-width: 640px) 50vw, 100vw"
                    className="aspect-[16/9]"
                    variant={(["contour", "grid", "lines"] as const)[i % 3]}
                  />
                  <div className="flex flex-1 flex-col p-6">
                    <IconTile name={f.icon} />
                    <h2 className="mt-4 text-h3">
                      <Link
                        href={`/job-seekers/fields/${f.slug}`}
                        className="after:absolute after:inset-0 focus-visible:outline-none"
                      >
                        {f.title}
                      </Link>
                    </h2>
                    <p className="mt-2 flex-1 text-[0.9375rem] text-muted">{f.summary}</p>
                    <span
                      aria-hidden="true"
                      className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary"
                    >
                      {f.roles.length} typical roles
                      <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5 rtl:rotate-180" />
                    </span>
                  </div>
                </article>
              </li>
            ))}
          </ul>
        </Container>
      </Section>
      <CtaBand title={seekers.register.title} text={seekers.register.text} audience="jobSeeker" />
    </>
  );
}
