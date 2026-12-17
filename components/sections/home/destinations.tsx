import { getDestinations, getPageContent, getStats } from "@/lib/data";
import { ArrowLink } from "@/components/ui/button";
import { Container, Section, SectionHeader, revealDelay } from "@/components/ui/layout";
import { ImageSlot } from "@/components/ui/image-slot";
import { Ph } from "@/components/ui/placeholder";

/** Photo tiles for each Gulf destination, with the cities we recruit for. */
export async function HomeDestinations() {
  const [page, destinations, stats] = await Promise.all([getPageContent("home"), getDestinations(), getStats()]);
  return (
    <Section tone="surface" labelledBy="dest-title">
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-4">
            <SectionHeader
              id="dest-title"
              eyebrow={page.destinations.eyebrow}
              title={page.destinations.title}
              intro={`We recruit for employers in ${stats.destinations} Gulf countries, all coordinated from our office in Islamabad.`}
              className="mb-6 md:mb-6"
            />
            <ArrowLink href="/employers/destinations">{page.destinations.cta}</ArrowLink>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
            {destinations.map((d, i) => (
              <li
                key={d.slug}
                data-reveal
                suppressHydrationWarning
                style={revealDelay(i)}
                className="relative overflow-hidden rounded-xl"
              >
                <ImageSlot
                  image={d.image}
                  sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
                  className="aspect-[16/10]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-linear-to-t from-black/80 via-black/25 to-transparent"
                />
                <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                  <span className="block font-display text-xl font-semibold">
                    {d.status === "placeholder" ? (
                      <Ph v={{ value: d.name, status: "placeholder", note: d.note }} />
                    ) : (
                      d.name
                    )}
                  </span>
                  <span className="text-sm text-white/85">{d.cities.join(", ")}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </Section>
  );
}
