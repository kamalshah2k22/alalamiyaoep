import { BadgeCheck, Building2 } from "lucide-react";
import { getLicence, getSite, getStats } from "@/lib/data";
import { Container } from "@/components/ui/layout";
import { Ph } from "@/components/ui/placeholder";
import { StatBlock } from "@/components/ui/stat-block";

/** Facts only. Counts are derived from content data. */
export async function TrustStrip() {
  const [lic, site, stats] = await Promise.all([getLicence(), getSite(), getStats()]);
  return (
    <section aria-label="Key facts" className="border-b border-border bg-surface">
      <Container>
        <dl className="grid grid-cols-2 divide-border py-8 max-lg:gap-y-8 lg:grid-cols-4 lg:divide-x lg:py-10 rtl:divide-x-reverse">
          <div className="pe-4 lg:pe-8">
            <dt className="flex items-center gap-2 text-sm font-semibold text-fg">
              <BadgeCheck className="size-5 text-accent-text" aria-hidden="true" />
              OEP licence
            </dt>
            <dd className="mt-2 text-[0.9375rem] text-muted">
              <Ph v={lic.status} />
            </dd>
          </div>
          <div className="pe-4 lg:px-8">
            <dt className="flex items-center gap-2 text-sm font-semibold text-fg">
              <Building2 className="size-5 text-primary" aria-hidden="true" />
              Office
            </dt>
            <dd className="mt-2 text-[0.9375rem] text-muted">
              {site.address.area}, {site.address.city}
            </dd>
          </div>
          <div className="pe-4 lg:px-8">
            <dt className="sr-only">Destination countries</dt>
            <dd>
              <StatBlock value={stats.destinations} label="Gulf countries served" />
            </dd>
          </div>
          <div className="lg:ps-8">
            <dt className="sr-only">Recruitment fields</dt>
            <dd>
              <StatBlock value={stats.fields} label="Recruitment fields" accent />
            </dd>
          </div>
        </dl>
      </Container>
    </section>
  );
}
