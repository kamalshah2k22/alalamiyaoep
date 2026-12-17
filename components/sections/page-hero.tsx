import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { ReactNode } from "react";
import type { ImageSlot as ImageSlotData } from "@/content/_schema";
import { Container, Eyebrow, cx } from "@/components/ui/layout";
import { ImageSlot } from "@/components/ui/image-slot";
import { JsonLd, breadcrumbJsonLd } from "@/lib/seo";

export type Crumb = { name: string; path: string };

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <>
      <nav aria-label="Breadcrumb" className="mb-6">
        <ol className="flex flex-wrap items-center gap-1 text-sm text-muted">
          {items.map((c, i) => {
            const last = i === items.length - 1;
            return (
              <li key={c.path} className="inline-flex items-center gap-1">
                {last ? (
                  <span aria-current="page" className="font-medium text-fg">
                    {c.name}
                  </span>
                ) : (
                  <>
                    <Link href={c.path} className="inline-flex min-h-8 items-center hover:text-primary hover:underline">
                      {c.name}
                    </Link>
                    <ChevronRight className="size-3.5 rtl:rotate-180" aria-hidden="true" />
                  </>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
      <JsonLd data={breadcrumbJsonLd(items)} />
    </>
  );
}

/**
 * Inner page header. Three layouts keep pages from feeling templated:
 * - "plain": text only, on a light panel, for utility pages
 * - "split": dark panel with the photograph filling the right half of the
 *   viewport on large screens (a banner above the text on small screens)
 * - "band": dark full-bleed band with a line pattern
 */
export function PageHero({
  eyebrow,
  title,
  lead,
  crumbs,
  image,
  variant = "plain",
  children,
}: {
  eyebrow?: string;
  title: string;
  lead?: ReactNode;
  crumbs: Crumb[];
  image?: ImageSlotData;
  variant?: "plain" | "split" | "band";
  children?: ReactNode;
}) {
  if (variant === "split" && image) {
    return (
      <div className="dark ink relative overflow-hidden bg-bg text-fg">
        <div className="relative aspect-[16/9] sm:aspect-[16/7] lg:absolute lg:inset-y-0 lg:end-0 lg:aspect-auto lg:w-[46%]">
          <ImageSlot image={image} priority sizes="(min-width: 1024px) 46vw, 100vw" className="absolute inset-0" />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-linear-to-t from-bg via-bg/10 to-transparent lg:bg-linear-to-r lg:via-bg/25 rtl:lg:bg-linear-to-l"
          />
        </div>
        <Container className="relative py-10 md:py-14 lg:flex lg:min-h-[480px] lg:items-center lg:py-20">
          <div className="lg:w-[54%] lg:pe-12">
            <Breadcrumbs items={crumbs} />
            {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
            <h1 className="text-h1">{title}</h1>
            {lead ? <div className="mt-5 text-lead text-muted measure">{lead}</div> : null}
            {children ? <div className="mt-8">{children}</div> : null}
          </div>
        </Container>
      </div>
    );
  }

  const onBand = variant === "band";
  return (
    <div
      className={cx(
        "relative overflow-hidden",
        // The band uses the dark-section palette, so anything passed as children adapts.
        onBand ? "dark ink bg-bg text-fg" : "border-b border-border bg-surface-alt/60",
      )}
    >
      {onBand ? <BandPattern /> : null}
      <Container className="relative py-12 md:py-20">
        <Breadcrumbs items={crumbs} />
        <div className="max-w-[760px]">
          {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
          <h1 className="text-h1">{title}</h1>
          {lead ? <div className="mt-5 text-lead text-muted measure">{lead}</div> : null}
          {children ? <div className="mt-8">{children}</div> : null}
        </div>
      </Container>
    </div>
  );
}

function BandPattern() {
  return <span aria-hidden="true" className="pattern inset-0 pattern-rings text-fg/[0.06]" />;
}
