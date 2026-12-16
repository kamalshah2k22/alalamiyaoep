import { ph } from "./_helpers";

/**
 * Legal and safety content. Everything here is a draft for owner and legal
 * review. Sections with `legalReview: true` show a review marker in preview.
 */

export const privacy = {
  title: "Privacy policy",
  description:
    "How Al Alamiya Overseas Employment Promoters collects, uses and protects the information you share through this website.",
  status: "placeholder",
  note: "Draft. Legal review required before launch.",
  updated: ph("[date of legal review]"),
  sections: [
    {
      heading: "Who we are",
      legalReview: false,
      body: [
        "This website is operated by Al Alamiya Overseas Employment Promoters, Office No 18, First Floor, London Shopping Center, G-9 Markaz, Islamabad, Pakistan.",
        "If you have a question about your information, contact us using the details on our contact page.",
      ],
    },
    {
      heading: "What we collect",
      legalReview: true,
      body: [
        "When you send a form, we collect the details you enter. For employers this is your company, name, contact details and requirement. For job seekers this is your name, phone number, trade, experience and preferred country.",
        "We do not ask for CNIC numbers, passport numbers or document uploads through this website. Please do not send them in the message box.",
        "Our hosting provider keeps standard technical logs, such as IP address and browser type, to keep the website secure.",
      ],
    },
    {
      heading: "How we use it",
      legalReview: true,
      body: [
        "We use your details to reply to you, to consider you for suitable requirements and to manage our recruitment work.",
        "We do not sell your information. We share a job seeker's details with an employer only in connection with a requirement the job seeker has agreed to be considered for.",
      ],
    },
    {
      heading: "Cookies and analytics",
      legalReview: true,
      body: [
        "This website does not use advertising or tracking cookies. Your colour theme choice is saved in your browser's local storage so the site remembers it.",
        "If we add analytics in future, we will ask for your consent first and update this policy.",
      ],
    },
    {
      heading: "How long we keep it",
      legalReview: true,
      body: [
        "We keep enquiries for as long as needed to respond and for our records, then delete them. [Retention period to be confirmed.]",
      ],
    },
    {
      heading: "Your choices",
      legalReview: true,
      body: [
        "You can ask us to see, correct or delete the information we hold about you. Contact us and we will respond within a reasonable time.",
      ],
    },
  ],
} as const;

export const terms = {
  title: "Terms of use",
  description: "The terms that apply when you use the Al Alamiya Overseas Employment Promoters website.",
  status: "placeholder",
  note: "Draft. Legal review required before launch.",
  updated: ph("[date of legal review]"),
  sections: [
    {
      heading: "About these terms",
      legalReview: true,
      body: ["By using this website you agree to these terms. If you do not agree, please do not use the website."],
    },
    {
      heading: "Information on this website",
      legalReview: true,
      body: [
        "The information on this website is general. It is not legal advice and it is not an offer of employment.",
        "Requirements for overseas employment change. We confirm the current requirements for each placement directly with the people involved.",
      ],
    },
    {
      heading: "No guarantee of employment",
      legalReview: true,
      body: [
        "Employment is subject to employer demand, government permission and applicable laws. Submitting a form does not create an agreement or guarantee a job, a visa or a travel date.",
      ],
    },
    {
      heading: "Your use of the website",
      legalReview: true,
      body: [
        "Please give accurate information when you contact us. Do not use the forms to send unlawful, misleading or abusive content.",
      ],
    },
    {
      heading: "Links to other websites",
      legalReview: true,
      body: ["We may link to official government websites. We are not responsible for the content of other websites."],
    },
    {
      heading: "Governing law",
      legalReview: true,
      body: ["These terms are governed by the laws of Pakistan. [Legal reviewer to confirm wording.]"],
    },
  ],
} as const;

/** Fee transparency block. Owner-supplied text only. Never state amounts here without legal review. */
export const fees = {
  heading: "Fees and charges",
  body: ph(
    "Information about our fees and charges will be published here after legal review. Until then, please ask our office directly. Whatever you pay, ask for a written receipt that shows our company name.",
    "Owner to supply fee and charges wording. Legal review required.",
  ),
};

/** Fraud awareness guidance. Draft for owner confirmation. */
export const fraudGuidance = {
  status: "placeholder",
  note: "Draft guidance. Owner to confirm before launch.",
  intro:
    "Recruitment fraud is common. Fake agents take money and documents, then disappear. A few simple checks protect you and your family.",
  warningSigns: [
    "Someone promises a guaranteed job or visa.",
    "You are asked to pay before you have a written offer from a named employer.",
    "A person says they work for an agency but cannot show its licence.",
    "You are asked to pay cash with no receipt, or to pay into a personal account.",
    "You are pressured to decide or pay today.",
    "Someone asks you to travel on a visit visa to look for work.",
  ],
  checks: [
    "Check the agency's licence number with the Bureau of Emigration & Overseas Employment.",
    "Visit the agency's registered office. Our office is in G-9 Markaz, Islamabad.",
    "Ask for a written offer that names the employer, the job and the country.",
    "Get a written receipt for every payment, with the agency's name on it.",
    "Keep copies of every document you sign.",
    "Confirm that your permission from the Protector of Emigrants is complete before you travel.",
  ],
  report: ph(
    "If you think you have been targeted by a fake agent, report it to the nearest Protector of Emigrants office or to the Bureau of Emigration & Overseas Employment. Keep any receipts, messages and phone numbers as evidence.",
    "Owner to confirm the correct reporting channels.",
  ),
} as const;
