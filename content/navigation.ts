export type NavChild = { label: string; href: string; description: string };
export type NavItem = { label: string; href: string; children?: NavChild[] };

export const mainNav: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "For employers",
    href: "/employers",
    children: [
      { label: "Overview", href: "/employers", description: "How we work with employers" },
      { label: "Services", href: "/employers/services", description: "Trades and support we provide" },
      { label: "Destinations", href: "/employers/destinations", description: "Countries we recruit for" },
      { label: "Why Al Alamiya", href: "/employers/why-us", description: "Compliance, screening and contact" },
    ],
  },
  {
    label: "For job seekers",
    href: "/job-seekers",
    children: [
      { label: "Overview", href: "/job-seekers", description: "Start here if you want to work abroad" },
      { label: "Recruitment process", href: "/job-seekers/process", description: "Each step, from interest to travel" },
      { label: "Recruitment fields", href: "/job-seekers/fields", description: "Trades employers ask for" },
      { label: "Stay safe", href: "/job-seekers/stay-safe", description: "Avoid fraud and check our licence" },
    ],
  },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const headerCta = { label: "Request manpower", href: "/contact#request-manpower" };

export const footerNav = [
  {
    heading: "Employers",
    links: [
      { label: "Employer overview", href: "/employers" },
      { label: "Services", href: "/employers/services" },
      { label: "Destinations", href: "/employers/destinations" },
      { label: "Why Al Alamiya", href: "/employers/why-us" },
      { label: "Request manpower", href: "/contact#request-manpower" },
    ],
  },
  {
    heading: "Job seekers",
    links: [
      { label: "Job seeker overview", href: "/job-seekers" },
      { label: "Recruitment process", href: "/job-seekers/process" },
      { label: "Recruitment fields", href: "/job-seekers/fields" },
      { label: "Protect yourself from fraud", href: "/job-seekers/stay-safe" },
      { label: "Register your interest", href: "/contact#register-interest" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "About us", href: "/about" },
      { label: "Contact", href: "/contact" },
      { label: "Privacy policy", href: "/privacy" },
      { label: "Terms of use", href: "/terms" },
    ],
  },
];
