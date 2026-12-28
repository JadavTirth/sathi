import { buildPageMetadata } from "@/config/brand";
import { AboutRapidoExperience } from "@/components/features/AboutRapidoExperience";

export const metadata = buildPageMetadata(
  "About Us",
  "Vision, mission, mobility-sharing philosophy, and phased build roadmap for India's route-based carpooling ecosystem.",
  "/about"
);

export default function AboutPage() {
  return <AboutRapidoExperience />;
}
