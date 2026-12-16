import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CircleCheck, FileText, Info } from "lucide-react";
import { getFieldBySlug, getFields, getPageContent } from "@/lib/data";
import { pageMetadata } from "@/lib/seo";
import { Container, Section } from "@/components/ui/layout";
import { IconTile } from "@/components/ui/icon";
import { PhBlock } from "@/components/ui/placeholder";
import { ButtonLink } from "@/components/ui/button";
import { PageHero } from "@/components/sections/page-hero";
import { CtaBand } from "@/components/sections/cta-band";

/**
 * Every valid field is prerendered by generateStaticParams, and unknown slugs
 * are answered with a 404 in proxy.ts before rendering. Only unknown slugs
 * could block, so instant-navigation validation is not needed here.
 */
export const instant = false;

export async function generateStaticParams() {
  const fields = await getFields();
  return fields.map((f) => ({ field: f.slug }));
}

export async function generateMetadata({ params }: PageProps<"/job-seekers/fields/[field]">): Promise<Metadata> {
  const { field: slug } = await params;
  const field = await getFieldBySlug(slug);
  if (!field) return {};
  return pageMetadata({
    title: `${field.title} jobs abroad`,
    description: field.metaDescription,
    path: `/job-seekers/fields/${field.slug}`,
  });
}

export default async function FieldPage({ params }: PageProps<"/job-seekers/fields/[field]">) {
  const { field: slug } = await params;
  const [field, all, labels, seekers] = await Promise.all([
    getFieldBySlug(slug),
    getFields(),
    getPageContent("field"),
    getPageContent("jobSeekers"),
  ]);
  if (!field) notFound();
  const others = all.filter((f) => f.slug !== field.slug);

  return (
    <>
      <PageHero
        variant="split"
        eyebrow="Recruitment field"
        title={field.title}
        lead={field.intro}
        image={field.image}
        crumbs={[
          { name: "Home", path: "/" },
          { name: "For job seekers", path: "/job-seekers" },
          { name: "Recruitment fields", path: "/job-seekers/fields" },
          { name: field.shortTitle, path: `/job-seekers/fields/${field.slug}` },
        ]}
      >
        <ButtonLink href="/contact#register-interest" size="lg">
          Register your interest
        </ButtonLink>
      </PageHero>

      <Section>
        <Container>
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="space-y-14 lg:col-span-8">
              <section aria-labelledby="roles-title">
                <h2 id="roles-title" className="text-h2">
                  {labels.rolesLabel}
                </h2>
                <ul className="mt-6 grid gap-4 sm:grid-cols-2">
                  {field.roles.map((r) => (
                    <li
                      key={r.name}
                      className="rounded-2xl border border-border bg-surface p-5"
                      data-reveal
                      suppressHydrationWarning
                    >
                      <h3 className="font-display font-semibold">{r.name}</h3>
                      <p className="mt-1 text-[0.9375rem] text-muted">{r.detail}</p>
                    </li>
                  ))}
                </ul>
              </section>

              <section aria-labelledby="req-title">
                <h2 id="req-title" className="text-h2">
                  {labels.requirementsLabel}
                </h2>
                <p className="mt-2 text-muted">{labels.requirementsNote}</p>
                <PhBlock status={field.requirements.status} note={field.requirements.note} className="mt-6">
                  <ul className="space-y-3">
                    {field.requirements.value.map((r) => (
                      <li key={r} className="flex gap-3">
                        <CircleCheck className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
                        <span>{r}</span>
                      </li>
                    ))}
                  </ul>
                </PhBlock>
              </section>

              <section aria-labelledby="prep-title" className="rounded-3xl bg-surface-alt p-7 md:p-9">
                <h2 id="prep-title" className="text-h2">
                  {labels.prepareLabel}
                </h2>
                <ul className="mt-6 space-y-3">
                  {field.prepare.map((p) => (
                    <li key={p} className="flex gap-3">
                      <FileText className="mt-0.5 size-5 shrink-0 text-accent-text" aria-hidden="true" />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-6 text-sm text-muted">
                  Do not send passport or CNIC copies through this website. We will ask for documents in person when
                  they are needed.
                </p>
              </section>

              <p className="flex gap-3 rounded-2xl border border-border p-5 text-[0.9375rem] text-muted">
                <Info className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
                <span>{labels.payNote}</span>
              </p>
            </div>

            <aside className="lg:col-span-4">
              <div className="space-y-6 lg:sticky lg:top-28">
                <nav aria-labelledby="other-fields" className="rounded-2xl border border-border bg-surface p-6">
                  <h2 id="other-fields" className="text-h3">
                    {labels.otherFields}
                  </h2>
                  <ul className="mt-4 space-y-1">
                    {others.map((o) => (
                      <li key={o.slug}>
                        <Link
                          href={`/job-seekers/fields/${o.slug}`}
                          className="flex min-h-12 items-center gap-3 rounded-xl px-2 hover:bg-surface-alt"
                        >
                          <IconTile name={o.icon} size="sm" />
                          <span className="font-medium">{o.title}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </nav>
                <Link
                  href="/job-seekers/stay-safe"
                  className="block rounded-2xl border border-s-4 border-border border-s-accent bg-surface p-5 text-[0.9375rem] hover:border-primary"
                >
                  <span className="font-semibold">Stay safe:</span> check our licence and learn the warning signs of
                  recruitment fraud.
                </Link>
              </div>
            </aside>
          </div>
        </Container>
      </Section>

      <CtaBand title={seekers.register.title} text={seekers.register.text} audience="jobSeeker" />
    </>
  );
}
