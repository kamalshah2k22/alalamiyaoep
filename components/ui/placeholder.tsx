import type { ReactNode } from "react";
import type { Status, Val } from "@/content/_helpers";
import { showPlaceholderMarkers } from "@/lib/env";
import { cx } from "./layout";

/**
 * Renders a placeholder-aware value. When markers are on and the value is a
 * placeholder, it gets a dotted underline and a "Placeholder" tooltip.
 */
export function Ph({ v, children }: { v: Val<unknown>; children?: ReactNode }) {
  const content = children ?? String(v.value);
  if (!showPlaceholderMarkers || v.status !== "placeholder") return <>{content}</>;
  return (
    <span className="ph-inline" title={v.note ? `Placeholder: ${v.note}` : "Placeholder"} data-placeholder="">
      {content}
    </span>
  );
}

/** Block-level marker for whole sections that are drafts awaiting owner confirmation. */
export function PhBlock({
  status,
  note,
  children,
  className,
  label = "Placeholder",
}: {
  status: Status;
  note?: string;
  children: ReactNode;
  className?: string;
  label?: string;
}) {
  if (!showPlaceholderMarkers || status !== "placeholder") return <div className={className}>{children}</div>;
  return (
    <div className={cx("ph-block", className)} title={note ? `${label}: ${note}` : label} data-placeholder="">
      <span className="ph-tag" aria-hidden="true">
        {label}
      </span>
      {children}
    </div>
  );
}

/** Marker for text sections that need legal review. Renders nothing in production. */
export function LegalReviewTag() {
  if (!showPlaceholderMarkers) return null;
  return (
    <span className="ms-2 inline-flex translate-y-[-2px] items-center rounded bg-accent px-1.5 py-0.5 align-middle text-[0.6875rem] font-semibold tracking-wide text-[#1a1405] uppercase">
      Legal review
    </span>
  );
}
