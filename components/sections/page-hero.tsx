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
 * - "plain": text only, for utility pages
 * - "split": text beside an image
 * - "band": dark full-bleed band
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
  const onBand = variant === "band";
  return (
    <div className={cx("relative overflow-hidden", onBand ? "bg-band text-band-text" : "border-b border-border bg-surface-alt/60")}>
      {onBand ? <BandPattern /> : null}
      <Container className={cx("relative", variant === "split" ? "py-12 md:py-16" : "py-12 md:py-20")}>
        <div className={onBand ? "[&_a]:text-band-muted [&_nav_span]:text-band-text [&_ol]:text-band-muted" : undefined}>
          <Breadcrumbs items={crumbs} />
        </div>
        <div className={cx(variant === "split" && image ? "grid items-center gap-10 lg:grid-cols-12" : "")}>
          <div className={cx(variant === "split" && image ? "lg:col-span-6" : "max-w-[760px]")}>
            {eyebrow ? <Eyebrow onBand={onBand}>{eyebrow}</Eyebrow> : null}
            <h1 className="text-h1">{title}</h1>
            {lead ? <div className={cx("text-lead measure mt-5", onBand ? "text-band-muted" : "text-muted")}>{lead}</div> : null}
            {children ? <div className="mt-8">{children}</div> : null}
          </div>
          {variant === "split" && image ? (
            <div className="lg:col-span-6">
              <ImageSlot image={image} priority sizes="(min-width: 1024px) 560px, 100vw" className="aspect-[4/3] rounded-3xl" variant="contour" />
            </div>
          ) : null}
        </div>
      </Container>
    </div>
  );
}

function BandPattern() {
  return (
    <svg aria-hidden="true" className="absolute inset-0 size-full text-band-text/[0.06]" preserveAspectRatio="xMidYMid slice" viewBox="0 0 800 400" fill="none" stroke="currentColor">
      {Array.from({ length: 12 }).map((_, i) => (
        <circle key={i} cx="760" cy="40" r={60 + i * 48} strokeWidth="1" />
      ))}
    </svg>
  );
}
