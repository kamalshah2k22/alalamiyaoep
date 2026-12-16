import { Briefcase, HardHat, MapPin } from "lucide-react";
import { getPageContent, getSite } from "@/lib/data";
import { ButtonLink } from "@/components/ui/button";
import { Container, Eyebrow } from "@/components/ui/layout";
import { ImageSlot } from "@/components/ui/image-slot";
import { LicenceBadge } from "@/components/sections/licence-block";

export async function HomeHero() {
  const [page, site] = await Promise.all([getPageContent("home"), getSite()]);
  const h = page.hero;
  return (
    <section className="relative overflow-hidden border-b border-border" aria-labelledby="hero-title">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,var(--primary-soft),transparent_60%)]"
      />
      <Container className="relative grid items-center gap-10 py-12 md:py-16 lg:grid-cols-12 lg:gap-12 lg:py-24">
        <div className="lg:col-span-6">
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
            <ButtonLink href="/job-seekers" size="lg" variant="secondary">
              <HardHat className="size-5" aria-hidden="true" />
              {h.seekerCta}
            </ButtonLink>
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <LicenceBadge />
          </div>
        </div>
        <div className="relative lg:col-span-6">
          <ImageSlot
            image={h.image}
            priority
            sizes="(min-width: 1024px) 580px, 100vw"
            className="aspect-[5/4] rounded-3xl sm:aspect-[16/11]"
            variant="lines"
          />
          <div className="absolute start-4 bottom-4 flex max-w-[calc(100%-2rem)] items-center gap-3 rounded-2xl border border-border bg-surface/95 px-4 py-3 shadow-card backdrop-blur sm:start-6 sm:bottom-6">
            <MapPin className="size-5 shrink-0 text-primary" aria-hidden="true" />
            <p className="text-sm leading-snug">
              <span className="block font-semibold">Islamabad office</span>
              <span className="text-muted">
                {site.address.area}, {site.address.city}
              </span>
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
