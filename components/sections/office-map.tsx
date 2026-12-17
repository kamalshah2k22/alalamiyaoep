import { ExternalLink, MapPin } from "lucide-react";
import type { SiteData } from "@/lib/data";
import { showPlaceholderMarkers } from "@/lib/env";
import { cx } from "@/components/ui/layout";

/**
 * Office map. Until a Google Maps embed URL is supplied (site.mapEmbedUrl),
 * shows a static panel with a link that opens the address in Google Maps.
 * The embed loads lazily so it costs nothing until scrolled into view.
 */
export function OfficeMap({ site, className }: { site: SiteData; className?: string }) {
  const a = site.address;
  const query = encodeURIComponent(`${a.line2}, ${a.area}, ${a.city}, ${a.country}`);
  const mapsHref = `https://www.google.com/maps/search/?api=1&query=${query}`;
  const embed = site.mapEmbedUrl.status === "verified" && site.mapEmbedUrl.value;

  return (
    <div className={cx("overflow-hidden rounded-2xl border border-border bg-surface", className)}>
      {embed ? (
        <iframe
          src={site.mapEmbedUrl.value}
          title={`Map showing ${a.line2}, ${a.area}, ${a.city}`}
          className="aspect-[4/3] w-full border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      ) : (
        <div
          className="relative flex aspect-[4/3] items-center justify-center bg-surface-alt"
          title={showPlaceholderMarkers ? "Placeholder: map embed URL to be supplied" : undefined}
        >
          <svg
            aria-hidden="true"
            className="absolute inset-0 size-full text-border"
            preserveAspectRatio="xMidYMid slice"
            viewBox="0 0 400 300"
            fill="none"
            stroke="currentColor"
          >
            <path d="M0 90 H400 M0 210 H400 M120 0 V300 M280 0 V300" strokeWidth="14" />
            <path d="M0 150 H400 M200 0 V300" strokeWidth="6" />
          </svg>
          <span className="relative inline-flex size-14 items-center justify-center rounded-full bg-primary text-on-primary shadow-card">
            <MapPin className="size-7" aria-hidden="true" />
          </span>
          {showPlaceholderMarkers ? (
            <span className="absolute start-3 top-3 rounded-md bg-surface/90 px-2.5 py-1.5 text-xs text-muted">
              <span className="font-semibold text-accent-text">Map placeholder.</span> Embed URL to be supplied.
            </span>
          ) : null}
        </div>
      )}
      <a
        href={mapsHref}
        target="_blank"
        rel="noopener noreferrer"
        className="flex min-h-12 items-center justify-between gap-2 border-t border-border px-5 font-semibold text-primary hover:bg-surface-alt"
      >
        Open in Google Maps
        <ExternalLink className="size-4" aria-hidden="true" />
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    </div>
  );
}
