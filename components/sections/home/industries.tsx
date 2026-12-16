import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getFields, getPageContent, getServices } from "@/lib/data";
import { Container, Section, SectionHeader, cx, revealDelay } from "@/components/ui/layout";
import { IconTile } from "@/components/ui/icon";
import { ImageSlot } from "@/components/ui/image-slot";

/**
 * Bento grid of the six industries from the original site. Trade industries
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
  // 4-column bento: [A A B C] / [D E F F]
  const spans = ["lg:col-span-2 lg:row-span-1", "", "", "", "", "lg:col-span-2"];

  return (
    <Section tone="alt" labelledBy="industries-title">
      <Container>
        <SectionHeader
          id="industries-title"
          eyebrow={page.industries.eyebrow}
          title={page.industries.title}
          intro={page.industries.intro}
        />
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((it, i) => {
            const wide = i === 0 || i === 5;
            return (
              <li
                key={it.key}
                data-reveal
                suppressHydrationWarning
                style={revealDelay(i)}
                className={cx("h-full", spans[i])}
              >
                <article
                  className={cx(
                    "group relative flex h-full overflow-hidden rounded-2xl border border-border bg-surface shadow-card transition-[border-color,transform] duration-200 hover:-translate-y-0.5 hover:border-primary/50",
                    "focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-primary focus-within:outline-solid",
                    wide ? "flex-col sm:flex-row" : "flex-col",
                  )}
                >
                  {wide ? (
                    <ImageSlot
                      image={it.image}
                      sizes="(min-width: 1024px) 280px, (min-width: 640px) 45vw, 100vw"
                      className="aspect-[16/9] sm:aspect-auto sm:w-[44%] sm:shrink-0"
                      variant={i === 0 ? "contour" : "grid"}
                    />
                  ) : null}
                  <div className="flex flex-1 flex-col p-6">
                    <IconTile name={it.icon} />
                    <h3 className="mt-4 text-h3">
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
            );
          })}
        </ul>
      </Container>
    </Section>
  );
}
