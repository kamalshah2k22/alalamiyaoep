/**
 * Employer-facing service areas. These match the six industry cards on the
 * original site. `relatedField` links each service to a job seeker field page.
 */
export const services = [
  {
    slug: "construction-labour",
    cta: "Request construction workers",
    title: "Construction labour and trades",
    icon: "construction",
    summary: "Skilled tradespeople and general labour for building and civil works.",
    description:
      "We recruit masons, carpenters, steel fixers, plumbers and general labour for contractors working on residential, commercial and infrastructure projects.",
    roles: [
      "Masons and block layers",
      "Carpenters and shuttering carpenters",
      "Steel fixers",
      "Plumbers",
      "Building painters",
      "General construction labour",
    ],
    support: [
      "Sourcing against your trade list and headcount",
      "Practical trade tests arranged in Pakistan",
      "Interviews in person or by video call",
      "Batch processing for larger mobilisations",
    ],
    relatedField: "construction-trades",
    image: {
      src: "/images/services/construction-labour.jpg",
      alt: "Two construction workers in hard hats and high-visibility vests cutting timber on a building site, seen from above",
      brief: "Construction site with workers in full PPE",
    },
  },
  {
    slug: "heavy-equipment-operators",
    cta: "Request operators",
    title: "Heavy equipment operators",
    icon: "truck",
    summary: "Experienced operators for earthmoving, lifting and site plant.",
    description:
      "We find operators with verifiable experience on the machines you run, from excavators and graders to mobile cranes.",
    roles: [
      "Excavator operators",
      "Bulldozer operators",
      "Grader operators",
      "Mobile crane operators",
      "Heavy-duty drivers",
    ],
    support: [
      "Screening by machine type and years of operation",
      "Practical operating tests where facilities allow",
      "Checks on licences and certificates the candidate holds",
      "Shortlists sent with a summary of each candidate",
    ],
    relatedField: "heavy-equipment",
    image: {
      src: "/images/services/heavy-equipment-operators.jpg",
      alt: "Excavator loading rock into an articulated dump truck",
      brief: "Heavy equipment in operation, operator visible in PPE",
    },
  },
  {
    slug: "technical-staff",
    cta: "Request technical staff",
    title: "Technical staff",
    icon: "zap",
    summary: "Electricians, welders, pipe fitters and maintenance technicians.",
    description:
      "For projects and facilities that need qualified hands, we recruit technicians whose experience matches the systems they will work on.",
    roles: ["Electricians", "Welders", "Pipe fitters", "Maintenance technicians", "Automotive mechanics"],
    support: [
      "Technical interviews focused on the work described in your requirement",
      "Trade tests for welding, wiring and fitting where required",
      "Review of trade certificates and work history",
      "Clear candidate summaries for your engineers",
    ],
    relatedField: "electrical-mechanical",
    image: {
      src: "/images/services/technical-staff.jpg",
      alt: "Technician in a white hard hat and blue overalls working at an electrical cabinet",
      brief: "Technician at work on electrical or mechanical equipment",
    },
  },
  {
    slug: "ac-hvac-technicians",
    cta: "Request AC technicians",
    title: "Air conditioning and HVAC",
    icon: "fan",
    summary: "AC technicians and duct fitters for installation and maintenance.",
    description:
      "Cooling is critical in the Gulf. We recruit technicians who install, service and repair air conditioning and ducting systems.",
    roles: ["AC technicians", "Duct fitters", "HVAC maintenance technicians", "AC installation helpers"],
    support: [
      "Screening on split, package and central system experience",
      "Practical tests on installation and fault finding",
      "Review of trade training and certificates",
      "Matching to installation or maintenance work",
    ],
    relatedField: "ac-hvac",
    image: {
      src: "/images/services/ac-hvac-technicians.jpg",
      alt: "Row of outdoor air conditioning units beside a brick building",
      brief: "AC or HVAC technician working on equipment",
    },
  },
  {
    slug: "labour-visa-support",
    cta: "Discuss documentation support",
    title: "Labour visa and documentation support",
    icon: "file-check",
    summary: "Coordination of permission, medicals, visas and travel from Pakistan.",
    description:
      "Once you select candidates, we coordinate the Pakistani side of the process so that each worker's file is complete and correct.",
    roles: [
      "Employment agreement registration",
      "Protector of Emigrants process",
      "Medical coordination",
      "Visa and travel arrangements",
    ],
    support: [
      "Liaison with the Protector of Emigrants for permission",
      "Collection and checking of required documents",
      "Coordination with approved medical centres",
      "Travel booking in line with your instructions",
    ],
    image: {
      src: "/images/services/labour-visa-support.jpg",
      alt: "Pen resting on a printed document on a desk",
      brief: "Office documentation work, no identifiable personal documents visible",
    },
  },
  {
    slug: "hr-consulting",
    cta: "Discuss HR support",
    title: "HR consulting and selection",
    icon: "users",
    summary: "Help defining roles, selection criteria and recruitment plans.",
    description:
      "For new projects or new markets, we help you turn a manpower plan into clear role specifications and a realistic recruitment schedule.",
    roles: [
      "Role and trade specifications",
      "Selection criteria and test design",
      "Recruitment scheduling",
      "Interview coordination",
    ],
    support: [
      "Advice on trade titles and skill levels used in Pakistan",
      "Shortlisting and interview panels arranged for your team",
      "Regular progress updates during recruitment",
      "A single point of contact throughout",
    ],
    image: {
      src: "/images/services/hr-consulting.jpg",
      alt: "Two professionals discussing a plan over a laptop at a meeting table",
      brief: "Meeting or interview setting, professional and calm",
    },
  },
] as const;
