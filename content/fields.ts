import { ph } from "./_helpers";

/**
 * Recruitment fields for job seekers. Each has its own page at
 * /job-seekers/fields/[slug]. Wording stays neutral on pay and benefits.
 * Requirements are placeholders until the owner confirms them.
 */
const REQUIREMENTS_NOTE = "Owner to confirm typical requirements for this field.";

export const fields = [
  {
    slug: "construction-trades",
    title: "Construction trades",
    shortTitle: "Construction",
    icon: "construction",
    summary: "Masons, carpenters, steel fixers, plumbers, painters and site labour.",
    intro:
      "Construction is the largest area of overseas work for Pakistani tradespeople. Employers look for people who can show steady, practical experience on real sites.",
    roles: [
      { name: "Mason", detail: "Block and brick work, plastering and finishing." },
      { name: "Carpenter", detail: "Formwork, doors, frames and site joinery." },
      { name: "Shuttering carpenter", detail: "Building and striking formwork for concrete." },
      { name: "Steel fixer", detail: "Cutting, bending and fixing reinforcement bars." },
      { name: "Plumber", detail: "Water supply and drainage installation." },
      { name: "Building painter", detail: "Surface preparation and painting." },
    ],
    requirements: ph(
      [
        "Practical experience in the trade, usually shown through previous work",
        "Ability to pass a trade test for the role",
        "A valid passport, or one that can be issued in time",
        "Fitness to pass the medical examination for the destination country",
      ],
      REQUIREMENTS_NOTE,
    ),
    prepare: [
      "A short CV that lists each job, the project type and how long you worked there",
      "Copies of any trade certificates or training records",
      "Photos of your own work, if you have them",
      "Names and phone numbers of previous supervisors, if possible",
    ],
    relatedService: "construction-labour",
    metaDescription:
      "Overseas construction jobs for masons, carpenters, steel fixers, plumbers and painters from Pakistan. What employers look for and how to prepare.",
    image: {
      src: "/images/fields/construction-trades.jpg",
      alt: "Tradesperson with a hammer and tools on a work belt beside a timber wall",
      brief: "Tradesperson at work on a construction site, full PPE",
    },
  },
  {
    slug: "heavy-equipment",
    title: "Heavy equipment operators",
    shortTitle: "Heavy equipment",
    icon: "truck",
    summary: "Excavator, bulldozer, grader and crane operators.",
    intro:
      "Operators are in demand on roads, earthworks and large building projects. Employers want to know exactly which machines you have run and for how long.",
    roles: [
      { name: "Excavator operator", detail: "Digging, trenching and loading on tracked or wheeled excavators." },
      { name: "Bulldozer operator", detail: "Pushing, levelling and site clearance." },
      { name: "Grader operator", detail: "Fine grading for roads and platforms." },
      { name: "Mobile crane operator", detail: "Lifting operations under a lift plan." },
    ],
    requirements: ph(
      [
        "Documented experience on the specific machine",
        "A practical operating test where facilities allow",
        "A valid passport, or one that can be issued in time",
        "Fitness to pass the medical examination for the destination country",
      ],
      REQUIREMENTS_NOTE,
    ),
    prepare: [
      "A list of the machines you have operated, with makes and models if you know them",
      "Copies of any operator licences or training certificates",
      "Details of the projects you worked on and for how long",
      "Names and phone numbers of previous supervisors, if possible",
    ],
    relatedService: "heavy-equipment-operators",
    metaDescription:
      "Overseas jobs for excavator, bulldozer, grader and crane operators from Pakistan. What employers check and how to prepare your details.",
    image: {
      src: "/images/fields/heavy-equipment.jpg",
      alt: "Tracked excavators working on an earthworks site",
      brief: "Heavy plant with operator, safe working conditions",
    },
  },
  {
    slug: "electrical-mechanical",
    title: "Electrical and mechanical technicians",
    shortTitle: "Technical",
    icon: "zap",
    summary: "Electricians, welders, pipe fitters and maintenance technicians.",
    intro:
      "Technical roles usually need proof of training as well as experience. Employers often test practical skills before they decide.",
    roles: [
      { name: "Electrician", detail: "Wiring, installation and testing of building systems." },
      { name: "Welder", detail: "Arc, MIG or TIG welding to the required standard." },
      { name: "Pipe fitter", detail: "Fabrication and installation of pipework." },
      { name: "Maintenance technician", detail: "Planned and breakdown maintenance of equipment." },
    ],
    requirements: ph(
      [
        "Trade training or a technical certificate, where the employer asks for it",
        "Practical experience in the stated trade",
        "Ability to pass a trade test for the role",
        "A valid passport, or one that can be issued in time",
      ],
      REQUIREMENTS_NOTE,
    ),
    prepare: [
      "Copies of your technical certificates or diplomas",
      "A CV that lists the systems and equipment you have worked on",
      "Any welding or electrical test certificates you hold",
      "Names and phone numbers of previous supervisors, if possible",
    ],
    relatedService: "technical-staff",
    metaDescription:
      "Overseas jobs for electricians, welders, pipe fitters and maintenance technicians from Pakistan. Typical requirements and how to prepare.",
    image: {
      src: "/images/fields/electrical-mechanical.jpg",
      alt: "Welder in a protective helmet welding a steel frame in a workshop",
      brief: "Welder or electrician at work, full PPE",
    },
  },
  {
    slug: "ac-hvac",
    title: "Air conditioning and HVAC",
    shortTitle: "AC and HVAC",
    icon: "fan",
    summary: "AC technicians, duct fitters and HVAC maintenance staff.",
    intro:
      "Air conditioning work continues all year in the Gulf. Employers look for technicians who can install, service and find faults safely.",
    roles: [
      { name: "AC technician", detail: "Installation, servicing and repair of AC units." },
      { name: "Duct fitter", detail: "Fabrication and installation of ductwork." },
      { name: "HVAC maintenance technician", detail: "Routine maintenance of building cooling systems." },
      { name: "AC installation helper", detail: "Support to technicians on installation work." },
    ],
    requirements: ph(
      [
        "Hands-on experience with the type of systems in the requirement",
        "Ability to pass a practical test",
        "A valid passport, or one that can be issued in time",
        "Fitness to pass the medical examination for the destination country",
      ],
      REQUIREMENTS_NOTE,
    ),
    prepare: [
      "A CV that names the types of systems you have worked on",
      "Copies of any AC or refrigeration training certificates",
      "Details of installation or maintenance projects you worked on",
      "Names and phone numbers of previous supervisors, if possible",
    ],
    relatedService: "ac-hvac-technicians",
    metaDescription:
      "Overseas jobs for AC technicians, duct fitters and HVAC maintenance staff from Pakistan. What employers look for and how to prepare.",
    image: {
      src: "/images/fields/ac-hvac.jpg",
      alt: "Row of outdoor air conditioning units beside a brick building",
      brief: "AC technician working on an outdoor unit",
    },
  },
  {
    slug: "drivers-mechanics",
    title: "Drivers and mechanics",
    shortTitle: "Drivers",
    icon: "wrench",
    summary: "Heavy-duty drivers and automotive mechanics.",
    intro:
      "Transport and fleet work needs reliable drivers and mechanics. Licences and driving history matter as much as experience.",
    roles: [
      { name: "Heavy-duty driver", detail: "Driving trucks, trailers or tankers." },
      { name: "Automotive mechanic", detail: "Diagnosis and repair of vehicles and fleet equipment." },
    ],
    requirements: ph(
      [
        "A valid driving licence for the vehicle class, for driving roles",
        "Practical experience in the stated role",
        "Ability to pass a driving or trade test",
        "A valid passport, or one that can be issued in time",
      ],
      REQUIREMENTS_NOTE,
    ),
    prepare: [
      "Copies of your driving licences, front and back",
      "A CV that lists the vehicles or equipment you have driven or repaired",
      "Any training certificates you hold",
      "Names and phone numbers of previous employers, if possible",
    ],
    relatedService: "technical-staff",
    metaDescription:
      "Overseas jobs for heavy-duty drivers and automotive mechanics from Pakistan. Typical requirements and how to prepare your documents.",
    image: {
      src: "/images/fields/drivers-mechanics.jpg",
      alt: "Mechanic using a torch to inspect a vehicle engine",
      brief: "Fleet workshop or heavy vehicle, worker in PPE",
    },
  },
  {
    slug: "general-labour",
    title: "General labour and site support",
    shortTitle: "General labour",
    icon: "hard-hat",
    summary: "Construction labourers, helpers and security guards.",
    intro:
      "General roles are a common first step into overseas work. Employers look for people who are fit, reliable and ready to learn site safety rules.",
    roles: [
      { name: "Construction labourer", detail: "Material handling and support to trades on site." },
      { name: "Helper", detail: "Assisting skilled tradespeople with their work." },
      { name: "Security guard", detail: "Site and building security duties." },
    ],
    requirements: ph(
      [
        "Physical fitness for site work",
        "Willingness to follow safety rules and wear PPE",
        "A valid passport, or one that can be issued in time",
        "Fitness to pass the medical examination for the destination country",
      ],
      REQUIREMENTS_NOTE,
    ),
    prepare: [
      "Basic details of any work you have done before",
      "Copies of any training certificates, such as security or safety training",
      "Names and phone numbers of previous employers, if possible",
    ],
    relatedService: "construction-labour",
    metaDescription:
      "Overseas jobs for construction labourers, helpers and security guards from Pakistan. What employers expect and how to prepare.",
    image: {
      src: "/images/fields/general-labour.jpg",
      alt: "Construction workers in hard hats fixing steel reinforcement on a large concrete deck",
      brief: "General site work, team in full PPE",
    },
  },
] as const;
