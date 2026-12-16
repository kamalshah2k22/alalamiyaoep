import { getDestinations, getPageContent, getStats } from "@/lib/data";
import { ArrowLink } from "@/components/ui/button";
import { Container, Section, SectionHeader, revealDelay } from "@/components/ui/layout";
import { Ph } from "@/components/ui/placeholder";
import { DestinationsMap } from "@/components/sections/destinations-map";

export async function HomeDestinations() {
  const [page, destinations, stats] = await Promise.all([getPageContent("home"), getDestinations(), getStats()]);
  return (
    <Section tone="surface" labelledBy="dest-title">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <SectionHeader
              id="dest-title"
              eyebrow={page.destinations.eyebrow}
              title={page.destinations.title}
              intro={`We recruit for employers in ${stats.destinations} Gulf countries, all coordinated from our office in Islamabad.`}
              className="mb-8 md:mb-8"
            />
            <ul className="grid grid-cols-2 gap-3">
              {destinations.map((d, i) => (
                <li
                  key={d.slug}
                  data-reveal
                  suppressHydrationWarning
                  style={revealDelay(i)}
                  className="rounded-xl border border-border bg-bg px-4 py-3"
                >
                  <span className="block font-display font-semibold">
                    {d.status === "placeholder" ? (
                      <Ph v={{ value: d.name, status: "placeholder", note: d.note }} />
                    ) : (
                      d.name
                    )}
                  </span>
                  <span className="text-sm text-muted">{d.cities.join(", ")}</span>
                </li>
              ))}
            </ul>
            <ArrowLink href="/employers/destinations" className="mt-6">
              {page.destinations.cta}
            </ArrowLink>
          </div>
          <div className="lg:col-span-7" data-reveal suppressHydrationWarning>
            <DestinationsMap destinations={destinations} />
          </div>
        </div>
      </Container>
    </Section>
  );
}
