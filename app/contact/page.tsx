import type { Metadata } from "next";
import { Clock, Mail, MapPin, MessageCircle, Phone, TriangleAlert } from "lucide-react";
import { getDestinations, getFields, getPageContent, getSite } from "@/lib/data";
import { deployEnv } from "@/lib/env";
import { pageMetadata } from "@/lib/seo";
import { experienceOptions, timelineOptions } from "@/lib/contact-constants";
import { deliveryMode } from "@/lib/mail";
import { whatsappHref } from "@/lib/whatsapp";
import { Container, Section } from "@/components/ui/layout";
import { Ph } from "@/components/ui/placeholder";
import { ButtonLink } from "@/components/ui/button";
import { PageHero } from "@/components/sections/page-hero";
import { LicenceBlock } from "@/components/sections/licence-block";
import { OfficeMap } from "@/components/sections/office-map";
import { ContactForms } from "@/components/sections/contact/contact-forms";

export async function generateMetadata(): Promise<Metadata> {
  const { meta } = await getPageContent("contact");
  return pageMetadata({ ...meta, path: "/contact" });
}

export default async function ContactPage() {
  const [page, site, destinations, fields] = await Promise.all([
    getPageContent("contact"),
    getSite(),
    getDestinations(),
    getFields(),
  ]);
  const a = site.address;
  const options = {
    countries: [...destinations.map((d) => d.name), "Other Gulf country"],
    trades: [...fields.flatMap((f) => f.roles.map((r) => r.name)), "Other trade"],
    timelines: timelineOptions,
    experience: experienceOptions,
    privacyNote: page.privacyNote,
  };
  const showDeliveryBanner = deliveryMode() === "log" && deployEnv !== "production";

  return (
    <>
      <PageHero
        eyebrow={page.hero.eyebrow}
        title={page.hero.title}
        lead={page.hero.lead}
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ]}
      />

      <Section size="compact">
        <Container>
          {showDeliveryBanner ? (
            <p role="status" className="mb-8 flex gap-3 rounded-xl border border-accent/60 bg-surface p-4 text-sm">
              <TriangleAlert className="mt-0.5 size-5 shrink-0 text-accent-text" aria-hidden="true" />
              <span>
                <strong>Preview notice:</strong> email delivery is not configured (EMAIL_PROVIDER is empty). Form
                submissions are validated and logged on the server, but no email is sent.
              </span>
            </p>
          ) : null}

          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-7">
              <ContactForms labels={page.tabs} options={options} />
            </div>

            <aside className="space-y-6 lg:col-span-5" aria-label="Contact details">
              <div className="rounded-3xl border border-border bg-surface p-6 md:p-7">
                <h2 className="text-h3">Call or message us</h2>
                <ul className="mt-4 space-y-1">
                  {site.phones.map((p) => (
                    <li key={p.tel}>
                      <a
                        href={`tel:${p.tel}`}
                        className="flex min-h-12 items-center gap-3 rounded-xl px-2 font-semibold hover:bg-surface-alt"
                      >
                        <Phone className="size-5 text-primary" aria-hidden="true" />
                        {p.display}
                      </a>
                    </li>
                  ))}
                  <li>
                    <a
                      href={`mailto:${site.email.value}`}
                      className="flex min-h-12 items-center gap-3 rounded-xl px-2 font-semibold break-all hover:bg-surface-alt"
                    >
                      <Mail className="size-5 shrink-0 text-primary" aria-hidden="true" />
                      {site.email.value}
                    </a>
                  </li>
                </ul>
                <ButtonLink
                  href={whatsappHref(site.whatsapp.value, site.whatsappMessages.general)}
                  variant="whatsapp"
                  className="mt-4 w-full"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle className="size-5" aria-hidden="true" />
                  Message us on WhatsApp
                </ButtonLink>
                <ul className="mt-6 space-y-3 border-t border-border pt-5 text-[0.9375rem] text-muted">
                  <li className="flex gap-3">
                    <MapPin className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
                    <address className="not-italic">
                      {a.line1}, {a.line2}
                      <br />
                      {a.area}, {a.city}, {a.country}
                    </address>
                  </li>
                  <li className="flex gap-3">
                    <Clock className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
                    <Ph v={site.officeHours} />
                  </li>
                </ul>
              </div>
              <OfficeMap site={site} />
              <LicenceBlock variant="compact" />
            </aside>
          </div>
        </Container>
      </Section>
    </>
  );
}
