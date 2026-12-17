import Image from "next/image";
import type { ImageSlot as ImageSlotData } from "@/content/_schema";
import { showPlaceholderMarkers } from "@/lib/env";
import { cx } from "./layout";

/**
 * Shows the supplied image, or a calm designed fallback until the owner
 * supplies one (see docs/image-plan.md). The fallback is decorative, so it is
 * hidden from assistive tech; the real image carries the alt text.
 */
export function ImageSlot({
  image,
  sizes,
  priority = false,
  className,
  variant = "lines",
  imageClassName,
}: {
  image: ImageSlotData;
  sizes: string;
  priority?: boolean;
  className?: string;
  variant?: "lines" | "grid" | "contour";
  /** Extra classes for the <img>, for example object position or hover zoom. */
  imageClassName?: string;
}) {
  if (image.src) {
    return (
      <div className={cx("relative overflow-hidden", className)}>
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes={sizes}
          // Next 16: `priority` is deprecated. Above-the-fold images load eagerly at high priority.
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : undefined}
          className={cx("object-cover", imageClassName)}
        />
      </div>
    );
  }
  return (
    <div
      className={cx(
        "relative overflow-hidden bg-gradient-to-br from-primary-soft via-surface-alt to-surface-alt",
        className,
      )}
      aria-hidden="true"
      title={showPlaceholderMarkers ? `Image placeholder: ${image.brief}` : undefined}
    >
      <Pattern variant={variant} />
      {showPlaceholderMarkers ? (
        <span className="absolute start-3 top-3 max-w-[85%] rounded-md bg-surface/90 px-2.5 py-1.5 text-xs leading-snug text-muted shadow-card">
          <span className="font-semibold text-accent-text">Image placeholder.</span> {image.brief}
        </span>
      ) : null}
    </div>
  );
}

function Pattern({ variant }: { variant: "lines" | "grid" | "contour" }) {
  if (variant === "grid") {
    return (
      <>
        <span className="pattern inset-0 pattern-grid text-primary/15" />
        <svg className="absolute inset-0 size-full" preserveAspectRatio="xMidYMid slice" viewBox="0 0 400 300">
          <path
            d="M0 230 L80 170 L140 190 L220 110 L300 140 L400 60"
            fill="none"
            stroke="var(--accent)"
            strokeOpacity=".55"
            strokeWidth="2"
          />
        </svg>
      </>
    );
  }
  return (
    <span
      className={cx(
        "pattern inset-0",
        variant === "contour" ? "pattern-contour text-primary/20" : "pattern-lines text-primary/20",
      )}
    />
  );
}
