import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";
import { cx } from "./layout";

export type ButtonVariant = "primary" | "secondary" | "ghost" | "whatsapp" | "onBand";

const base =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-[0.9375rem] font-semibold leading-tight transition-[background-color,border-color,color,transform] duration-150 active:translate-y-px disabled:cursor-not-allowed disabled:opacity-60";

const variants: Record<ButtonVariant, string> = {
  primary: "bg-primary text-on-primary hover:bg-primary-hover",
  secondary: "border border-border-strong/60 bg-surface text-fg hover:border-primary hover:text-primary",
  ghost: "text-primary hover:bg-primary-soft",
  // WhatsApp green tuned for AA contrast with white text (#0E6B4D on white text is 6.5:1).
  whatsapp: "bg-[#0e6b4d] text-white hover:bg-[#0a5a40] dark:bg-[#25d366] dark:text-[#06261a] dark:hover:bg-[#4ade80]",
  onBand: "border border-band-text/30 text-band-text hover:border-band-text hover:bg-band-text/10",
};

type Common = { children: ReactNode; variant?: ButtonVariant; className?: string; size?: "md" | "lg" };

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className,
  size = "md",
  external = false,
  ...rest
}: Common & { href: string; external?: boolean } & Omit<
    React.AnchorHTMLAttributes<HTMLAnchorElement>,
    "href" | "className"
  >) {
  const cls = cx(base, variants[variant], size === "lg" && "min-h-12 px-6 text-base", className);
  const isRaw = external || /^(https?:|tel:|mailto:)/.test(href);
  if (isRaw) {
    return (
      <a href={href} className={cls} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls} {...rest}>
      {children}
    </Link>
  );
}

export function Button({
  children,
  variant = "primary",
  className,
  size = "md",
  ...rest
}: Common & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "className">) {
  return (
    <button className={cx(base, variants[variant], size === "lg" && "min-h-12 px-6 text-base", className)} {...rest}>
      {children}
    </button>
  );
}

/** Text link with an arrow, used for "read more" style links. */
export function ArrowLink({ href, children, className }: { href: string; children: ReactNode; className?: string }) {
  return (
    <Link
      href={href}
      className={cx(
        "group inline-flex min-h-11 items-center gap-1.5 font-semibold text-primary underline-offset-4 hover:underline",
        className,
      )}
    >
      {children}
      <ArrowRight
        aria-hidden="true"
        className="size-4 transition-transform duration-150 group-hover:translate-x-0.5 rtl:rotate-180"
        strokeWidth={2}
      />
    </Link>
  );
}
