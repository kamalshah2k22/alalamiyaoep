import type { Metadata } from "next";
import { getPageContent } from "@/lib/data";
import { pageMetadata } from "@/lib/seo";
import { HomeHero } from "@/components/sections/home/hero";
import { TrustStrip } from "@/components/sections/home/trust-strip";
import { AudiencePaths } from "@/components/sections/home/audience-paths";
import { Industries } from "@/components/sections/home/industries";
import { ProcessOverview } from "@/components/sections/home/process-overview";
import { HomeDestinations } from "@/components/sections/home/destinations";
import { HomeWhyUs } from "@/components/sections/home/why-us";
import { HomeFaq, Testimonials } from "@/components/sections/home/testimonials-faq";
import { StaySafePanel } from "@/components/sections/stay-safe-panel";
import { CtaBand } from "@/components/sections/cta-band";

export async function generateMetadata(): Promise<Metadata> {
  const { meta } = await getPageContent("home");
  return pageMetadata({
    title: `Al Alamiya OEP | ${meta.title}`,
    description: meta.description,
    path: "/",
    absoluteTitle: true,
  });
}

export default async function HomePage() {
  const page = await getPageContent("home");
  return (
    <>
      <HomeHero />
      <TrustStrip />
      <AudiencePaths />
      <Industries />
      <ProcessOverview />
      <HomeDestinations />
      <HomeWhyUs />
      <StaySafePanel title={page.staySafe.title} text={page.staySafe.text} cta={page.staySafe.cta} />
      <Testimonials />
      <HomeFaq />
      <CtaBand title={page.cta.title} text={page.cta.text} />
    </>
  );
}
