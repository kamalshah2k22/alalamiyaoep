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
}: {
  image: ImageSlotData;
  sizes: string;
  priority?: boolean;
  className?: string;
  variant?: "lines" | "grid" | "contour";
}) {
  if (image.src) {
    return (
      <div className={cx("relative overflow-hidden", className)}>
        <Image src={image.src} alt={image.alt} fill sizes={sizes} priority={priority} className="object-cover" />
      </div>
    );
  }
  return (
    <div
      className={cx("relative overflow-hidden bg-gradient-to-br from-primary-soft via-surface-alt to-surface-alt", className)}
      aria-hidden="true"
      title={showPlaceholderMarkers ? `Image placeholder: ${image.brief}` : undefined}
    >
      <Pattern variant={variant} />
      {showPlaceholderMarkers ? (
        <span className="absolute start-3 bottom-3 max-w-[85%] rounded-md bg-surface/90 px-2.5 py-1.5 text-xs leading-snug text-muted shadow-card">
          <span className="font-semibold text-accent-text">Image placeholder.</span> {image.brief}
        </span>
      ) : null}
    </div>
  );
}

function Pattern({ variant }: { variant: "lines" | "grid" | "contour" }) {
  if (variant === "grid") {
    return (
      <svg className="absolute inset-0 size-full text-primary/15" preserveAspectRatio="xMidYMid slice" viewBox="0 0 400 300">
        <defs>
          <pattern id="g" width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M24 0H0V24" fill="none" stroke="currentColor" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="400" height="300" fill="url(#g)" />
        <path d="M0 230 L80 170 L140 190 L220 110 L300 140 L400 60" fill="none" stroke="var(--accent)" strokeOpacity=".55" strokeWidth="2" />
      </svg>
    );
  }
  if (variant === "contour") {
    return (
      <svg className="absolute inset-0 size-full text-primary/20" preserveAspectRatio="xMidYMid slice" viewBox="0 0 400 300" fill="none" stroke="currentColor">
        {Array.from({ length: 9 }).map((_, i) => (
          <ellipse key={i} cx="290" cy="210" rx={30 + i * 32} ry={18 + i * 22} strokeWidth="1" />
        ))}
      </svg>
    );
  }
  return (
    <svg className="absolute inset-0 size-full text-primary/20" preserveAspectRatio="xMidYMid slice" viewBox="0 0 400 300" fill="none" stroke="currentColor">
      {Array.from({ length: 14 }).map((_, i) => (
        <path key={i} d={`M-20 ${40 + i * 22} C 120 ${10 + i * 22}, 260 ${90 + i * 18}, 420 ${30 + i * 20}`} strokeWidth="1" />
      ))}
    </svg>
  );
}
