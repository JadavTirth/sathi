import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buildPageMetadata } from "@/config/brand";
import { SectionContainer } from "@/components/layout/SectionContainer";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { DriverRoadTabs, type DriverRoadTabItem } from "@/components/features/DriverRoadTabs";
import { HostStepsRoad } from "@/components/features/HostStepsRoad";
import { AppPreview } from "@/components/features/AppPreview";
import { BikeDriverHowItWorksSection } from "@/components/features/BikeDriverHowItWorksSection";
import { FinalCtaBanner } from "@/components/common/FinalCtaBanner";

export const metadata = buildPageMetadata(
  "For Drivers",
  "Publish routes, choose preferred roads, set Instant or Approve-first booking, and offset fuel costs on trips you already take.",
  "/drivers"
);

const driverCapabilities: DriverRoadTabItem[] = [
  {
    shortLabel: "Publish",
    title: "Publish a ride in seconds",
    description:
      "Pick any start and drop town in India, set when you leave—even five minutes from now—and list your open seats.",
  },
  {
    shortLabel: "Road",
    title: "Pick your own road",
    description:
      "Choose the expressway or town road you plan to take. Passengers meet along common highway stops so you never detour.",
  },
  {
    shortLabel: "Approve",
    title: "Instant or approve-first",
    description:
      "Let trusted riders book straight away, or check requests first. Unanswered requests and unpaid holds clear out on their own.",
  },
  {
    shortLabel: "Weekly",
    title: "Save a weekly routine",
    description:
      "Set your daily office commute once and your empty seats go up automatically on the days you drive.",
  },
  {
    shortLabel: "Costs",
    title: "Share fuel costs on the way",
    description:
      "Seat sharing across stretches helps recover fuel spend on drives you already make, with payouts planned via Razorpay Route.",
  },
  {
    shortLabel: "Family car",
    title: "Drive a family car too",
    description:
      "Borrowing a parent's or spouse's car? They can approve your trip in 24-hour DigiLocker steps, shown clearly to passengers.",
  },
];

export default function DriversPage() {
  return (
    <>
      <SectionContainer variant="light">
        <Breadcrumbs items={[{ label: "For Drivers" }]} />

        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-6">
            <span className="font-mono text-xs font-medium uppercase tracking-wider text-[#236BFE]">
              For Drivers &amp; Hosts
            </span>
            <h1 className="text-4xl font-semibold tracking-[-0.03em] text-[#101828] sm:text-5xl">
              Share empty seats on journeys you already make.
            </h1>
            <p className="text-base leading-relaxed text-[#667085] sm:text-lg">
              You are not operating a taxi—you are sharing unused seats along
              your chosen highway or daily commute to divide fuel costs fairly.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                href="/cost-sharing"
                className="inline-flex items-center gap-2 rounded-lg bg-[#236BFE] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#1B5BE0]"
              >
                <span>See Cost-Sharing Model</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/safety"
                className="inline-flex items-center gap-2 rounded-lg border border-[#E8ECF2] bg-white px-5 py-2.5 text-sm font-medium text-[#101828] hover:bg-[#F8F9FB]"
              >
                <span>Driver &amp; RC Verification</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <AppPreview mode="driver" />
          </div>
        </div>
      </SectionContainer>

      <SectionContainer variant="white" className="!py-8 sm:!py-10">
        <DriverRoadTabs items={driverCapabilities} />
      </SectionContainer>

      <SectionContainer variant="light">
        <div className="mb-8 max-w-2xl space-y-2">
          <span className="font-mono text-xs uppercase tracking-wider text-[#236BFE]">
            Host Steps
          </span>
          <h2 className="text-2xl font-semibold text-[#101828] sm:text-3xl">
            From verification to published ride in 9 structured steps
          </h2>
        </div>

        <HostStepsRoad />
      </SectionContainer>

      <BikeDriverHowItWorksSection />

      <SectionContainer variant="white">
        <FinalCtaBanner />
      </SectionContainer>
    </>
  );
}
