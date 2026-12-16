import { z } from "zod";

/**
 * Contact form schemas, shared by the API route (server validation) and the
 * forms (field names and limits). Never add CNIC, passport number or file fields.
 */

const trimmed = (min: number, max: number, msg: string) =>
  z
    .string({ error: msg })
    .trim()
    .min(min, { error: msg })
    .max(max, { error: `Please keep this under ${max} characters.` });

const phone = z
  .string({ error: "Please enter a phone number." })
  .trim()
  .min(7, { error: "Please enter a phone number." })
  .max(25, { error: "Please check the phone number." })
  .regex(/^[+()\d\s-]+$/, { error: "Use digits, spaces, + or - only." });

const optionalEmail = z
  .union([z.literal(""), z.email({ error: "Please enter a valid email address." })])
  .optional()
  .transform((v) => v || undefined);

export const employerSchema = z.object({
  kind: z.literal("employer"),
  company: trimmed(2, 120, "Please enter your company name."),
  contactName: trimmed(2, 80, "Please enter your name."),
  email: z.email({ error: "Please enter a valid email address." }).max(120),
  phone: phone,
  country: trimmed(2, 60, "Please choose a country."),
  trades: trimmed(3, 600, "Please list the trades and headcount you need."),
  timeline: trimmed(2, 60, "Please choose a start timeline."),
  message: z.string().trim().max(2000, { error: "Please keep this under 2000 characters." }).optional().default(""),
});

export const jobSeekerSchema = z.object({
  kind: z.literal("job-seeker"),
  name: trimmed(2, 80, "Please enter your name."),
  phone: phone,
  email: optionalEmail,
  country: trimmed(2, 60, "Please choose a country."),
  trade: trimmed(2, 80, "Please choose or enter your trade."),
  experience: trimmed(1, 40, "Please choose your years of experience."),
  message: z.string().trim().max(1500, { error: "Please keep this under 1500 characters." }).optional().default(""),
});

export const contactSchema = z.discriminatedUnion("kind", [employerSchema, jobSeekerSchema]);
export type ContactPayload = z.infer<typeof contactSchema>;

export const HONEYPOT_FIELD = "website";

export const timelineOptions = ["Within 1 month", "1 to 3 months", "3 to 6 months", "More than 6 months", "Not sure yet"];
export const experienceOptions = ["Less than 1 year", "1 to 2 years", "3 to 5 years", "6 to 10 years", "More than 10 years"];

/** Reject anything that looks like a CNIC (13 digits) or a passport number in free text. */
export function containsIdNumber(text: string): boolean {
  return /\b\d{5}-?\d{7}-?\d\b/.test(text) || /\b[A-Z]{2}\d{7}\b/i.test(text);
}
