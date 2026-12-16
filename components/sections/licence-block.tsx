import { BadgeCheck, ExternalLink } from "lucide-react";
import { getLicence } from "@/lib/data";
import { Ph } from "@/components/ui/placeholder";
import { cx } from "@/components/ui/layout";

/**
 * The licence block. Shown in the footer, on About, Contact and Stay safe.
 * Every value stays marked as a placeholder until the owner verifies it.
 */
export async function LicenceBlock({
  variant = "card",
  className,
}: {
  variant?: "card" | "band" | "compact";
  className?: string;
}) {
  const lic = await getLicence();
  const onBand = variant === "band";

  return (
    <div
      className={cx(
        "rounded-2xl border",
        onBand ? "border-band-text/15 bg-band-text/[0.04] p-5" : "border-accent/50 bg-surface p-6 shadow-card",
        variant === "compact" && "p-5",
        className,
      )}
    >
      <div className="flex items-start gap-3">
        <BadgeCheck
          className={cx("mt-0.5 size-6 shrink-0", onBand ? "text-accent" : "text-accent-text")}
          aria-hidden="true"
        />
        <div className="min-w-0">
          <p className={cx("font-display font-semibold", onBand ? "text-band-text" : "text-fg")}>
            OEP Licence No. <Ph v={lic.number} />
          </p>
          <dl className={cx("mt-2 grid gap-1 text-sm", onBand ? "text-band-muted" : "text-muted")}>
            <div>
              <dt className="inline">Issued by: </dt>
              <dd className="inline">
                <Ph v={lic.authority} />
              </dd>
            </div>
            <div>
              <dt className="inline">Status: </dt>
              <dd className="inline">
                <Ph v={lic.status} />
              </dd>
            </div>
            {variant !== "compact" ? (
              <div>
                <dt className="inline">Valid until: </dt>
                <dd className="inline">
                  <Ph v={lic.validUntil} />
                </dd>
              </div>
            ) : null}
          </dl>
          <a
            href={lic.verifyUrl.value}
            target="_blank"
            rel="noopener noreferrer"
            className={cx(
              "mt-3 inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold underline underline-offset-4",
              onBand ? "text-band-text" : "text-primary",
            )}
          >
            <Ph v={lic.verifyUrl}>Verify on the official BE&amp;OE portal</Ph>
            <ExternalLink className="size-3.5" aria-hidden="true" />
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
          {variant === "card" ? <p className="mt-3 text-sm text-muted">{lic.statement}</p> : null}
        </div>
      </div>
    </div>
  );
}

/** Small badge used near the hero. */
export async function LicenceBadge() {
  const lic = await getLicence();
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-accent/60 bg-surface/80 px-3.5 py-1.5 text-sm font-medium text-fg backdrop-blur">
      <BadgeCheck className="size-4 text-accent-text" aria-hidden="true" />
      <span>
        OEP Licence No. <Ph v={lic.number} />
      </span>
    </span>
  );
}
