export interface NavItem {
  label: string;
  href: string;
  description?: string;
}

export interface FooterColumn {
  heading: string;
  links: NavItem[];
}

export const primaryNavItems: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "How It Works", href: "/how-it-works" },
  { label: "For Drivers", href: "/drivers" },
  { label: "For Passengers", href: "/passengers" },
  { label: "Safety", href: "/safety" },
  { label: "About", href: "/about" },
];

export const secondaryNavItems: NavItem[] = [
  {
    label: "Route Matching",
    href: "/route-matching",
    description: "Segment-based overlap & alternative roads",
  },
  {
    label: "Intercity & Airport",
    href: "/travel",
    description: "City-to-city, village & daily commute",
  },
  {
    label: "Cost Sharing",
    href: "/cost-sharing",
    description: "Per-kilometre fuel cost-sharing model",
  },
  {
    label: "Contact",
    href: "/contact",
    description: "General, investor & partnership enquiries",
  },
];

export const footerColumns: FooterColumn[] = [
  {
    heading: "Product",
    links: [
      { label: "How It Works", href: "/how-it-works" },
      { label: "Smart Route Matching", href: "/route-matching" },
      { label: "Intercity & Airport", href: "/travel" },
      { label: "Cost Sharing", href: "/cost-sharing" },
    ],
  },
  {
    heading: "Participants",
    links: [
      { label: "For Drivers", href: "/drivers" },
      { label: "For Passengers", href: "/passengers" },
      { label: "Safety & Verification", href: "/safety" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Careers", href: "/careers" },
      { label: "Contact & Partnerships", href: "/contact" },
    ],
  },
  {
    heading: "Legal (Draft)",
    links: [
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Terms of Use", href: "/terms" },
      { label: "Cancellation Policy", href: "/cancellation-policy" },
      { label: "Refund Policy", href: "/refund-policy" },
      { label: "Community Guidelines", href: "/community-guidelines" },
    ],
  },
];
