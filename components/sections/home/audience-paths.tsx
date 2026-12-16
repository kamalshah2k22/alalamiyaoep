import { Briefcase, Check, HardHat } from "lucide-react";
import { getPageContent } from "@/lib/data";
import { ArrowLink } from "@/components/ui/button";
import { Container, Section, cx } from "@/components/ui/layout";

export async function AudiencePaths() {
  const { paths } = await getPageContent("home");
  const cols = [
    { ...paths.employer, href: "/employers", Icon: Briefcase, tone: "employer" as const },
    { ...paths.seeker, href: "/job-seekers", Icon: HardHat, tone: "seeker" as const },
  ];
  return (
    <Section labelledBy="paths-title">
      <Container>
        <h2 id="paths-title" className="sr-only">
          {paths.title}
        </h2>
        <div className="grid gap-5 md:grid-cols-2">
          {cols.map((c, i) => (
            <article
              key={c.href}
              data-reveal
              suppressHydrationWarning
              style={{ ["--reveal-delay" as string]: `${i * 90}ms` }}
              className={cx(
                "relative flex flex-col overflow-hidden rounded-3xl border p-7 md:p-10",
                c.tone === "employer" ? "border-primary/20 bg-primary-soft" : "border-border bg-surface",
              )}
            >
              <span
                className={cx(
                  "inline-flex size-12 items-center justify-center rounded-2xl",
                  c.tone === "employer" ? "bg-primary text-on-primary" : "bg-surface-alt text-primary",
                )}
              >
                <c.Icon className="size-6" aria-hidden="true" />
              </span>
              <h3 className="mt-6 text-h2">{c.title}</h3>
              <p className="mt-2 text-lead text-muted">{c.lead}</p>
              <ul className="mt-6 flex-1 space-y-3">
                {c.points.map((p) => (
                  <li key={p} className="flex gap-3">
                    <Check className="mt-1 size-5 shrink-0 text-primary" aria-hidden="true" />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
              <ArrowLink href={c.href} className="mt-6">
                {c.cta}
              </ArrowLink>
            </article>
          ))}
        </div>
      </Container>
    </Section>
  );
}
