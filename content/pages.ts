/**
 * Page-level copy and SEO text. Entity data (services, fields, destinations,
 * steps) lives in its own module and is referenced, never repeated here.
 */

export const pages = {
  home: {
    meta: {
      title: "Overseas recruitment from Pakistan to the Gulf",
      description:
        "Licensed overseas employment promoter in Islamabad. We recruit trade-tested Pakistani workers for employers in Saudi Arabia, the UAE, Qatar and Kuwait.",
    },
    hero: {
      eyebrow: "Overseas employment promoter, Islamabad",
      title: "Skilled Pakistani workers for employers across the Gulf",
      lead: "We recruit and trade test workers in Pakistan for Gulf employers. We also guide each worker through permission, documents and travel.",
      employerCta: "I am an employer",
      seekerCta: "I am looking for work",
      image: {
        src: "/images/home-hero.jpg",
        alt: "Construction workers in hard hats pouring concrete on a high-rise site beneath tower cranes",
        brief: "Wide, calm site scene: workers in PPE, structure or cranes, soft light",
      },
    },
    paths: {
      title: "Two audiences, one careful process",
      employer: {
        title: "For employers",
        lead: "Manpower for projects and operations in the Gulf.",
        points: [
          "Workers sourced for the trades and headcount you specify",
          "Trade tests and interviews before you select anyone",
          "Permission, documents and travel coordinated in Pakistan",
        ],
        cta: "Employer services",
      },
      seeker: {
        title: "For job seekers",
        lead: "A safe, legal route to work abroad.",
        points: [
          "Each step explained before it starts",
          "Plain guidance on medicals, permission and travel",
          "Help to spot and avoid recruitment fraud",
        ],
        cta: "Job seeker guide",
      },
    },
    industries: {
      eyebrow: "Industries",
      title: "The work we recruit for",
      intro: "Six areas where skills can be tested and checked before anyone travels.",
    },
    process: { eyebrow: "Process", title: "How recruitment works", cta: "See the full job seeker process" },
    destinations: {
      eyebrow: "Destinations",
      title: "Where our workers go",
      cta: "Destination details for employers",
    },
    why: { eyebrow: "Why Al Alamiya", title: "A partner you can check", cta: "More about how we work" },
    staySafe: {
      title: "Protect yourself from recruitment fraud",
      text: "Before you pay anyone or hand over documents, check the agency's licence and deal with its office directly.",
      cta: "Read our safety guide",
    },
    testimonials: { eyebrow: "Client feedback", title: "What employers and workers say" },
    faq: { eyebrow: "Questions", title: "Frequently asked questions" },
    cta: {
      title: "Tell us what you need",
      text: "Employers can send a manpower requirement. Job seekers can register their interest. We reply by phone, WhatsApp or email.",
    },
  },

  employers: {
    meta: {
      title: "For employers",
      description:
        "Recruit skilled Pakistani workers for projects in Saudi Arabia, the UAE, Qatar and Kuwait. Trade-tested candidates, documentation and deployment support.",
    },
    hero: {
      eyebrow: "For employers",
      title: "Manpower for Gulf employers, recruited in Pakistan",
      lead: "Send us your trades and headcount. We source and test candidates, arrange your interviews and take care of the Pakistani side of the paperwork.",
      image: {
        src: "/images/employers-hero.jpg",
        alt: "Orange tower crane against a clear blue sky",
        brief: "Supervisor or engineer on a site, professional and calm",
      },
    },
    benefits: {
      title: "What you get",
      items: [
        {
          icon: "headset",
          title: "One point of contact",
          text: "A named person handles your requirement from start to finish.",
        },
        {
          icon: "user-check",
          title: "Matched candidates",
          text: "Shortlists built against your trade, experience and skill level.",
        },
        {
          icon: "clipboard-check",
          title: "Tested skills",
          text: "Practical trade tests and interviews before you select.",
        },
        {
          icon: "file-check",
          title: "Paperwork handled",
          text: "Agreements, medicals, permission and travel coordinated in Pakistan.",
        },
      ],
    },
    flow: { eyebrow: "Engagement", title: "How we work with you" },
    explore: { title: "Explore employer services" },
    cards: [
      {
        href: "/employers/services",
        title: "Services",
        text: "The six service areas and the roles in each.",
        icon: "briefcase",
      },
      {
        href: "/employers/destinations",
        title: "Destinations",
        text: "The Gulf countries we recruit for.",
        icon: "compass",
      },
      {
        href: "/employers/why-us",
        title: "Why Al Alamiya",
        text: "How we handle compliance, screening and contact.",
        icon: "shield-check",
      },
    ],
    cta: {
      title: "Have a requirement ready?",
      text: "Send trades, headcount and start date. We will reply to discuss sourcing and timelines.",
    },
  },

  services: {
    meta: {
      title: "Services for employers",
      description:
        "Construction trades, heavy equipment operators, technicians, AC and HVAC staff, visa documentation support and HR consulting for Gulf employers.",
    },
    hero: {
      eyebrow: "Services",
      title: "Recruitment services for Gulf employers",
      lead: "Six service areas, each built around trades that can be tested and checked in Pakistan before deployment.",
    },
    rolesLabel: "Typical roles",
    supportLabel: "How we support it",
    cta: {
      title: "Need a mix of trades?",
      text: "Most requirements cover several trades. Send the full list and we will plan sourcing for all of them.",
    },
  },

  destinations: {
    meta: {
      title: "Destinations",
      description:
        "We recruit Pakistani workers for employers in Saudi Arabia, the UAE, Qatar and Kuwait. General information on each market for employers.",
    },
    hero: {
      eyebrow: "Destinations",
      title: "Gulf countries we recruit for",
      lead: "We recruit for employers in a small number of Gulf countries, so we know each one's process well.",
    },
    editorialNote:
      "Sector notes are general information about each market. They do not describe our clients. Rules change, so we confirm the current requirements for every placement.",
    sectorsLabel: "Sectors that commonly employ overseas workers",
    citiesLabel: "Main cities",
    goodToKnowLabel: "Good to know",
    clientsNote: "Client names and logos will be shown here only with each client's written permission.",
    cta: {
      title: "Recruiting for one of these countries?",
      text: "Tell us where the work is and we will explain the process for that country.",
    },
  },

  whyUs: {
    meta: {
      title: "Why Al Alamiya",
      description:
        "How Al Alamiya handles compliance, communication, candidate screening and after-deployment contact for Gulf employers.",
    },
    hero: {
      eyebrow: "Why Al Alamiya",
      title: "Careful recruitment, checked at every step",
      lead: "We do not publish numbers we cannot prove. Instead, here is how we work, so you can judge for yourself.",
    },
    cta: { title: "Talk to us about your requirement", text: "Ask us anything about our process before you commit." },
  },

  jobSeekers: {
    meta: {
      title: "For job seekers",
      description:
        "Want to work in Saudi Arabia, the UAE, Qatar or Kuwait? Learn how overseas recruitment works, which trades are needed and how to stay safe.",
    },
    hero: {
      eyebrow: "For job seekers",
      title: "Working abroad, one clear step at a time",
      lead: "Going abroad for work is a big decision. We explain how it works, what employers look for and how to protect yourself.",
      image: {
        src: "/images/job-seekers-hero.jpg",
        alt: "Construction worker in a blue hard hat and high-visibility vest working on a rooftop",
        brief: "Dignified portrait of a worker in PPE on site, not identifiable as a real placed candidate",
      },
    },
    start: { title: "Where to start" },
    cards: [
      {
        href: "/job-seekers/process",
        title: "Recruitment process",
        text: "Each step from registering your interest to travel.",
        icon: "compass",
      },
      {
        href: "/job-seekers/fields",
        title: "Recruitment fields",
        text: "The trades employers ask us for, and how to prepare.",
        icon: "hard-hat",
      },
      {
        href: "/job-seekers/stay-safe",
        title: "Stay safe",
        text: "Warning signs of fraud and how to check our licence.",
        icon: "shield",
      },
    ],
    commitments: { title: "Our commitments to you" },
    register: {
      title: "Register your interest",
      text: "Tell us your trade, experience and preferred country. We will contact you when a suitable requirement opens. Registering does not commit you to anything.",
      cta: "Register your interest",
    },
  },

  process: {
    meta: {
      title: "Recruitment process for job seekers",
      description:
        "The steps to work abroad with Al Alamiya: registration, trade test, employer selection, medical, Protector of Emigrants permission, visa, briefing and travel.",
    },
    hero: {
      eyebrow: "Recruitment process",
      title: "From your first call to your travel date",
    },
    youDoLabel: "What you do",
    cta: { title: "Ready for step one?", text: "Registering your interest takes a few minutes." },
  },

  fieldsIndex: {
    meta: {
      title: "Recruitment fields",
      description:
        "Overseas jobs for Pakistani workers in construction, heavy equipment, electrical and mechanical trades, AC and HVAC, driving and general labour.",
    },
    hero: {
      eyebrow: "Recruitment fields",
      title: "Trades employers ask us for",
      lead: "Choose your field to see typical roles, what employers look for and what to prepare.",
    },
  },

  field: {
    rolesLabel: "Typical roles",
    requirementsLabel: "Common requirements",
    requirementsNote: "Requirements vary by employer. We confirm them for each requirement.",
    prepareLabel: "What to prepare",
    payNote:
      "Pay, hours and benefits are set by each employer and written in your employment agreement. We explain them before you sign.",
    otherFields: "Other fields",
  },

  staySafe: {
    meta: {
      title: "Stay safe from recruitment fraud",
      description:
        "How to recognise fake recruitment agents, check an overseas employment promoter's licence, understand fees and report fraud in Pakistan.",
    },
    hero: {
      eyebrow: "Stay safe",
      title: "Protect yourself from recruitment fraud",
    },
    warningTitle: "Warning signs",
    checksTitle: "Simple checks before you pay or sign",
    licenceTitle: "Verify our licence",
    licenceText:
      "Compare the licence number below with the official record before you deal with us. A genuine agency will always show its licence.",
    reportTitle: "How to report fraud",
  },

  about: {
    meta: {
      title: "About us",
      description:
        "Al Alamiya Overseas Employment Promoters is a licensed recruitment agency in G-9 Markaz, Islamabad, recruiting Pakistani workers for Gulf employers.",
    },
    hero: {
      eyebrow: "About us",
      title: "A recruitment agency built on careful work",
      image: {
        src: "/images/about-hero.jpg",
        alt: "Faisal Mosque in Islamabad at sunset, with the Margalla Hills behind",
        brief: "Islamabad city view, daylight, no people",
      },
    },
    storyTitle: "Our story",
    storyHeading: "Recruitment that respects both sides",
    missionTitle: "Our mission",
    valuesTitle: "What we stand for",
    peopleTitle: "Who you will speak to",
    officeTitle: "Visit our office",
    complianceTitle: "Compliance statement",
  },

  contact: {
    meta: {
      title: "Contact us",
      description:
        "Contact Al Alamiya Overseas Employment Promoters in G-9 Markaz, Islamabad. Request manpower or register your interest in overseas work.",
    },
    hero: {
      eyebrow: "Contact",
      title: "Talk to our Islamabad office",
      lead: "Employers, send your requirement. Job seekers, register your interest. Or call or WhatsApp us directly.",
    },
    tabs: { employer: "Request manpower", seeker: "Register interest" },
    privacyNote:
      "Please do not include CNIC or passport numbers. We will ask for documents in person if they are needed.",
  },
} as const;
