import Link from "next/link";
import {
  Route,
  CalendarClock,
  SlidersHorizontal,
  CarFront,
  Wallet,
  KeyRound,
  ArrowRight,
} from "lucide-react";
import { buildPageMetadata } from "@/config/brand";
import { driverWorkflowSteps } from "@/data/platform";
import { SectionContainer } from "@/components/layout/SectionContainer";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { FeatureCard } from "@/components/features/FeatureCard";
import { AppPreview } from "@/components/features/AppPreview";
import { FinalCtaBanner } from "@/components/common/FinalCtaBanner";

export const metadata = buildPageMetadata(
  "For Drivers",
  "Publish routes, choose preferred roads, set Instant or Approve-first booking, and offset fuel costs on trips you already take.",
  "/drivers"
);

const driverCapabilities = [
  {
    icon: CarFront,
    title: "Publish a ride in seconds",
    description:
      "Enter start, destination anywhere in India, mandatory departure time (even leaving in 5 minutes), and open seat count.",
  },
  {
    icon: Route,
    title: "Select your preferred road",
    description:
      "Choose between expressways or town routes—passengers walk out to common safe stopping spots so you stay on your road.",
  },
  {
    icon: SlidersHorizontal,
    title: "Instant or Approve-first control",
    description:
      "Pick Instant confirmation or Approve-first per ride. Unanswered requests and unpaid accepts expire automatically.",
  },
  {
    icon: CalendarClock,
    title: "Weekly commute schedules",
    description:
      "Save your recurring office commute once and let the platform publish daily seats automatically.",
  },
  {
    icon: Wallet,
    title: "Offset eligible travel expenses",
    description:
      "Segment-based resale lets one seat serve multiple stretches of your drive, recovering fuel costs through planned Razorpay Route payouts.",
  },
  {
    icon: KeyRound,
    title: "Support for borrowed family cars",
    description:
      "Non-owner drivers can host using the vehicle owner's 24-hour DigiLocker-linked permission, transparently shown to passengers.",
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

      <SectionContainer variant="white">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {driverCapabilities.map((item) => (
            <FeatureCard key={item.title} {...item} />
          ))}
        </div>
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

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {driverWorkflowSteps.map((step) => (
            <div
              key={step.step}
              className="rounded-xl border border-[#E8ECF2] bg-white p-5"
            >
              <span className="font-mono text-xs font-semibold text-[#236BFE]">
                STEP {String(step.step).padStart(2, "0")}
              </span>
              <h3 className="mt-2 text-base font-semibold text-[#101828]">
                {step.title}
              </h3>
              <p className="mt-1 text-sm text-[#667085]">{step.description}</p>
            </div>
          ))}
        </div>
      </SectionContainer>

      <SectionContainer variant="white">
        <FinalCtaBanner />
      </SectionContainer>
    </>
  );
}
