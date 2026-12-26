import { buildPageMetadata } from "@/config/brand";
import { HowItWorksExperience } from "@/components/features/HowItWorksExperience";

export const metadata = buildPageMetadata(
  "How It Works",
  "Step-by-step driver and passenger workflows for route-based carpooling and segment seat booking.",
  "/how-it-works"
);

export default function HowItWorksPage() {
  return <HowItWorksExperience />;
}
