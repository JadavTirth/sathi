import { brandConfig, buildPageMetadata } from "@/config/brand";
import { LegalPageLayout } from "@/components/layout/LegalPageLayout";

export const metadata = buildPageMetadata(
  "Refund Policy",
  "Draft refund and payment confirmation principles for Razorpay-backed bookings, pending legal and operational finalization.",
  "/refund-policy"
);

export default function RefundPolicyPage() {
  return (
    <LegalPageLayout
      title="Refund Policy"
      summary={`Configurable draft refund policy for ${brandConfig.name}. Live payment processing is not active on this preview site.`}
      sections={[
        {
          heading: "1. Server-Verified Payment Confirmation",
          body: [
            "In production, UPI and card payments via Razorpay are confirmed server-side before a segment seat is locked, preventing double-charging or unconfirmed seat reservations.",
          ],
        },
        {
          heading: "2. Automatic Refunds on Host or Owner Cancellation",
          body: [
            "Where a host cancels a published trip or a vehicle owner withdraws driving permission for upcoming rides, affected passenger contributions are scheduled for full refund.",
          ],
        },
        {
          heading: "3. Settlement Timelines",
          body: [
            "Exact bank/UPI settlement timelines and dispute resolution procedures will be finalized alongside Razorpay and Razorpay Route onboarding after company registration.",
          ],
        },
      ]}
    />
  );
}
