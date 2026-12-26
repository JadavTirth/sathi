import { buildPageMetadata } from "@/config/brand";
import { SafetyRapidoExperience } from "@/components/safety/SafetyRapidoExperience";

export const metadata = buildPageMetadata(
  "Safety & Trust",
  "How DigiLocker identity checks, RC vehicle validation, 24-hour owner permission, minimal data retention, and active-ride tracking protect every shared road trip.",
  "/safety"
);

export default function SafetyPage() {
  return <SafetyRapidoExperience />;
}
