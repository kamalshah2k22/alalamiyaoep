import type { Metadata } from "next";
import type { SiteData } from "@/lib/data";
import type { Faq, Licence } from "@/content/_schema";
import { siteUrl } from "@/lib/env";

/** Build page metadata with a canonical URL from NEXT_PUBLIC_SITE_URL. */
export function pageMetadata({
  title,
  description,
  path,
  absoluteTitle = false,
}: {
  title: string;
  description: string;
  path: string;
  absoluteTitle?: boolean;
}): Metadata {
  const url = `${siteUrl}${path === "/" ? "" : path}`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: url || siteUrl },
    openGraph: { title, description, url: url || siteUrl },
    twitter: { title, description },
  };
}

export function JsonLd({ data }: { data: Record<string, unknown> | Record<string, unknown>[] }) {
  return (
    <script
      type="application/ld+json"
      // Escape "<" to prevent breaking out of the script tag.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

/**
 * EmploymentAgency is a schema.org subtype of LocalBusiness, so one node
 * covers both Organization and LocalBusiness with the office address.
 */
export function organizationJsonLd(site: SiteData, licence: Licence) {
  const a = site.address;
  const node: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "EmploymentAgency",
    "@id": `${siteUrl}/#organization`,
    name: site.name.value,
    alternateName: site.shortName,
    description: site.description,
    url: siteUrl,
    logo: `${siteUrl}/icon.svg`,
    image: `${siteUrl}/opengraph-image`,
    telephone: site.phones[0].tel,
    email: site.email.value,
    address: {
      "@type": "PostalAddress",
      streetAddress: `${a.line1}, ${a.line2}, ${a.area}`,
      addressLocality: a.city,
      addressRegion: a.region,
      addressCountry: a.countryCode,
    },
    areaServed: ["Saudi Arabia", "United Arab Emirates", "Qatar", "Kuwait", "Pakistan"],
    contactPoint: site.phones.map((p) => ({
      "@type": "ContactPoint",
      telephone: p.tel,
      contactType: "customer service",
      areaServed: "PK",
    })),
  };
  // Only publish verified facts in structured data.
  if (site.geo.status === "verified") {
    node.geo = { "@type": "GeoCoordinates", latitude: site.geo.value.lat, longitude: site.geo.value.lng };
  }
  if (licence.number.status === "verified") {
    node.hasCredential = {
      "@type": "EducationalOccupationalCredential",
      credentialCategory: "Overseas Employment Promoter licence",
      identifier: licence.number.value,
      recognizedBy: { "@type": "GovernmentOrganization", name: licence.authority.value },
    };
  }
  if (site.social.length) node.sameAs = site.social.map((s) => s.url);
  return node;
}

export function faqJsonLd(faqs: readonly Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer.value },
    })),
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: `${siteUrl}${it.path === "/" ? "" : it.path}`,
    })),
  };
}
