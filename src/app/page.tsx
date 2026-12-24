import Link from "next/link";
import {
  Armchair,
  Wallet,
  Compass,
  ShieldCheck,
  FileCheck2,
  UserCheck,
  KeyRound,
  BellRing,
  LocateFixed,
  MessageSquare,
  Star,
  ArrowRight,
  Building2,
  Briefcase,
  Bike,
  Split,
} from "lucide-react";
import { brandConfig, buildPageMetadata } from "@/config/brand";
import { homeFaqs } from "@/data/platform";
import { HeroSection } from "@/components/hero/HeroSection";
import { RideSearchWidget } from "@/components/search/RideSearchWidget";
import { SectionContainer } from "@/components/layout/SectionContainer";
import { GsapScrollBand } from "@/components/animations/GsapScrollBand";
import { ScrollReveal } from "@/components/interactions/ScrollReveal";
import { HowItWorksSteps } from "@/components/features/HowItWorksSteps";
import { InteractiveRouteMap } from "@/components/routes/InteractiveRouteMap";
import { DriverFeatureSection } from "@/components/features/DriverFeatureSection";
import { PassengerFeatureSection } from "@/components/features/PassengerFeatureSection";
import { InteractiveTabs } from "@/components/interactions/InteractiveTabs";
import { SafetyFeatureCard } from "@/components/safety/SafetyFeatureCard";
import { MobileAppShowcase } from "@/components/features/MobileAppShowcase";
import { FaqAccordion } from "@/components/common/FaqAccordion";
import { FinalCtaBanner } from "@/components/common/FinalCtaBanner";

export const metadata = buildPageMetadata(
  brandConfig.tagline,
  brandConfig.description,
  "/"
);

const problems = [
  {
    icon: Armchair,
    title: "Empty seats in private vehicles",
    description:
      "Most private cars on daily commutes and weekend highways travel with three or four unused seats.",
  },
  {
    icon: Wallet,
    title: "Expensive individual journeys",
    description:
      "Drivers shoulder the entire fuel outlay alone while others on the same corridor pay for buses, cabs, or extra vehicles.",
  },
  {
    icon: Compass,
    title: "Travelling the same road without meeting",
    description:
      "Someone heading to an intermediate town or village like Dholera or Sihor has no clear way to find a car already passing there.",
  },
];

const travelCategories = [
  {
    icon: Building2,
    title: "Intercity Highways",
    badge: "Car Only (>50 km)",
    description:
      "Regional drives between cities and highway towns—like Bhavnagar to Ahmedabad—where intermediate passengers can join or exit anywhere along the corridor.",
  },
  {
    icon: Briefcase,
    title: "Daily Office Commute",
    badge: "Recurring Schedules",
    description:
      "Fixed-time morning and evening drives saved once as a weekly schedule so daily commuters on the same corridor share seats automatically.",
  },
  {
    icon: Bike,
    title: "Local Cross-Town Trips",
    badge: "Car or Bike (≤50 km)",
    description:
      "Short rides across town up to the initial 50 km threshold support both car and two-wheeler seat sharing on one unified matching engine.",
  },
];

const safetyItems = [
  {
    icon: ShieldCheck,
    title: "DigiLocker-based identity verification",
    description:
      "Designed to verify identity through government-issued records via a DigiLocker aggregator before launch.",
    statusTag: "Planned Integration",
  },
  {
    icon: UserCheck,
    title: "Aadhaar verification for passengers",
    description:
      "Minimal personal fields retained (name, DOB, gender, last 4 digits, plus a uniqueness hash)—never the full Aadhaar number.",
    statusTag: "Privacy Spec",
  },
  {
    icon: FileCheck2,
    title: "Vehicle RC and driving licence checks",
    description:
      "Vehicle make and model are pulled straight from the official RC record rather than typed freely by hosts.",
    statusTag: "Planned Integration",
  },
  {
    icon: KeyRound,
    title: "Owner permission for borrowed vehicles",
    description:
      "A non-owner driving a family vehicle requires the owner's 24-hour permission; withdrawing permission cancels and refunds upcoming rides.",
    statusTag: "Platform Rule",
  },
  {
    icon: BellRing,
    title: "Vehicle document expiry monitoring",
    description:
      "Insurance, PUC, and driving licence expiry dates are tracked with a 15-day reminder; expired documents block new rides.",
    statusTag: "Safety Guard",
  },
  {
    icon: LocateFixed,
    title: "Active-ride live location",
    description:
      "Location sharing runs strictly while a ride is in progress—never outside active trip boundaries.",
    statusTag: "Ride Lifecycle",
  },
  {
    icon: MessageSquare,
    title: "In-app chat coordination",
    description:
      "Drivers and passengers coordinate at suggested common roadside pickup points without sharing personal numbers unnecessarily.",
    statusTag: "Planned Feature",
  },
  {
    icon: Star,
    title: "Post-ride ratings and reporting",
    description:
      "Simple ride milestones (met, started, dropped, completed) followed by mutual ratings and safety reporting.",
    statusTag: "Accountability",
  },
];

export default function HomePage() {
  return (
    <>
      {/* 1. Cinematic 3D Highway Hero */}
      <HeroSection />

      {/* 2. Floating Interactive Ride-Search Widget */}
      <RideSearchWidget />

      {/* 3. Problem and Solution Storytelling */}
      <SectionContainer variant="light" className="pt-16 sm:pt-20">
        <ScrollReveal>
          <div className="grid items-end gap-8 lg:grid-cols-12">
            <div className="space-y-3 lg:col-span-7">
              <span className="font-mono text-xs font-medium uppercase tracking-wider text-[#1B5BE0]">
                Problem &amp; Solution
              </span>
              <h2 className="font-display text-3xl font-semibold tracking-[-0.025em] text-[#101828] sm:text-4xl">
                One Road. Multiple Destinations. Shared Costs.
              </h2>
              <p className="text-base leading-relaxed text-[#667085]">
                Existing metro-only carpool apps overlook intercity highways and
                smaller towns. {brandConfig.name} connects empty seats in
                private vehicles with travellers already moving along the same
                road.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
              <Link
                href="/route-matching"
                className="inline-flex items-center gap-2 rounded-lg bg-[#101828] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#1D2939]"
              >
                <span>See Route Matching</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/cost-sharing"
                className="inline-flex items-center gap-2 rounded-lg border border-[#E8ECF2] bg-white px-4 py-2.5 text-sm font-medium text-[#101828] hover:bg-[#F8F9FB]"
              >
                <span>Cost Calculator</span>
              </Link>
            </div>
          </div>
        </ScrollReveal>

        <GsapScrollBand className="mt-10 grid gap-6 md:grid-cols-3">
          {problems.map((problem) => {
            const Icon = problem.icon;
            return (
              <div
                key={problem.title}
                data-gsap-item
                className="rounded-2xl border border-[#E8ECF2] bg-white p-6"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E8ECF2] bg-[#F8F9FB] text-[#236BFE]">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 text-lg font-semibold tracking-[-0.015em] text-[#101828]">
                  {problem.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#667085]">
                  {problem.description}
                </p>
              </div>
            );
          })}
        </GsapScrollBand>
      </SectionContainer>

      {/* 4. Segment-Based Booking Visualization */}
      <SectionContainer variant="white">
        <ScrollReveal>
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-5">
              <span className="inline-flex items-center gap-1.5 font-mono text-xs font-medium uppercase tracking-wider text-[#1B5BE0]">
                <Split className="h-3.5 w-3.5" />
                Segment-Based Seat Architecture
              </span>
              <h2 className="font-display text-3xl font-semibold tracking-[-0.025em] text-[#101828] sm:text-4xl">
                One physical seat can serve two passengers on the same drive.
              </h2>
              <p className="text-base leading-relaxed text-[#667085]">
                Instead of locking a seat for the full origin-to-destination
                trip, availability is tracked road segment by road segment—so a
                seat vacated at Sihor immediately opens for another passenger
                continuing to Bhavnagar.
              </p>
            </div>

            <div className="rounded-2xl border border-[#E8ECF2] bg-[#F8F9FB] p-6 sm:p-8 lg:col-span-7">
              <div className="flex items-center justify-between text-xs font-mono text-[#667085]">
                <span>AHMEDABAD (0 KM)</span>
                <span>SIHOR (152 KM)</span>
                <span>BHAVNAGAR (174 KM)</span>
              </div>

              <div className="mt-4 space-y-3">
                <div>
                  <span className="mb-1.5 block text-xs font-semibold text-[#101828]">
                    Seat 1 — Reused at Sihor Handoff
                  </span>
                  <div className="grid grid-cols-12 gap-2 text-xs font-medium">
                    <div className="col-span-8 rounded-xl bg-[#1B5BE0] px-3.5 py-3 text-white">
                      Passenger A: Ahmedabad → Sihor
                    </div>
                    <div className="col-span-4 rounded-xl bg-[#117A4F] px-3.5 py-3 text-white">
                      Passenger B: Sihor → Bhavnagar
                    </div>
                  </div>
                </div>

                <div>
                  <span className="mb-1.5 block text-xs font-semibold text-[#101828]">
                    Seats 2 &amp; 3 — Open Across Any Segment
                  </span>
                  <div className="rounded-xl border border-dashed border-[#CFD7E3] bg-white px-4 py-3 text-xs text-[#667085]">
                    Available for full-corridor or intermediate village pickups
                    (e.g., Dholera → Sihor)
                  </div>
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </SectionContainer>

      {/* 5. Interactive Gujarat Route Map */}
      <SectionContainer id="route-demo" variant="navy">
        <div className="mb-10 max-w-2xl space-y-3">
          <span className="font-mono text-xs font-medium uppercase tracking-wider text-[#72C8FF]">
            Interactive Gujarat Route Map · Segment Engine
          </span>
          <h2 className="font-display text-3xl font-semibold tracking-[-0.025em] text-white sm:text-4xl">
            Test every stop, handoff, and overlap edge case live.
          </h2>
          <p className="text-base text-white/75">
            Step through Ahmedabad → Dholera → Sihor → Bhavnagar and test how
            atomic segment locking handles concurrent or sold-out requests.
          </p>
        </div>

        <InteractiveRouteMap />
      </SectionContainer>

      {/* 6. Three Travel Categories */}
      <SectionContainer variant="light">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl space-y-2">
            <span className="font-mono text-xs font-medium uppercase tracking-wider text-[#1B5BE0]">
              Three Travel Categories · One Matching Engine
            </span>
            <h2 className="font-display text-3xl font-semibold tracking-[-0.025em] text-[#101828] sm:text-4xl">
              Built for highways, daily commutes, and short local trips.
            </h2>
          </div>
          <Link
            href="/travel"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#1B5BE0] hover:underline"
          >
            <span>Explore travel &amp; airport corridors</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <GsapScrollBand className="grid gap-6 md:grid-cols-3">
          {travelCategories.map((cat) => {
            const Icon = cat.icon;
            return (
              <div
                key={cat.title}
                data-gsap-item
                className="rounded-2xl border border-[#E8ECF2] bg-white p-6"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#236BFE]/10 text-[#236BFE]">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="rounded-full border border-[#E8ECF2] bg-[#F8F9FB] px-2.5 py-0.5 font-mono text-[11px] text-[#475467]">
                    {cat.badge}
                  </span>
                </div>
                <h3 className="mt-4 text-lg font-semibold text-[#101828]">
                  {cat.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#667085]">
                  {cat.description}
                </p>
              </div>
            );
          })}
        </GsapScrollBand>
      </SectionContainer>

      {/* 7. Four-Step Driver / Passenger Journey */}
      <SectionContainer variant="white">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl space-y-2">
            <span className="font-mono text-xs font-medium uppercase tracking-wider text-[#1B5BE0]">
              How It Works
            </span>
            <h2 className="font-display text-3xl font-semibold tracking-[-0.025em] text-[#101828] sm:text-4xl">
              Four clear steps from open seat to shared road.
            </h2>
          </div>
          <Link
            href="/how-it-works"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#1B5BE0] hover:underline"
          >
            <span>Full 9-step &amp; 10-step workflows</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <GsapScrollBand>
          <HowItWorksSteps />
        </GsapScrollBand>
      </SectionContainer>

      {/* 8. Driver and Passenger Showcase */}
      <SectionContainer variant="light">
        <InteractiveTabs
          tabs={[
            {
              id: "drivers",
              label: "For Drivers & Hosts",
              badge: "5 Core Controls",
              content: <DriverFeatureSection />,
            },
            {
              id: "passengers",
              label: "For Passengers",
              badge: "6 Core Tools",
              content: <PassengerFeatureSection />,
            },
          ]}
        />
      </SectionContainer>

      {/* 9. Trust and Safety */}
      <SectionContainer variant="white">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl space-y-2">
            <span className="font-mono text-xs font-medium uppercase tracking-wider text-[#117A4F]">
              Trust &amp; Verification Architecture
            </span>
            <h2 className="font-display text-3xl font-semibold tracking-[-0.025em] text-[#101828] sm:text-4xl">
              Built around verified identities, RC records, and minimal data.
            </h2>
            <p className="text-base text-[#667085]">
              Production specification designed for launch. Live DigiLocker and
              payout integrations activate once company registration and
              approvals are completed.
            </p>
          </div>
          <Link
            href="/safety"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#1B5BE0] hover:underline"
          >
            <span>Read full safety architecture</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <GsapScrollBand className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {safetyItems.map((item) => (
            <SafetyFeatureCard key={item.title} {...item} />
          ))}
        </GsapScrollBand>
      </SectionContainer>

      {/* 10. 3D Mobile Application Showcase */}
      <SectionContainer variant="light">
        <MobileAppShowcase />
      </SectionContainer>

      {/* 11. FAQ + Early-Access CTA */}
      <SectionContainer variant="white">
        <div className="mx-auto mb-16 max-w-3xl space-y-6">
          <div className="space-y-2 text-center">
            <span className="font-mono text-xs font-medium uppercase tracking-wider text-[#1B5BE0]">
              Clarity &amp; Transparency
            </span>
            <h2 className="font-display text-2xl font-semibold tracking-[-0.02em] text-[#101828] sm:text-3xl">
              Frequently Asked Questions
            </h2>
          </div>
          <FaqAccordion items={homeFaqs} />
        </div>

        <FinalCtaBanner />
      </SectionContainer>
    </>
  );
}
