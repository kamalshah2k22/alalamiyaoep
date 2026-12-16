import Link from "next/link";

/** Interim text logo. Replace the mark with the owner's vector logo when supplied. */
export function LogoMark({ className = "size-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true" focusable="false">
      <rect width="40" height="40" rx="10" className="fill-primary" />
      <path
        d="M11 29 L20 10 L29 29"
        fill="none"
        className="stroke-on-primary"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M14.5 23 H25.5" className="stroke-accent" strokeWidth="2.6" strokeLinecap="round" />
    </svg>
  );
}

export function Logo({ onBand = false }: { onBand?: boolean }) {
  return (
    <Link href="/" className="inline-flex min-h-11 items-center gap-3 rounded-lg">
      <LogoMark />
      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-[1.0625rem] font-bold tracking-tight ${onBand ? "text-band-text" : "text-fg"}`}
        >
          Al Alamiya
        </span>{" "}
        <span
          className={`mt-1 text-[0.6875rem] font-medium tracking-[0.06em] uppercase ${onBand ? "text-band-muted" : "text-muted"}`}
        >
          Overseas Employment Promoters
        </span>
        <span className="sr-only">, home page</span>
      </span>
    </Link>
  );
}
