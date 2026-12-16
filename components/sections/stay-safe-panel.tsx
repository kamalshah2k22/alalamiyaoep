import { ShieldAlert } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/layout";

/** Calm fraud-awareness panel used on the home page and job seeker pages. */
export function StaySafePanel({ title, text, cta }: { title: string; text: string; cta: string }) {
  return (
    <section aria-labelledby="stay-safe-title" className="py-10 md:py-14">
      <Container>
        <div
          className="flex flex-col gap-6 rounded-3xl border border-s-4 border-border border-s-accent bg-surface p-7 shadow-card md:flex-row md:items-center md:gap-10 md:p-10"
          data-reveal
          suppressHydrationWarning
        >
          <span className="inline-flex size-14 shrink-0 items-center justify-center rounded-2xl bg-surface-alt text-accent-text">
            <ShieldAlert className="size-7" aria-hidden="true" />
          </span>
          <div className="flex-1">
            <h2 id="stay-safe-title" className="text-h3 md:text-[1.5rem]">
              {title}
            </h2>
            <p className="mt-2 text-muted measure">{text}</p>
          </div>
          <ButtonLink href="/job-seekers/stay-safe" variant="secondary" className="shrink-0">
            {cta}
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
