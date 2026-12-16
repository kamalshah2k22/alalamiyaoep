import { ok, ph } from "./_helpers";

/**
 * Core business details. Environment variables override some values at runtime
 * (see lib/env.ts): NEXT_PUBLIC_WHATSAPP_NUMBER, NEXT_PUBLIC_CONTACT_EMAIL.
 */
export const site = {
  name: ok("Al Alamiya Overseas Employment Promoters"),
  shortName: "Al Alamiya OEP",
  tagline: "Licensed overseas employment promoter in Islamabad",
  description:
    "Al Alamiya Overseas Employment Promoters recruits skilled workers, technicians and labour in Pakistan for employers in Saudi Arabia, the UAE, Qatar and Kuwait.",
  address: {
    line1: "Office No 18, First Floor",
    line2: "London Shopping Center",
    area: "G-9 Markaz",
    city: "Islamabad",
    region: "Islamabad Capital Territory",
    country: "Pakistan",
    countryCode: "PK",
  },
  geo: ph({ lat: 33.6863, lng: 73.0297 }, "Approximate G-9 Markaz coordinates. Confirm the exact office pin."),
  phones: [
    { display: "+92 331 8159949", tel: "+923318159949", label: "Office mobile" },
    { display: "+92 313 5420632", tel: "+923135420632", label: "Second line" },
  ],
  whatsapp: ph("923318159949", "Confirm which number is on WhatsApp. Overridden by NEXT_PUBLIC_WHATSAPP_NUMBER."),
  email: ok("shahbrothersss87@gmail.com"),
  officeHours: ph("Monday to Saturday, 10:00 to 18:00 (Pakistan time)", "Confirm real office hours."),
  contactPerson: {
    name: ok("M. Bilal Shah"),
    title: ph("Chief Executive", "Confirm the title and that they agree to be named."),
    show: true,
  },
  /** Add only real, owned profiles. Nothing renders while this list is empty. */
  social: [] as { network: string; url: string }[],
  mapEmbedUrl: ph("", "Supply a Google Maps embed URL for the office."),
  disclaimer: ph(
    "Employment is subject to employer demand, government permission and applicable laws.",
    "Owner and legal review required.",
  ),
  whatsappMessages: {
    employer: "Hello Al Alamiya, I am an employer and would like to discuss a manpower requirement.",
    jobSeeker: "Hello Al Alamiya, I am looking for work abroad and would like to know about current requirements.",
    general: "Hello Al Alamiya, I would like some information.",
  },
};
