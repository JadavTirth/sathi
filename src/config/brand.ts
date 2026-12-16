import type { Metadata } from "next";

export interface BrandConfig {
  /** Primary platform name — change here or via NEXT_PUBLIC_BRAND_NAME to rename globally */
  name: string;
  /** Short wordmark / badge code when space is compact */
  shortCode: string;
  /** Editorial descriptor shown in brand metadata and legal notices */
  workingIdentityNote: string;
  tagline: string;
  coreMessage: string;
  description: string;
  domain: string;
  colors: {
    bgPrimary: string;
    bgSecondary: string;
    bgNavy: string;
    bgNavyElevated: string;
    textPrimary: string;
    textSecondary: string;
    accentPrimary: string;
    accentSecondary: string;
    success: string;
    border: string;
  };
  appDownload: {
    isPubliclyReleased: boolean;
    androidUrl: string;
    iosUrl: string;
    statusLabel: string;
    plannedPlatform: string;
  };
  contact: {
    generalEmail: string;
    supportEmail: string;
    investorEmail: string;
    partnershipsEmail: string;
    hasDedicatedHelpline: boolean;
  };
  social: {
    xUrl: string | null;
    linkedinUrl: string | null;
    instagramUrl: string | null;
    youtubeUrl: string | null;
  };
  legal: {
    entityPlaceholder: string;
    reviewNotice: string;
    lastReviewedLabel: string;
  };
}

export const brandConfig: BrandConfig = {
  name: process.env.NEXT_PUBLIC_BRAND_NAME || "Sathi",
  shortCode: process.env.NEXT_PUBLIC_BRAND_CODE || "SATHI",
  workingIdentityNote:
    "Working brand identity (configurable globally prior to public launch)",
  tagline: "A smarter way to travel together.",
  coreMessage: "Share the road. Share the journey. Share the cost.",
  description:
    "A route-based carpooling and fuel cost-sharing platform for India — connecting drivers with empty seats and passengers travelling along any overlapping road, city to village.",
  domain: process.env.NEXT_PUBLIC_SITE_URL || "https://example-mobility.in",
  colors: {
    bgPrimary: "#F8F9FB",
    bgSecondary: "#FFFFFF",
    bgNavy: "#081121",
    bgNavyElevated: "#0E1A30",
    textPrimary: "#101828",
    textSecondary: "#667085",
    accentPrimary: "#236BFE",
    accentSecondary: "#72C8FF",
    success: "#16A36A",
    border: "#E8ECF2",
  },
  appDownload: {
    isPubliclyReleased: false,
    androidUrl: process.env.NEXT_PUBLIC_ANDROID_APP_URL || "",
    iosUrl: process.env.NEXT_PUBLIC_IOS_APP_URL || "",
    statusLabel: "Mobile app in phased development (Android & iOS via Flutter)",
    plannedPlatform: "Android & iOS",
  },
  contact: {
    generalEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "",
    supportEmail: process.env.NEXT_PUBLIC_SUPPORT_EMAIL || "",
    investorEmail: process.env.NEXT_PUBLIC_INVESTOR_EMAIL || "",
    partnershipsEmail: process.env.NEXT_PUBLIC_PARTNERSHIPS_EMAIL || "",
    hasDedicatedHelpline: false,
  },
  social: {
    xUrl: process.env.NEXT_PUBLIC_SOCIAL_X_URL || null,
    linkedinUrl: process.env.NEXT_PUBLIC_SOCIAL_LINKEDIN_URL || null,
    instagramUrl: process.env.NEXT_PUBLIC_SOCIAL_INSTAGRAM_URL || null,
    youtubeUrl: process.env.NEXT_PUBLIC_SOCIAL_YOUTUBE_URL || null,
  },
  legal: {
    entityPlaceholder: "[Proposed Operating Entity — Registration Pending]",
    reviewNotice:
      "Draft policy structure prepared for formal legal and regulatory review prior to public launch.",
    lastReviewedLabel: "Draft — December 2026 (Pending Legal Review)",
  },
};

export function buildPageMetadata(
  title: string,
  description: string,
  path: string
): Metadata {
  const fullTitle = `${title} — ${brandConfig.name}`;
  return {
    title: fullTitle,
    description,
    alternates: {
      canonical: path,
    },
    openGraph: {
      title: fullTitle,
      description,
      url: path,
      siteName: brandConfig.name,
      type: "website",
      locale: "en_IN",
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
    },
  };
}
