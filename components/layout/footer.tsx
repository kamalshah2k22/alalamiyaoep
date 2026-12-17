import Link from "next/link";
import { cacheLife } from "next/cache";
import { Mail, MapPin, Phone, ShieldAlert } from "lucide-react";
import { getNavigation, getSite } from "@/lib/data";
import { Container } from "@/components/ui/layout";
import { Ph } from "@/components/ui/placeholder";
import { LicenceBlock } from "@/components/sections/licence-block";
import { Logo } from "./logo";

async function getYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

export async function Footer() {
  const [nav, site, year] = await Promise.all([getNavigation(), getSite(), getYear()]);
  const a = site.address;

  return (
    <footer
      className="border-t border-band-text/10 bg-band pb-28 text-band-text md:pb-0"
      aria-labelledby="footer-heading"
    >
      <h2 id="footer-heading" className="sr-only">
        Site information
      </h2>
      <Container className="pt-16 pb-10 md:pt-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4 xl:col-span-3">
            <Logo onBand />
            <p className="mt-5 max-w-sm text-[0.9375rem] text-band-muted">{site.description}</p>
            <LicenceBlock variant="band" className="mt-6 max-w-sm" />
          </div>

          <nav aria-label="Footer" className="grid gap-8 sm:grid-cols-3 lg:col-span-5 xl:col-span-6">
            {nav.footer.map((group) => (
              <div key={group.heading}>
                <h3 className="font-display text-sm font-semibold tracking-[0.06em] text-band-text uppercase">
                  {group.heading}
                </h3>
                <ul className="mt-4 space-y-1">
                  {group.links.map((l) => (
                    <li key={l.href}>
                      <Link
                        href={l.href}
                        className="inline-flex min-h-10 items-center text-[0.9375rem] text-band-muted hover:text-band-text hover:underline"
                      >
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>

          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-semibold tracking-[0.06em] uppercase">Contact</h3>
            <address className="mt-4 space-y-3 text-[0.9375rem] text-band-muted not-italic">
              <p className="flex gap-2.5">
                <MapPin className="mt-1 size-4 shrink-0 text-accent" aria-hidden="true" />
                <span>
                  {a.line1}, {a.line2}, {a.area}, {a.city}
                </span>
              </p>
              {site.phones.map((p) => (
                <p key={p.tel}>
                  <a href={`tel:${p.tel}`} className="inline-flex min-h-10 items-center gap-2.5 hover:text-band-text">
                    <Phone className="size-4 text-accent" aria-hidden="true" />
                    {p.display}
                  </a>
                </p>
              ))}
              <p>
                <a
                  href={`mailto:${site.email.value}`}
                  className="inline-flex min-h-10 items-center gap-2.5 break-all hover:text-band-text"
                >
                  <Mail className="size-4 shrink-0 text-accent" aria-hidden="true" />
                  {site.email.value}
                </a>
              </p>
            </address>
            <Link
              href="/job-seekers/stay-safe"
              className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-xl border border-band-text/20 px-4 text-sm font-semibold hover:border-band-text/50"
            >
              <ShieldAlert className="size-4 text-accent" aria-hidden="true" />
              Protect yourself from recruitment fraud
            </Link>
            {site.social.length > 0 ? (
              <ul className="mt-5 flex gap-3">
                {site.social.map((s) => (
                  <li key={s.url}>
                    <a
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-band-muted underline hover:text-band-text"
                    >
                      {s.network}
                    </a>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        </div>

        <div className="mt-12 border-t border-band-text/15 pt-6 text-sm text-band-muted">
          <p className="measure">
            <Ph v={site.disclaimer} />
          </p>
          <p className="mt-3">
            &copy; {year} {site.name.value}. A licensed private overseas employment promoter, not a government body.
          </p>
        </div>
      </Container>
    </footer>
  );
}
