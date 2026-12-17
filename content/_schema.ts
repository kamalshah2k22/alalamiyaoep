import { z } from "zod";

/** Zod schemas for the content layer. Content is parsed once when lib/data loads,
 * so an invalid edit fails the build with a readable error. */

export const statusSchema = z.enum(["placeholder", "verified"]);

export const val = <T extends z.ZodType>(inner: T) =>
  z.object({ value: inner, status: statusSchema, note: z.string().optional() });

export const strVal = val(z.string());

export const slugSchema = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Use lower-case words separated by hyphens");

/** Lucide icon keys allowed in content. See components/ui/icon.tsx. */
export const iconKeySchema = z.enum([
  "hard-hat",
  "construction",
  "truck",
  "wrench",
  "zap",
  "fan",
  "file-check",
  "users",
  "shield",
  "shield-check",
  "badge-check",
  "clipboard-check",
  "stethoscope",
  "plane",
  "message",
  "phone",
  "map-pin",
  "search",
  "handshake",
  "user-check",
  "file-text",
  "landmark",
  "scale",
  "heart",
  "target",
  "compass",
  "receipt",
  "alert",
  "eye",
  "flag",
  "briefcase",
  "graduation",
  "building",
  "headset",
]);
export type IconKey = z.infer<typeof iconKeySchema>;

export const imageSlotSchema = z.object({
  /** Path under /public or a remote URL allowed in next.config. Empty means "not supplied yet". */
  src: z.string(),
  alt: z.string().min(1),
  /** Short description used by docs/image-plan.md and the on-page placeholder. */
  brief: z.string(),
});
export type ImageSlot = z.infer<typeof imageSlotSchema>;

export const linkSchema = z.object({ label: z.string(), href: z.string().startsWith("/") });

export const serviceSchema = z.object({
  slug: slugSchema,
  title: z.string(),
  icon: iconKeySchema,
  summary: z.string(),
  description: z.string(),
  cta: z.string(),
  roles: z.array(z.string()).min(1),
  support: z.array(z.string()).min(1),
  relatedField: slugSchema.optional(),
  image: imageSlotSchema,
});
export type Service = z.infer<typeof serviceSchema>;

export const fieldSchema = z.object({
  slug: slugSchema,
  title: z.string(),
  shortTitle: z.string(),
  icon: iconKeySchema,
  summary: z.string(),
  intro: z.string(),
  roles: z.array(z.object({ name: z.string(), detail: z.string() })).min(1),
  requirements: val(z.array(z.string()).min(1)),
  prepare: z.array(z.string()).min(1),
  relatedService: slugSchema,
  metaDescription: z.string().max(170),
  image: imageSlotSchema,
});
export type Field = z.infer<typeof fieldSchema>;

export const destinationSchema = z.object({
  slug: slugSchema,
  name: z.string(),
  shortName: z.string(),
  status: statusSchema,
  note: z.string().optional(),
  cities: z.array(z.string()).min(1),
  /** Approximate position on the schematic map, in percent of the map box. */
  map: z.object({ x: z.number().min(0).max(100), y: z.number().min(0).max(100) }),
  overview: z.string(),
  sectors: z.array(z.string()).min(1),
  goodToKnow: z.array(z.string()).min(1),
  image: imageSlotSchema,
});
export type Destination = z.infer<typeof destinationSchema>;

export const stepSchema = z.object({
  id: slugSchema,
  title: z.string(),
  icon: iconKeySchema,
  summary: z.string(),
  detail: z.string().optional(),
  youDo: z.string().optional(),
});
export type Step = z.infer<typeof stepSchema>;

export const processSchema = z.object({
  status: statusSchema,
  note: z.string().optional(),
  intro: z.string(),
  caveat: z.string(),
  steps: z.array(stepSchema).min(3),
});
export type Process = z.infer<typeof processSchema>;

export const faqSchema = z.object({
  id: slugSchema,
  question: z.string(),
  answer: strVal,
  group: z.enum(["general", "employers", "job-seekers"]),
});
export type Faq = z.infer<typeof faqSchema>;

export const testimonialSchema = z.object({
  quote: z.string(),
  name: z.string(),
  role: z.string(),
  consentConfirmed: z.literal(true),
});
export type Testimonial = z.infer<typeof testimonialSchema>;

export const licenceSchema = z.object({
  number: strVal,
  authority: strVal,
  status: strVal,
  validUntil: strVal,
  verifyUrl: strVal,
  statement: z.string(),
});
export type Licence = z.infer<typeof licenceSchema>;

export const phoneSchema = z.object({ display: z.string(), tel: z.string().startsWith("+"), label: z.string() });

export const siteSchema = z.object({
  name: strVal,
  shortName: z.string(),
  tagline: z.string(),
  description: z.string(),
  address: z.object({
    line1: z.string(),
    line2: z.string(),
    area: z.string(),
    city: z.string(),
    region: z.string(),
    country: z.string(),
    countryCode: z.string().length(2),
  }),
  geo: val(z.object({ lat: z.number(), lng: z.number() })),
  phones: z.array(phoneSchema).min(1),
  whatsapp: strVal,
  email: strVal,
  officeHours: strVal,
  contactPerson: z.object({ name: strVal, title: strVal, show: z.boolean() }),
  social: z.array(z.object({ network: z.string(), url: z.url() })),
  mapEmbedUrl: strVal,
  disclaimer: strVal,
  whatsappMessages: z.object({ employer: z.string(), jobSeeker: z.string(), general: z.string() }),
});
export type Site = z.infer<typeof siteSchema>;

export const legalSectionSchema = z.object({
  heading: z.string(),
  body: z.array(z.string()).min(1),
  legalReview: z.boolean(),
});
export const legalDocSchema = z.object({
  title: z.string(),
  description: z.string(),
  status: statusSchema,
  note: z.string().optional(),
  updated: strVal,
  sections: z.array(legalSectionSchema).min(1),
});
export type LegalDoc = z.infer<typeof legalDocSchema>;
