import { ph } from "./_helpers";

/** About-page and "why us" content. Reasons and values need owner confirmation. */

export const whyUs = {
  status: "placeholder",
  note: "Owner to confirm each reason.",
  reasons: [
    {
      id: "compliance",
      title: "Compliance first",
      icon: "shield-check",
      summary:
        "We work within Pakistan's overseas employment rules. Every worker travels with permission from the Protector of Emigrants.",
    },
    {
      id: "documentation",
      title: "Documentation support",
      icon: "file-check",
      summary:
        "We help prepare and check agreements, medical reports and visa papers, so files are complete before they are submitted.",
    },
    {
      id: "screening",
      title: "Trade-tested screening",
      icon: "clipboard-check",
      summary: "Candidates are interviewed and tested in their trade before an employer is asked to select them.",
    },
    {
      id: "communication",
      title: "Responsive communication",
      icon: "headset",
      summary: "Employers and workers reach a named contact in our Islamabad office by phone, WhatsApp or email.",
    },
  ],
} as const;

/** Longer "why us" sections for /employers/why-us. */
export const whyUsDetail = {
  status: "placeholder",
  note: "Owner to confirm each commitment before launch.",
  sections: [
    {
      id: "compliance",
      title: "Compliance and process",
      icon: "scale",
      lead: "A placement that cuts corners puts the worker and the employer at risk. We follow the full legal route.",
      points: [
        "Recruitment carried out under our OEP licence",
        "Employment agreements registered before departure",
        "Protector of Emigrants permission obtained for every worker",
        "Medical examinations at approved centres only",
      ],
    },
    {
      id: "communication",
      title: "Communication",
      icon: "message",
      lead: "You should never have to chase us for an update.",
      points: [
        "One named contact for each requirement",
        "Progress updates at each stage of the process",
        "Phone, WhatsApp and email, in English and Urdu",
        "Prompt notice of any delay and its cause",
      ],
    },
    {
      id: "screening",
      title: "Screening",
      icon: "user-check",
      lead: "We put forward candidates who match what you asked for, not simply whoever is available.",
      points: [
        "Experience checked against your specification",
        "Practical trade tests where the trade allows",
        "Interviews arranged in person or by video",
        "Short candidate summaries to speed up your decision",
      ],
    },
    {
      id: "after-deployment",
      title: "After-deployment contact",
      icon: "handshake",
      lead: "Our work does not stop at the airport.",
      points: [
        "Contact with workers after arrival",
        "A route for employers to raise concerns early",
        "Support with replacement requests, subject to the agreement",
      ],
    },
  ],
} as const;

export const about = {
  story: ph(
    [
      "Al Alamiya Overseas Employment Promoters is a recruitment agency based in G-9 Markaz, Islamabad. We recruit Pakistani workers for employers in the Gulf.",
      "Our work sits between two groups of people. Employers need reliable workers who can do the job from the first day. Workers need honest information and a safe, legal route to work abroad. We try to serve both with the same care.",
      "We focus on construction, heavy equipment, technical trades and air conditioning, where skills can be tested and checked before anyone travels.",
    ],
    "Owner to supply or approve the company story, including the founding year if it is to be shown.",
  ),
  mission: ph(
    "To connect Gulf employers with capable Pakistani workers through a recruitment process that is legal, transparent and respectful to everyone involved.",
    "Owner to approve the mission statement.",
  ),
  values: {
    status: "placeholder",
    note: "Owner to approve values.",
    items: [
      {
        id: "honesty",
        title: "Honesty",
        icon: "eye",
        text: "We explain what we can and cannot do, and we put it in writing.",
      },
      {
        id: "compliance",
        title: "Compliance",
        icon: "scale",
        text: "We follow the rules for overseas employment, every time.",
      },
      {
        id: "respect",
        title: "Respect",
        icon: "heart",
        text: "Every worker is treated with dignity, whatever the role.",
      },
      {
        id: "reliability",
        title: "Reliability",
        icon: "target",
        text: "We do what we say, and we tell you early if something changes.",
      },
    ],
  } as const,
  compliance:
    "We recruit under our OEP licence and follow the procedures of the Bureau of Emigration & Overseas Employment. We do not issue visas or permissions ourselves. Those are granted by the relevant government authorities.",
};

/** Commitments to job seekers, shown on /job-seekers. */
export const jobSeekerCommitments = {
  status: "placeholder",
  note: "Owner to confirm these commitments before launch.",
  items: [
    "We will never promise you a guaranteed job or visa.",
    "We will explain your employment agreement before you sign it.",
    "We will give you a written receipt for every payment.",
    "We will not ask you to travel on a visit visa to look for work.",
  ],
} as const;
