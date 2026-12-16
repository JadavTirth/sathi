import { brandConfig } from "./brand";

export const siteConfig = {
  brand: brandConfig,
  maps: {
    provider: process.env.NEXT_PUBLIC_MAPS_PROVIDER || "configurable",
    strategyNote:
      "Routes are fetched once when a host posts a ride; passenger route searches run directly on our spatial database.",
  },
  supabase: {
    url: process.env.NEXT_PUBLIC_SUPABASE_URL || "",
    anonKey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "",
    isConfigured: Boolean(
      process.env.NEXT_PUBLIC_SUPABASE_URL &&
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
    ),
  },
  allPublicRoutes: [
    "/",
    "/how-it-works",
    "/route-matching",
    "/passengers",
    "/drivers",
    "/travel",
    "/safety",
    "/cost-sharing",
    "/about",
    "/contact",
    "/careers",
    "/privacy-policy",
    "/terms",
    "/cancellation-policy",
    "/refund-policy",
    "/community-guidelines",
  ],
} as const;
