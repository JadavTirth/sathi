import { brandConfig, buildPageMetadata } from "@/config/brand";
import { LegalPageLayout } from "@/components/layout/LegalPageLayout";

export const metadata = buildPageMetadata(
  "Terms of Use",
  "Draft platform terms governing route-based private seat sharing and fuel cost splitting, subject to legal review.",
  "/terms"
);

export default function TermsPage() {
  return (
    <LegalPageLayout
      title="Terms of Use"
      summary={`Configurable draft terms of service for ${brandConfig.name}. Subject to formal legal and regulatory review under applicable Indian transport rules.`}
      sections={[
        {
          heading: "1. Nature of the Platform",
          body: [
            `${brandConfig.name} is conceived as a route-based private vehicle carpooling and fuel cost-sharing platform—not a commercial taxi, cab aggregator, or on-demand chauffeur service.`,
            "Compliance alignment with India's Motor Vehicle Aggregator Guidelines and relevant state-level rules (including Gujarat) is pending formal legal review prior to public launch.",
          ],
        },
        {
          heading: "2. Host & Vehicle Eligibility",
          body: [
            "Hosts must hold valid driving licences, vehicle insurance, PUC certificates, and either own the vehicle or hold a valid 24-hour owner permission.",
            "Short trips up to an initial 50 km threshold may allow cars or bikes; longer trips are restricted to cars.",
          ],
        },
        {
          heading: "3. Cost Sharing & Bookings",
          body: [
            "Contributions are calculated proportionally to the passenger's road segment. Actual per-kilometre limits and platform fees are pending finalization.",
          ],
        },
      ]}
    />
  );
}
