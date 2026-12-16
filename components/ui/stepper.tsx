import type { Step } from "@/content/_schema";
import { Icon } from "./icon";
import { cx, revealDelay } from "./layout";

/**
 * Vertical stepper with a line that draws in on scroll. Used for the job seeker
 * process (detailed) and the home overview (compact).
 */
export function Stepper({
  steps,
  detailed = false,
  youDoLabel = "What you do",
}: {
  steps: readonly Step[];
  detailed?: boolean;
  youDoLabel?: string;
}) {
  return (
    <ol className="relative">
      <span
        aria-hidden="true"
        data-reveal="line"
        suppressHydrationWarning
        className="absolute start-[21px] top-3 bottom-3 w-0.5 rounded bg-gradient-to-b from-primary via-primary/60 to-accent/70"
      />
      {steps.map((step, i) => (
        <li
          key={step.id}
          className={cx("relative flex gap-5 ps-0", i < steps.length - 1 && (detailed ? "pb-10" : "pb-7"))}
          data-reveal
          suppressHydrationWarning
          style={revealDelay(i, 90)}
        >
          <span className="relative z-10 inline-flex size-11 shrink-0 items-center justify-center rounded-full border-2 border-primary bg-surface text-primary">
            <Icon name={step.icon} className="size-5" />
          </span>
          <div className="min-w-0 pt-1.5">
            <p className="text-xs font-semibold tracking-[0.08em] text-accent-text uppercase">Step {i + 1}</p>
            <h3 className="mt-0.5 text-h3">{step.title}</h3>
            <p className="mt-1.5 text-muted measure">{step.summary}</p>
            {detailed && step.detail ? <p className="mt-2 text-muted measure">{step.detail}</p> : null}
            {detailed && step.youDo ? (
              <p className="mt-3 rounded-xl border border-border bg-surface-alt px-4 py-3 text-[0.9375rem] measure">
                <span className="font-semibold text-fg">{youDoLabel}: </span>
                {step.youDo}
              </p>
            ) : null}
          </div>
        </li>
      ))}
    </ol>
  );
}

/** Horizontal timeline for wide screens, stacking on mobile. */
export function HorizontalSteps({ steps }: { steps: readonly Step[] }) {
  return (
    <ol className="grid gap-6 md:grid-cols-3 lg:grid-cols-5">
      {steps.map((step, i) => (
        <li key={step.id} className="relative" data-reveal suppressHydrationWarning style={revealDelay(i, 90)}>
          <div className="flex items-center gap-3">
            <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-primary font-display font-bold text-on-primary">
              {i + 1}
            </span>
            {i < steps.length - 1 ? (
              <span
                aria-hidden="true"
                className="hidden h-0.5 flex-1 bg-gradient-to-r from-primary/60 to-border lg:block"
              />
            ) : null}
          </div>
          <h3 className="mt-4 text-h3">{step.title}</h3>
          <p className="mt-1.5 text-[0.9375rem] text-muted">{step.summary}</p>
        </li>
      ))}
    </ol>
  );
}
