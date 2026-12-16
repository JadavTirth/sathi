import { AlertCircle, CreditCard, Fuel, Split, Wallet } from "lucide-react";
import { buildPageMetadata } from "@/config/brand";
import { SectionContainer } from "@/components/layout/SectionContainer";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { CostSharingCalculator } from "@/components/pricing/CostSharingCalculator";
import { FeatureCard } from "@/components/features/FeatureCard";

export const metadata = buildPageMetadata(
  "Cost Sharing",
  "Transparent distance-based fuel cost sharing model and interactive educational calculator.",
  "/cost-sharing"
);

const modelDetails = [
  {
    icon: Fuel,
    title: "Cost-Sharing, Not a Taxi Service",
    badge: "Model Principle",
    description:
      "Contribution rates are designed to share fuel expenses on trips already taking place—not to generate commercial taxi profit.",
  },
  {
    icon: Split,
    title: "Platform Fee & Segment Resale",
    badge: "Pending Finalization",
    description:
      "A platform fee applies per confirmed segment seat. Because seats can be resold across segments, a single seat can contribute across multiple stretches.",
  },
  {
    icon: CreditCard,
    title: "Server-Confirmed Payments",
    badge: "Planned Razorpay",
    description:
      "Planned checkout supports UPI and cards via Razorpay, with server-side confirmation executed before any segment seat is locked.",
  },
  {
    icon: Wallet,
    title: "Host Payouts",
    badge: "Planned Razorpay Route",
    description:
      "After deducting the platform fee, remaining contributions route to the verified host via Razorpay Route once company registration is active.",
  },
];

export default function CostSharingPage() {
  return (
    <>
      <SectionContainer variant="light">
        <Breadcrumbs items={[{ label: "Cost Sharing" }]} />
        <div className="max-w-3xl space-y-4">
          <span className="font-mono text-xs font-medium uppercase tracking-wider text-[#236BFE]">
            Transparent Economics
          </span>
          <h1 className="text-4xl font-semibold tracking-[-0.03em] text-[#101828] sm:text-5xl">
            Pay only for the kilometres you share.
          </h1>
          <p className="text-base leading-relaxed text-[#667085] sm:text-lg">
            A passenger travelling 40 km along a 100 km drive contributes only
            for those 40 km. Explore the formula interactively below using
            illustrative example figures.
          </p>
        </div>

        <div className="mt-10">
          <CostSharingCalculator />
        </div>

        <div className="mt-8 flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50/70 p-5 text-sm text-[#101828]">
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
          <p className="leading-relaxed text-[#667085]">
            <strong className="font-medium text-[#101828]">
              Illustrative Values Only:
            </strong>{" "}
            The default example (100 km route, 40 km passenger distance, ₹5/km,
            ₹200 travel contribution) is purely educational. Actual per-km rates,
            platform fee percentages, and compliance limits under India&apos;s
            Motor Vehicle Aggregator Guidelines are not yet finalized and remain
            subject to formal legal review.
          </p>
        </div>
      </SectionContainer>

      <SectionContainer variant="white">
        <div className="grid gap-5 sm:grid-cols-2">
          {modelDetails.map((item) => (
            <FeatureCard key={item.title} {...item} />
          ))}
        </div>
      </SectionContainer>
    </>
  );
}
