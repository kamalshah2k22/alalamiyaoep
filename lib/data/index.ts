/**
 * Data-access layer. Pages and components call these async functions and never
 * import from /content directly. Today the source is static TypeScript content,
 * validated with zod when this module loads. A CMS or database (for example
 * Supabase) can replace the source later without changing page code.
 */
import { z } from "zod";
import * as schema from "@/content/_schema";
import { site as siteContent } from "@/content/site";
import { licence as licenceContent } from "@/content/licence";
import { mainNav, headerCta, footerNav } from "@/content/navigation";
import { services as servicesContent } from "@/content/services";
import { fields as fieldsContent } from "@/content/fields";
import { destinations as destinationsContent } from "@/content/destinations";
import { jobSeekerProcess, employerProcess, overviewProcess } from "@/content/process";
import { faqs as faqsContent } from "@/content/faqs";
import { testimonials as testimonialsContent } from "@/content/testimonials";
import { privacy, terms, fees, fraudGuidance } from "@/content/legal";
import { whyUs, whyUsDetail, about, jobSeekerCommitments } from "@/content/company";
import { pages } from "@/content/pages";
import { ok } from "@/content/_helpers";
import { publicEmailOverride, publicWhatsAppOverride } from "@/lib/env";

function parse<T extends z.ZodType>(name: string, s: T, data: unknown): z.infer<T> {
  const result = s.safeParse(data);
  if (!result.success) {
    throw new Error(`Content validation failed for "${name}":\n${z.prettifyError(result.error)}`);
  }
  return result.data;
}

// Validate once, at module load (build time for static pages).
const SITE = parse("site", schema.siteSchema, siteContent);
const LICENCE = parse("licence", schema.licenceSchema, licenceContent);
const SERVICES = parse("services", z.array(schema.serviceSchema), servicesContent);
const FIELDS = parse("fields", z.array(schema.fieldSchema), fieldsContent);
const DESTINATIONS = parse("destinations", z.array(schema.destinationSchema), destinationsContent);
const PROCESSES = {
  jobSeeker: parse("process.jobSeeker", schema.processSchema, jobSeekerProcess),
  employer: parse("process.employer", schema.processSchema, employerProcess),
  overview: parse("process.overview", schema.processSchema, overviewProcess),
};
const FAQS = parse("faqs", z.array(schema.faqSchema), faqsContent);
const TESTIMONIALS = parse("testimonials", z.array(schema.testimonialSchema), testimonialsContent);
const LEGAL = {
  privacy: parse("privacy", schema.legalDocSchema, privacy),
  terms: parse("terms", schema.legalDocSchema, terms),
};

// Cross-reference checks keep links between entities valid.
for (const f of FIELDS) {
  if (!SERVICES.some((s) => s.slug === f.relatedService)) {
    throw new Error(`Field "${f.slug}" references unknown service "${f.relatedService}"`);
  }
}
for (const s of SERVICES) {
  if (s.relatedField && !FIELDS.some((f) => f.slug === s.relatedField)) {
    throw new Error(`Service "${s.slug}" references unknown field "${s.relatedField}"`);
  }
}

export type ProcessKey = keyof typeof PROCESSES;

export async function getSite() {
  return {
    ...SITE,
    whatsapp: publicWhatsAppOverride ? ok(publicWhatsAppOverride) : SITE.whatsapp,
    email: publicEmailOverride ? ok(publicEmailOverride) : SITE.email,
  };
}
export type SiteData = Awaited<ReturnType<typeof getSite>>;

export async function getLicence() {
  return LICENCE;
}

export async function getNavigation() {
  return { main: mainNav, cta: headerCta, footer: footerNav };
}

export async function getServices() {
  return SERVICES;
}
export async function getServiceBySlug(slug: string) {
  return SERVICES.find((s) => s.slug === slug) ?? null;
}

export async function getFields() {
  return FIELDS;
}
export async function getFieldBySlug(slug: string) {
  return FIELDS.find((f) => f.slug === slug) ?? null;
}

export async function getDestinations() {
  return DESTINATIONS;
}

export async function getProcess(key: ProcessKey) {
  return PROCESSES[key];
}

export async function getFaqs(group?: schema.Faq["group"]) {
  return group ? FAQS.filter((f) => f.group === group) : FAQS;
}

export async function getTestimonials() {
  return TESTIMONIALS;
}

export async function getLegalDoc(key: keyof typeof LEGAL) {
  return LEGAL[key];
}
export async function getFees() {
  return fees;
}
export async function getFraudGuidance() {
  return fraudGuidance;
}

export async function getWhyUs() {
  return whyUs;
}
export async function getWhyUsDetail() {
  return whyUsDetail;
}
export async function getAbout() {
  return about;
}
export async function getJobSeekerCommitments() {
  return jobSeekerCommitments;
}

export async function getPageContent<K extends keyof typeof pages>(key: K) {
  return pages[key];
}

/** Derived statistics. Counts are computed from content so they never contradict each other. */
export async function getStats() {
  return {
    destinations: DESTINATIONS.length,
    fields: FIELDS.length,
    services: SERVICES.length,
    jobSeekerSteps: PROCESSES.jobSeeker.steps.length,
    employerSteps: PROCESSES.employer.steps.length,
  };
}
