import type { Testimonial } from "./_schema";

/**
 * Testimonials appear only when real, consented quotes are added here.
 * Each entry must set `consentConfirmed: true`. While the list is empty, the
 * home page shows a marked slot in development and preview, and nothing in production.
 *
 * The 5/5 review on the old site from "Muhammad Bilal Shah" shares the contact
 * person's name and must not be reused unless the owner confirms it is an
 * independent client who has given consent.
 */
export const testimonials: Testimonial[] = [];
