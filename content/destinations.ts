/**
 * Destination countries. Sector notes are general and editorial: they describe
 * where overseas workers are commonly employed in each country, not the agency's
 * own clients. Do not add countries the agency does not recruit for.
 *
 * `map` positions are percentages on the schematic map in components/sections/destinations-map.tsx.
 */
export const destinations = [
  {
    slug: "saudi-arabia",
    name: "Saudi Arabia",
    shortName: "Saudi Arabia",
    status: "verified",
    cities: ["Riyadh", "Jeddah", "Dammam"],
    map: { x: 14, y: 62 },
    overview:
      "Saudi Arabia is the main Gulf destination for Pakistani workers. Construction, infrastructure and industrial projects run across the country.",
    sectors: [
      "Building and infrastructure construction",
      "Industrial and plant maintenance",
      "Transport and logistics",
      "Facilities and building services",
    ],
    goodToKnow: [
      "Work visas are issued against an employer's approved demand.",
      "A medical examination at an approved centre is part of the process.",
      "Summer temperatures are very high, so site safety rules on heat matter.",
    ],
    image: {
      src: "/images/destinations/saudi-arabia.jpg",
      alt: "View across the rooftops of Riyadh in the evening haze",
      brief: "City view of a major Saudi city",
    },
  },
  {
    slug: "uae",
    name: "United Arab Emirates",
    shortName: "UAE",
    status: "verified",
    cities: ["Dubai", "Abu Dhabi", "Sharjah"],
    map: { x: 60, y: 68 },
    overview:
      "The UAE has a large and varied labour market, with steady demand for building services, maintenance and technical trades.",
    sectors: [
      "Building construction and fit-out",
      "AC and building maintenance",
      "Facilities management",
      "Transport and logistics",
    ],
    goodToKnow: [
      "Each emirate has its own authorities, but the visa process is national.",
      "Employers often look for maintenance and fit-out experience.",
      "Work permits are tied to a named employer.",
    ],
    image: {
      src: "/images/destinations/uae.jpg",
      alt: "Dubai skyline with the Burj Khalifa rising behind towers on the waterfront",
      brief: "Dubai or Abu Dhabi skyline",
    },
  },
  {
    slug: "qatar",
    name: "Qatar",
    shortName: "Qatar",
    status: "verified",
    cities: ["Doha", "Al Wakrah"],
    map: { x: 41, y: 44 },
    overview:
      "Qatar has a compact labour market centred on Doha, with work in construction, building services and maintenance.",
    sectors: ["Construction and infrastructure", "Building services and maintenance", "Hospitality support services"],
    goodToKnow: [
      "Employment contracts are registered with the national authorities.",
      "Medical and biometric checks are part of the visa process.",
      "Rules on working in summer heat apply to outdoor work.",
    ],
    image: {
      src: "/images/destinations/qatar.jpg",
      alt: "Doha skyline seen across the water of the bay",
      brief: "Doha skyline",
    },
  },
  {
    slug: "kuwait",
    name: "Kuwait",
    shortName: "Kuwait",
    status: "placeholder",
    note: "Confirm the agency actively recruits for Kuwait. Remove this entry if not.",
    cities: ["Kuwait City"],
    map: { x: 24, y: 16 },
    overview:
      "Kuwait employs overseas workers across construction, oil sector support services and building maintenance.",
    sectors: ["Construction", "Oil and gas support services", "Building maintenance"],
    goodToKnow: [
      "Work visas are issued against a sponsoring employer.",
      "A medical examination is part of the process.",
      "Outdoor work follows national summer working hour rules.",
    ],
    image: {
      src: "/images/destinations/kuwait.jpg",
      alt: "The Kuwait Towers against a clear blue sky",
      brief: "Kuwait City landmark",
    },
  },
] as const;
