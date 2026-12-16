/**
 * Process content. All three sequences are indicative and need owner
 * confirmation, so each carries status "placeholder" until confirmed.
 */

/** Job seeker procedure, shown on /job-seekers/process. */
export const jobSeekerProcess = {
  status: "placeholder",
  note: "Owner to confirm the exact steps and wording.",
  intro:
    "This is the usual order of steps from your first contact with us to your travel date. We explain each step before it starts, so you always know what comes next.",
  caveat: "Indicative only. Actual requirements vary by employer, destination country and government permission.",
  steps: [
    {
      id: "register-interest",
      title: "Register your interest",
      icon: "user-check",
      summary: "Tell us your trade, your experience and the country you prefer.",
      detail:
        "Use the form on our contact page, call us or send a WhatsApp message. We keep your details on file and contact you when a suitable requirement opens.",
      youDo: "Share basic details only. Do not send passport or CNIC copies through the website.",
    },
    {
      id: "screening",
      title: "Screening and trade test",
      icon: "clipboard-check",
      summary: "We check your experience and arrange a test or interview for your trade.",
      detail:
        "Tests are practical where possible. They show the employer what you can do, not only what is written on paper.",
      youDo: "Bring your certificates and be ready to show your skills.",
    },
    {
      id: "selection",
      title: "Employer selection",
      icon: "handshake",
      summary: "The employer reviews candidates and decides who to hire.",
      detail:
        "Selection is always the employer's decision. If you are selected, we explain the offer and the employment agreement to you.",
      youDo: "Read the offer carefully and ask about anything you do not understand.",
    },
    {
      id: "medical",
      title: "Medical examination",
      icon: "stethoscope",
      summary: "You complete a medical check at an approved centre for the destination country.",
      detail: "The destination country sets the medical standard. We tell you which centre to visit and what to bring.",
      youDo: "Attend on the given date and keep your receipt and report.",
    },
    {
      id: "permission-visa",
      title: "Permission and visa processing",
      icon: "file-check",
      summary: "Your agreement is registered and permission is obtained through the Protector of Emigrants.",
      detail:
        "Your visa is then processed for the destination country. This step depends on government offices, so timing can vary.",
      youDo: "Respond quickly when we ask for a document or signature.",
    },
    {
      id: "briefing",
      title: "Pre-departure briefing",
      icon: "message",
      summary: "We go through your agreement, the destination's rules and who to contact abroad.",
      detail: "This is your chance to ask questions about work, accommodation and travel before you leave.",
      youDo: "Bring your questions and note down the contact details we give you.",
    },
    {
      id: "travel",
      title: "Travel",
      icon: "plane",
      summary: "Travel is arranged in line with the employer's instructions and your agreement.",
      detail: "We confirm your flight details and what will happen when you arrive.",
      youDo: "Keep copies of your agreement and all receipts with you.",
    },
  ],
} as const;

/** Employer engagement flow, shown on /employers. */
export const employerProcess = {
  status: "placeholder",
  note: "Owner to confirm the engagement flow.",
  intro: "A clear sequence keeps your requirement on schedule and gives you a decision at each stage.",
  caveat: "Timelines depend on headcount, trade, destination and government processing.",
  steps: [
    {
      id: "requirement",
      title: "Requirement",
      icon: "file-text",
      summary: "You share trades, headcount, skill level, location and target start date.",
    },
    {
      id: "sourcing",
      title: "Sourcing",
      icon: "search",
      summary: "We search our candidate pool and advertise where needed in Pakistan.",
    },
    {
      id: "trade-test-interview",
      title: "Trade test and interview",
      icon: "clipboard-check",
      summary: "Candidates are tested in their trade. You interview in person or by video.",
    },
    {
      id: "documentation",
      title: "Documentation",
      icon: "file-check",
      summary: "We coordinate agreements, medicals, Protector of Emigrants permission and visas.",
    },
    {
      id: "deployment-support",
      title: "Deployment support",
      icon: "plane",
      summary: "We arrange travel and stay in contact with you and the workers after arrival.",
    },
  ],
} as const;

/** Simplified overview shown on the home page. */
export const overviewProcess = {
  status: "placeholder",
  note: "Owner to confirm the summary steps.",
  intro: "Every placement follows the same order. The details depend on the employer and the destination country.",
  caveat: "Indicative steps. Timing and requirements vary by employer and government permission.",
  steps: [
    {
      id: "demand",
      title: "Employer demand",
      icon: "briefcase",
      summary: "An employer sends a requirement with trades and headcount.",
    },
    {
      id: "sourcing",
      title: "Sourcing",
      icon: "search",
      summary: "We find candidates who match the trade and experience asked for.",
    },
    {
      id: "testing",
      title: "Testing and interview",
      icon: "clipboard-check",
      summary: "Candidates are trade tested and interviewed by the employer.",
    },
    {
      id: "selection",
      title: "Selection and agreement",
      icon: "handshake",
      summary: "The employer selects candidates and agreements are explained.",
    },
    {
      id: "permission",
      title: "Medical, permission and visa",
      icon: "file-check",
      summary: "Medicals, Protector of Emigrants permission and visas are completed.",
    },
    {
      id: "travel",
      title: "Briefing and travel",
      icon: "plane",
      summary: "Workers are briefed before departure and travel to the employer.",
    },
  ],
} as const;
