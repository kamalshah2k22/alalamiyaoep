import type { Destination } from "@/content/_schema";
import { Ph } from "@/components/ui/placeholder";
import { cx } from "@/components/ui/layout";

const ORIGIN = { x: 88, y: 22 };

/**
 * Schematic route map: Islamabad to each destination. Positions are stylised,
 * not to scale, and come from content data. The graphic is decorative; the
 * country names are real text so they stay readable and translatable.
 */
export function DestinationsMap({
  destinations,
  className,
}: {
  destinations: readonly Destination[];
  className?: string;
}) {
  return (
    <figure
      className={cx(
        "relative aspect-[16/11] w-full overflow-hidden rounded-3xl border border-border bg-surface",
        className,
      )}
    >
      <svg viewBox="0 0 100 68.75" className="absolute inset-0 size-full" aria-hidden="true" preserveAspectRatio="none">
        <defs>
          <pattern id="dest-dots" width="3" height="3" patternUnits="userSpaceOnUse">
            <circle cx="1.5" cy="1.5" r="0.28" className="fill-border" />
          </pattern>
        </defs>
        <rect width="100" height="68.75" fill="url(#dest-dots)" />
        {destinations.map((d) => {
          const y = d.map.y * 0.6875;
          const oy = ORIGIN.y * 0.6875;
          const cx2 = (ORIGIN.x + d.map.x) / 2;
          const cy2 = Math.min(oy, y) - 14;
          return (
            <path
              key={d.slug}
              d={`M${ORIGIN.x} ${oy} Q ${cx2} ${cy2} ${d.map.x} ${y}`}
              fill="none"
              className="stroke-primary"
              strokeWidth="0.45"
              strokeDasharray="1.4 1.1"
              vectorEffect="non-scaling-stroke"
              style={{ strokeWidth: 1.5 }}
            />
          );
        })}
      </svg>

      <Marker x={ORIGIN.x} y={ORIGIN.y} label="Islamabad" sub="Pakistan" origin />
      {destinations.map((d) => (
        <Marker
          key={d.slug}
          x={d.map.x}
          y={d.map.y}
          label={d.shortName}
          sub={d.cities[0]}
          placeholder={d.status === "placeholder" ? d.note : undefined}
        />
      ))}
      <figcaption className="absolute end-4 bottom-3 text-xs text-muted">Schematic, not to scale</figcaption>
    </figure>
  );
}

function Marker({
  x,
  y,
  label,
  sub,
  origin = false,
  placeholder,
}: {
  x: number;
  y: number;
  label: string;
  sub: string;
  origin?: boolean;
  placeholder?: string;
}) {
  const alignEnd = x > 70;
  return (
    <div className="absolute" style={{ left: `${x}%`, top: `${y}%` }}>
      <span
        className={cx(
          "absolute block -translate-x-1/2 -translate-y-1/2 rounded-full ring-4",
          origin ? "size-4 bg-accent ring-accent/25" : "size-3.5 bg-primary ring-primary/20",
        )}
      />
      <span
        className={cx(
          "absolute top-2.5 whitespace-nowrap",
          alignEnd ? "end-0 translate-x-3 text-end" : "start-0 -translate-x-3",
        )}
      >
        <span className="block font-display text-sm font-semibold text-fg sm:text-base">
          {placeholder ? <Ph v={{ value: label, status: "placeholder", note: placeholder }} /> : label}
        </span>
        <span className="hidden text-xs text-muted sm:block">{sub}</span>
      </span>
    </div>
  );
}
