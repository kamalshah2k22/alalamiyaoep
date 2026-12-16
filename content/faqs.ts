import { ok, ph } from "./_helpers";

/** Frequently asked questions. Used on the home page with FAQPage schema. */
export const faqs = [
  {
    id: "licensed",
    group: "general",
    question: "Is Al Alamiya a licensed agency?",
    answer: ph(
      "Yes. Al Alamiya is a licensed overseas employment promoter based in Islamabad. Our licence number is shown in the footer of every page, and you can check it with the Bureau of Emigration & Overseas Employment.",
      "Confirm once the licence details are supplied.",
    ),
  },
  {
    id: "government",
    group: "general",
    question: "Are you a government office?",
    answer: ok(
      "No. We are a private company licensed by the government to recruit workers for employment abroad. Government offices, such as the Protector of Emigrants, grant the permission each worker needs before travel.",
    ),
  },
  {
    id: "countries",
    group: "general",
    question: "Which countries do you recruit for?",
    answer: ok(
      "We recruit for employers in the Gulf. The current list of countries is on our destinations page. We only accept requirements from employers in those countries.",
    ),
  },
  {
    id: "guarantee",
    group: "job-seekers",
    question: "Can you guarantee me a job or a visa?",
    answer: ok(
      "No one can honestly promise that. Every job depends on an employer choosing you, on government permission and on the destination country's rules. Be careful of anyone who offers a guaranteed job or visa.",
    ),
  },
  {
    id: "fees",
    group: "job-seekers",
    question: "Do I have to pay a fee?",
    answer: ph(
      "Information on fees and charges will be published here after review. Until then, please ask our office directly, and always ask for a written receipt for any payment you make.",
      "Owner to supply fee wording. Legal review required.",
    ),
  },
  {
    id: "register",
    group: "job-seekers",
    question: "How do I register my interest?",
    answer: ok(
      "Fill in the Register interest form on our contact page, call us or send a WhatsApp message. Tell us your trade, your years of experience and your preferred country. We will contact you when a suitable requirement opens.",
    ),
  },
  {
    id: "how-long",
    group: "job-seekers",
    question: "How long does the process take?",
    answer: ok(
      "It depends on the employer, the destination and government processing. We will tell you where your application stands at each step, but we do not promise fixed timelines.",
    ),
  },
  {
    id: "employer-request",
    group: "employers",
    question: "How does an employer request workers?",
    answer: ok(
      "Send us your requirement through the Request manpower form, by email or on WhatsApp. Include the trades, headcount, experience level, location and start date. We will reply to discuss the next steps.",
    ),
  },
] as const;
