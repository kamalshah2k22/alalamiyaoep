import { Briefcase, HardHat, MapPin } from "lucide-react";
import { getPageContent, getSite } from "@/lib/data";
import { ButtonLink } from "@/components/ui/button";
import { Container, Eyebrow } from "@/components/ui/layout";
import { ImageSlot } from "@/components/ui/image-slot";
import { LicenceBadge } from "@/components/sections/licence-block";

/**
 * Dark hero. On large screens the photograph fills the right half of the
 * viewport edge to edge and fades into the panel; on small screens it sits
 * above the text as a full-width banner.
 */
export async function HomeHero() {
  const [page, site] = await Promise.all([getPageContent("home"), getSite()]);
  const h = page.hero;
  return (
    <section className="dark ink relative overflow-hidden bg-bg text-fg" aria-labelledby="hero-title">
      <div className="relative aspect-[16/10] sm:aspect-[16/8] lg:absolute lg:inset-y-0 lg:end-0 lg:aspect-auto lg:w-1/2">
        <ImageSlot image={h.image} priority sizes="(min-width: 1024px) 50vw, 100vw" className="absolute inset-0" />
        {/* Fade the photo into the panel so the edge never looks pasted on. */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-linear-to-t from-bg via-bg/10 to-transparent lg:bg-linear-to-r lg:via-bg/20 rtl:lg:bg-linear-to-l"
        />
        <div className="absolute start-4 bottom-4 hidden items-center gap-3 rounded-lg border border-border bg-bg/85 px-4 py-3 backdrop-blur sm:start-6 sm:bottom-6 sm:flex lg:start-auto lg:end-8 lg:top-8 lg:bottom-auto">
          <MapPin className="size-5 shrink-0 text-accent" aria-hidden="true" />
          <p className="text-sm leading-snug">
            <span className="block font-semibold">Islamabad office</span>
            <span className="text-muted">
              {site.address.area}, {site.address.city}
            </span>
          </p>
        </div>
      </div>
      <Container className="relative py-12 md:py-16 lg:flex lg:min-h-[620px] lg:items-center lg:py-24">
        <div className="lg:w-1/2 lg:pe-12">
          <Eyebrow>{h.eyebrow}</Eyebrow>
          <h1 id="hero-title" className="text-display">
            {h.title}
          </h1>
          <p className="mt-6 text-lead text-muted measure">{h.lead}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/employers" size="lg">
              <Briefcase className="size-5" aria-hidden="true" />
              {h.employerCta}
            </ButtonLink>
            <ButtonLink href="/job-seekers" size="lg" variant="onBand">
              <HardHat className="size-5" aria-hidden="true" />
              {h.seekerCta}
            </ButtonLink>
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <LicenceBadge />
          </div>
        </div>
      </Container>
    </section>
  );
}
