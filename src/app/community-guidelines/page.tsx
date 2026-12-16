import { brandConfig, buildPageMetadata } from "@/config/brand";
import { LegalPageLayout } from "@/components/layout/LegalPageLayout";

export const metadata = buildPageMetadata(
  "Community Guidelines",
  "Shared-road etiquette, safe roadside pickup standards, punctuality, and reporting expectations.",
  "/community-guidelines"
);

export default function CommunityGuidelinesPage() {
  return (
    <LegalPageLayout
      title="Community Guidelines"
      summary={`Shared expectations for hosts and passengers travelling together on ${brandConfig.name}.`}
      sections={[
        {
          heading: "1. Punctuality at Common Pickup Points",
          body: [
            "Hosts follow their published route without detours; passengers walk to the suggested safe roadside pickup point on time for the segment ETA.",
          ],
        },
        {
          heading: "2. Accurate Identity & Vehicle Representation",
          body: [
            "Only verified individuals and RC-matched vehicles with valid insurance, PUC, and licence records—plus explicit owner permission for borrowed cars—may participate.",
          ],
        },
        {
          heading: "3. Respectful Conduct & Reporting",
          body: [
            "Treat co-travellers and private vehicles with respect. In-app chat, mutual ratings, and incident reporting exist to uphold safety across every journey.",
          ],
        },
      ]}
    />
  );
}
