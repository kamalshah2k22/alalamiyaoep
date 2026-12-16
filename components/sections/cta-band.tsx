import { MessageCircle } from "lucide-react";
import { getSite } from "@/lib/data";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/layout";
import { whatsappHref, type WhatsAppAudience } from "@/lib/whatsapp";

/**
 * Full-bleed closing call to action. `audience` decides which actions show
 * and which WhatsApp message is prefilled.
 */
export async function CtaBand({
  title,
  text,
  audience = "general",
}: {
  title: string;
  text: string;
  audience?: WhatsAppAudience;
}) {
  const site = await getSite();
  const wa = whatsappHref(site.whatsapp.value, site.whatsappMessages[audience]);
  const showEmployer = audience !== "jobSeeker";
  const showSeeker = audience !== "employer";

  return (
    <section
      className="relative overflow-hidden bg-band py-16 text-band-text md:py-24"
      aria-labelledby="cta-band-title"
    >
      <span aria-hidden="true" className="pattern inset-y-0 end-0 w-2/3 pattern-band-waves text-band-text/[0.05]" />
      <Container className="relative">
        <div className="grid items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7" data-reveal suppressHydrationWarning>
            <span aria-hidden="true" className="mb-5 block h-px w-12 bg-accent" />
            <h2 id="cta-band-title" className="text-h2">
              {title}
            </h2>
            <p className="mt-4 text-lead text-band-muted measure">{text}</p>
          </div>
          <div
            className="flex flex-col gap-3 sm:flex-row sm:flex-wrap lg:col-span-5 lg:justify-end"
            data-reveal
            suppressHydrationWarning
          >
            {showEmployer ? (
              <ButtonLink href="/contact#request-manpower" size="lg" className="bg-band-text text-band hover:bg-white">
                Request manpower
              </ButtonLink>
            ) : null}
            {showSeeker ? (
              <ButtonLink href="/contact#register-interest" size="lg" variant="onBand">
                Register interest
              </ButtonLink>
            ) : null}
            <ButtonLink href={wa} size="lg" variant="whatsapp" target="_blank" rel="noopener noreferrer">
              <MessageCircle className="size-5" aria-hidden="true" />
              WhatsApp
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
