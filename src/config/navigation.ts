export type NavIconKey = "car" | "users" | "compass" | "route" | "wallet";

export interface NavItem {
  label: string;
  href: string;
  description?: string;
  icon?: NavIconKey;
  children?: NavItem[];
}

export interface FooterColumn {
  heading: string;
  links: NavItem[];
}

export const primaryNavItems: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "How It Works", href: "/how-it-works" },
  {
    label: "Rides & Trips",
    href: "/travel",
    children: [
      {
        label: "For Drivers",
        href: "/drivers",
        icon: "car",
        description: "Publish routes, empty seats & weekly schedules",
      },
      {
        label: "For Passengers",
        href: "/passengers",
        icon: "users",
        description: "Join overlapping rides & contribute toward fuel",
      },
      {
        label: "City, Local & Airport Trips",
        href: "/travel",
        icon: "compass",
        description: "Intercity highways, airport corridors & short trips ≤50 km",
      },
      {
        label: "Smart Route Matching",
        href: "/route-matching",
        icon: "route",
        description: "Explore intermediate stops & per-segment seats",
      },
      {
        label: "Cost Sharing",
        href: "/cost-sharing",
        icon: "wallet",
        description: "Per-km fuel expense sharing (non-taxi model)",
      },
    ],
  },
  { label: "Safety", href: "/safety" },
  { label: "About", href: "/about" },
];

export const secondaryNavItems: NavItem[] = [
  {
    label: "Contact",
    href: "/contact",
    description: "General, investor & partnership enquiries",
  },
  {
    label: "Careers",
    href: "/careers",
    description: "Company culture & open roles",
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
