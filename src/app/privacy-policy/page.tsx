import { brandConfig, buildPageMetadata } from "@/config/brand";
import { LegalPageLayout } from "@/components/layout/LegalPageLayout";

export const metadata = buildPageMetadata(
  "Privacy Policy",
  "Draft data minimization, DigiLocker verification handling, and active-ride location privacy framework pending legal review.",
  "/privacy-policy"
);

export default function PrivacyPolicyPage() {
  return (
    <LegalPageLayout
      title="Privacy Policy"
      summary={`Configurable draft privacy policy for ${brandConfig.name}, built around minimal personal data retention and active-ride-only location scope.`}
      sections={[
        {
          heading: "1. Identity & Minimal Data Principle",
          body: [
            "Once identity verification via DigiLocker is integrated in production, the platform is designed never to store full Aadhaar numbers.",
            "Only minimum necessary verification attributes—name, date of birth, gender, last four digits, and a one-way uniqueness hash (so one person holds one account)—are planned to be retained.",
          ],
        },
        {
          heading: "2. Vehicle & Driving Records",
          body: [
            "For hosts, driving licence and Registration Certificate (RC) data—including vehicle make, model, and document expiry dates (insurance, PUC, licence)—are planned to be retrieved via official DigiLocker flows.",
          ],
        },
        {
          heading: "3. Location Data Scope",
          body: [
            "Live location sharing is scoped strictly to active journeys between ride start and completion milestones, limiting background-location access.",
          ],
        },
        {
          heading: "4. Public Website Preview",
          body: [
            "This pre-launch public website does not verify identities, track live trips, or store sensitive government identifiers. Final statutory disclosures, grievance officer details, and DPDP compliance terms will be inserted upon legal review.",
          ],
        },
      ]}
    />
  );
}
