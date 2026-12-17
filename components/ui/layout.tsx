import type { ReactNode } from "react";

import { cx } from "@/lib/cx";
export { cx };

export function Container({
  children,
  className,
  narrow = false,
}: {
  children: ReactNode;
  className?: string;
  narrow?: boolean;
}) {
  return (
    <div className={cx("mx-auto w-full px-5 sm:px-6 lg:px-8", narrow ? "max-w-[880px]" : "max-w-[1200px]", className)}>
      {children}
    </div>
  );
}

type Tone = "default" | "alt" | "surface" | "band" | "ink";

const toneClass: Record<Tone, string> = {
  default: "",
  alt: "bg-surface-alt",
  surface: "bg-surface",
  band: "bg-band text-band-text",
  // Dark section: swaps in the ink palette, so cards and text inside adapt.
  ink: "dark ink bg-bg text-fg",
};

export function Section({
  children,
  tone = "default",
  className,
  id,
  labelledBy,
  size = "default",
}: {
  children: ReactNode;
  tone?: Tone;
  className?: string;
  id?: string;
  labelledBy?: string;
  size?: "default" | "compact";
}) {
  const pad = size === "compact" ? "py-12 md:py-16" : "py-14 md:py-20 lg:py-28";
  return (
    <section id={id} aria-labelledby={labelledBy} className={cx(pad, toneClass[tone], className)}>
      {children}
    </section>
  );
}

export function Eyebrow({ children, onBand = false }: { children: ReactNode; onBand?: boolean }) {
  return (
    <p
      className={cx(
        "mb-3 inline-flex items-center gap-2 text-[0.8125rem] font-semibold tracking-[0.08em] uppercase",
        onBand ? "text-band-muted" : "text-accent-text",
      )}
    >
      <span aria-hidden="true" className="h-px w-6 bg-accent" />
      {children}
    </p>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  intro,
  id,
  align = "start",
  onBand = false,
  as: Tag = "h2",
  className,
}: {
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  id?: string;
  align?: "start" | "center";
  onBand?: boolean;
  as?: "h1" | "h2";
  className?: string;
}) {
  return (
    <div
      className={cx("mb-10 md:mb-14", align === "center" && "mx-auto text-center", "max-w-[720px]", className)}
      data-reveal
      suppressHydrationWarning
    >
      {eyebrow ? <Eyebrow onBand={onBand}>{eyebrow}</Eyebrow> : null}
      <Tag id={id} className={Tag === "h1" ? "text-h1" : "text-h2"}>
        {title}
      </Tag>
      {intro ? <div className={cx("mt-4 text-lead", onBand ? "text-band-muted" : "text-muted")}>{intro}</div> : null}
    </div>
  );
}

export function Card({
  children,
  className,
  interactive = false,
  as: Tag = "div",
}: {
  children: ReactNode;
  className?: string;
  interactive?: boolean;
  as?: "div" | "article" | "li";
}) {
  return (
    <Tag
      className={cx(
        "relative rounded-2xl border border-border bg-surface p-6 shadow-card md:p-7",
        interactive &&
          "transition-[border-color,transform,box-shadow] duration-200 focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-primary focus-within:outline-solid hover:-translate-y-0.5 hover:border-primary/50",
        className,
      )}
    >
      {children}
    </Tag>
  );
}

export function Badge({
  children,
  tone = "neutral",
  className,
}: {
  children: ReactNode;
  tone?: "neutral" | "primary" | "gold" | "danger";
  className?: string;
}) {
  const tones = {
    neutral: "border-border bg-surface text-muted",
    primary: "border-primary/25 bg-primary-soft text-primary",
    gold: "border-accent/60 bg-surface text-accent-text",
    danger: "border-danger/30 bg-danger-soft text-danger",
  } as const;
  return (
    <span
      className={cx(
        "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[0.8125rem] font-medium",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}

/** Adds a staggered reveal delay for items in a group. */
export function revealDelay(index: number, step = 70): React.CSSProperties {
  return { ["--reveal-delay" as string]: `${Math.min(index, 8) * step}ms` };
}
