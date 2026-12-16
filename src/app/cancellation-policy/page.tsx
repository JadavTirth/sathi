import { brandConfig, buildPageMetadata } from "@/config/brand";
import { LegalPageLayout } from "@/components/layout/LegalPageLayout";

export const metadata = buildPageMetadata(
  "Cancellation Policy",
  "Draft rules for ride cancellations, expired approve-first requests, and withdrawn owner permissions.",
  "/cancellation-policy"
);

export default function CancellationPolicyPage() {
  return (
    <LegalPageLayout
      title="Cancellation Policy"
      summary={`Configurable draft cancellation framework for ${brandConfig.name}. Specific notice windows and fee rules are pending finalization.`}
      sections={[
        {
          heading: "1. Unanswered & Unpaid Approve-First Bookings",
          body: [
            "In Approve-first booking mode, unanswered host requests and approved-but-unpaid passenger reservations expire automatically so segment seat inventory stays accurate.",
          ],
        },
        {
          heading: "2. Withdrawal of Borrowed-Vehicle Owner Permission",
          body: [
            "If a vehicle owner withdraws 24-hour permission granted to a non-owner driver, that driver's upcoming scheduled rides are cancelled automatically and affected passengers are refunded.",
          ],
        },
        {
          heading: "3. Final Notice Windows",
          body: [
            "Exact passenger and host cancellation cutoffs and any applicable cancellation charges are under review and will be published before commercial launch.",
          ],
        },
      ]}
    />
  );
}
