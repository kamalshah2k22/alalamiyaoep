import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getFields, getPageContent, getServices } from "@/lib/data";
import { Container, Section, SectionHeader, revealDelay } from "@/components/ui/layout";
import { IconTile } from "@/components/ui/icon";
import { ImageSlot } from "@/components/ui/image-slot";

/**
 * Photo cards for the six industries from the original site. Trade industries
 * link to the job seeker field page; service-only industries link to the
 * matching block on the employer services page.
 */
export async function Industries() {
  const [page, services, fields] = await Promise.all([getPageContent("home"), getServices(), getFields()]);
  const items = services.map((s) => {
    const field = s.relatedField ? fields.find((f) => f.slug === s.relatedField) : undefined;
    return {
      key: s.slug,
      title: s.title,
      text: s.summary,
      icon: s.icon,
      image: s.image,
      href: field ? `/job-seekers/fields/${field.slug}` : `/employers/services#${s.slug}`,
      linkLabel: field ? "See roles and requirements" : "See employer service",
    };
  });
  return (
    <Section tone="alt" labelledBy="industries-title">
      <Container>
        <SectionHeader
          id="industries-title"
          eyebrow={page.industries.eyebrow}
          title={page.industries.title}
          intro={page.industries.intro}
        />
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((it, i) => (
            <li key={it.key} data-reveal suppressHydrationWarning style={revealDelay(i)} className="h-full">
              <article className="group relative flex h-full flex-col overflow-hidden rounded-xl border border-border bg-surface shadow-card transition-[border-color,box-shadow] duration-200 focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-primary focus-within:outline-solid hover:border-primary/50">
                <div className="relative">
                  <ImageSlot
                    image={it.image}
                    sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
                    className="aspect-[16/10]"
                    imageClassName="transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transition-none"
                  />
                  <span className="absolute start-4 -bottom-5 rounded-xl ring-4 ring-surface">
                    <IconTile name={it.icon} />
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6 pt-8">
                  <h3 className="text-h3">
                    <Link href={it.href} className="after:absolute after:inset-0 focus-visible:outline-none">
                      {it.title}
                    </Link>
                  </h3>
                  <p className="mt-2 flex-1 text-[0.9375rem] text-muted">{it.text}</p>
                  <span
                    aria-hidden="true"
                    className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary"
                  >
                    {it.linkLabel}
                    <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5 rtl:rotate-180" />
                  </span>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
