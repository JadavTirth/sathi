import Link from "next/link";
import {
  Search,
  MapPin,
  ShieldCheck,
  Wallet,
  MessageSquare,
  LocateFixed,
  ArrowRight,
} from "lucide-react";
import { buildPageMetadata } from "@/config/brand";
import { SectionContainer } from "@/components/layout/SectionContainer";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { FeatureCard } from "@/components/features/FeatureCard";
import { AppPreview } from "@/components/features/AppPreview";
import { PassengerStepsRoad } from "@/components/features/PassengerStepsRoad";
import { BikePassengerHowItWorksSection } from "@/components/features/BikePassengerHowItWorksSection";
import { FinalCtaBanner } from "@/components/common/FinalCtaBanner";

export const metadata = buildPageMetadata(
  "For Passengers",
  "Search overlapping routes, join at safe intermediate pickups, review verified vehicle details, and share fuel costs.",
  "/passengers"
);

const passengerBenefits = [
  {
    icon: Search,
    title: "Flexible time search",
    description:
      "Enter a preferred time to filter cars reaching your stop around that window—or leave time empty to view every car on that road.",
  },
  {
    icon: Wallet,
    title: "Pay only for your stretch",
    description:
      "Cost sharing is calculated proportionally to the kilometres you ride along the host's road, not the entire trip distance.",
  },
  {
    icon: MapPin,
    title: "Intermediate town & village stops",
    description:
      "Board or alight at common safe stopping points along highways and local corridors, previewed in Street View.",
  },
  {
    icon: ShieldCheck,
    title: "See before you book",
    description:
      "View driver name, live-camera selfie, RC-sourced vehicle model, colour, and photo before requesting or paying.",
  },
  {
    icon: LocateFixed,
    title: "Active-ride tracking & steps",
    description:
      "Live location activates only during the active ride alongside clear milestones: met, started, dropped, completed.",
  },
  {
    icon: MessageSquare,
    title: "In-app chat & reporting",
    description:
      "Coordinate seamlessly inside the app, and submit ratings or safety reports once the trip completes.",
  },
];

export default function PassengersPage() {
  return (
    <>
      <SectionContainer
        variant="light"
        className="flex min-h-[calc(100svh-4rem)] flex-col justify-center !py-12 sm:!py-16"
      >
        <Breadcrumbs items={[{ label: "For Passengers" }]} />

        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-6">
            <span className="font-mono text-xs font-medium uppercase tracking-wider text-[#236BFE]">
              For Passengers
            </span>
            <h1 className="text-4xl font-semibold tracking-[-0.03em] text-[#101828] sm:text-5xl">
              Join a car already heading down your road.
            </h1>
            <p className="text-base leading-relaxed text-[#667085] sm:text-lg">
              Whether commuting across town, travelling between cities, or
              heading to a highway village, find verified hosts sharing empty
              seats at transparent distance-based fuel contributions.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                href="/route-matching"
                className="inline-flex items-center gap-2 rounded-lg bg-[#236BFE] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#1B5BE0]"
              >
                <span>Try Route Matching Demo</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/cost-sharing"
                className="inline-flex items-center gap-2 rounded-lg border border-[#E8ECF2] bg-white px-5 py-2.5 text-sm font-medium text-[#101828] hover:bg-[#F8F9FB]"
              >
                <span>Estimate Sample Cost</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <AppPreview mode="passenger" />
          </div>
        </div>
      </SectionContainer>

      <SectionContainer variant="white">
        <div className="mb-10 max-w-2xl space-y-2">
          <h2 className="text-3xl font-semibold tracking-[-0.025em] text-[#101828]">
            Designed for clarity before, during, and after the trip.
          </h2>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {passengerBenefits.map((item) => (
            <FeatureCard key={item.title} {...item} />
          ))}
        </div>
      </SectionContainer>

      <SectionContainer variant="light">
        <div className="mb-8 max-w-2xl space-y-2">
          <span className="font-mono text-xs uppercase tracking-wider text-[#16A36A]">
            Interactive Journey
          </span>
          <h2 className="text-2xl font-semibold text-[#101828] sm:text-3xl">
            Your 10-step passenger experience
          </h2>
        </div>

        <PassengerStepsRoad />
      </SectionContainer>

      <BikePassengerHowItWorksSection />

      <SectionContainer variant="white">
        <FinalCtaBanner />
      </SectionContainer>
    </>
  );
}
