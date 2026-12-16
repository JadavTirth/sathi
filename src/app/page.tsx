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
} from "lucide-react";
import { brandConfig, buildPageMetadata } from "@/config/brand";
import { homeFaqs } from "@/data/platform";
import { HeroSection } from "@/components/hero/HeroSection";
import { SectionContainer } from "@/components/layout/SectionContainer";
import { GsapScrollBand } from "@/components/animations/GsapScrollBand";
import { ScrollReveal } from "@/components/interactions/ScrollReveal";
import { HowItWorksSteps } from "@/components/features/HowItWorksSteps";
import { InteractiveRouteMap } from "@/components/routes/InteractiveRouteMap";
import { DriverFeatureSection } from "@/components/features/DriverFeatureSection";
import { PassengerFeatureSection } from "@/components/features/PassengerFeatureSection";
import { SafetyFeatureCard } from "@/components/safety/SafetyFeatureCard";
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
      {/* B. Hero Section */}
      <HeroSection />

      {/* C. Problem Section */}
      <SectionContainer variant="white">
        <ScrollReveal>
          <div className="max-w-2xl space-y-3">
            <span className="font-mono text-xs font-medium uppercase tracking-wider text-[#236BFE]">
              The Problem
            </span>
            <h2 className="text-3xl font-semibold tracking-[-0.025em] text-[#101828] sm:text-4xl">
              Millions of kilometres driven. Mostly empty seats.
            </h2>
            <p className="text-base text-[#667085]">
              Existing city-only ride apps overlook intercity highways, regional
              commuters, and small towns along the road.
            </p>
          </div>
        </ScrollReveal>

        <GsapScrollBand className="mt-10 grid gap-6 md:grid-cols-3">
          {problems.map((problem) => {
            const Icon = problem.icon;
            return (
              <div
                key={problem.title}
                data-gsap-item
                className="rounded-2xl border border-[#E8ECF2] bg-[#F8F9FB] p-6"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white border border-[#E8ECF2] text-[#236BFE]">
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

      {/* D. Solution Section */}
      <SectionContainer variant="light">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <ScrollReveal className="space-y-4 lg:col-span-6">
            <span className="font-mono text-xs font-medium uppercase tracking-wider text-[#236BFE]">
              The Solution
            </span>
            <h2 className="text-3xl font-semibold tracking-[-0.025em] text-[#101828] sm:text-4xl">
              One Road. Multiple Destinations. Shared Costs.
            </h2>
            <p className="text-base leading-relaxed text-[#667085]">
              Instead of treating a trip as a single locked origin-to-destination
              ticket, {brandConfig.name} models every seat across road segments.
              Passengers can board and alight anywhere along the host&apos;s
              route—whether for an intercity highway trip, a daily office
              commute, or a local ride across town.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/route-matching"
                className="inline-flex items-center gap-2 rounded-lg bg-[#101828] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#1D2939]"
              >
                <span>See Smart Route Matching</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/cost-sharing"
                className="inline-flex items-center gap-2 rounded-lg border border-[#E8ECF2] bg-white px-4 py-2.5 text-sm font-medium text-[#101828] hover:bg-[#F8F9FB]"
              >
                <span>Open Cost-Sharing Calculator</span>
              </Link>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.1} className="lg:col-span-6">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-[#E8ECF2] bg-white p-6">
                <p className="font-mono text-xs uppercase tracking-wider text-[#236BFE]">
                  Three Trip Types
                </p>
                <p className="mt-2 text-lg font-semibold text-[#101828]">
                  One Matching Engine
                </p>
                <p className="mt-2 text-sm text-[#667085]">
                  Intercity highways, daily office commutes with weekly
                  schedules, and short local trips across town.
                </p>
              </div>
              <div className="rounded-2xl border border-[#E8ECF2] bg-white p-6">
                <p className="font-mono text-xs uppercase tracking-wider text-[#16A36A]">
                  Vehicle Rules
                </p>
                <p className="mt-2 text-lg font-semibold text-[#101828]">
                  Car &amp; Bike Flexibility
                </p>
                <p className="mt-2 text-sm text-[#667085]">
                  Short trips (initial 50 km threshold) support car or bike;
                  longer regional journeys are car only.
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </SectionContainer>

      {/* E. How It Works */}
      <SectionContainer variant="white">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl space-y-2">
            <span className="font-mono text-xs font-medium uppercase tracking-wider text-[#236BFE]">
              How It Works
            </span>
            <h2 className="text-3xl font-semibold tracking-[-0.025em] text-[#101828] sm:text-4xl">
              Four clear steps from open seat to shared road.
            </h2>
          </div>
          <Link
            href="/how-it-works"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#236BFE] hover:underline"
          >
            <span>Detailed driver &amp; passenger timelines</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <GsapScrollBand>
          <HowItWorksSteps />
        </GsapScrollBand>
      </SectionContainer>

      {/* F. Interactive Route Demonstration */}
      <SectionContainer id="route-demo" variant="navy">
        <div className="mb-10 max-w-2xl space-y-3">
          <span className="font-mono text-xs font-medium uppercase tracking-wider text-[#72C8FF]">
            Core Differentiator · Segment-Based Booking
          </span>
          <h2 className="text-3xl font-semibold tracking-[-0.025em] text-white sm:text-4xl">
            One seat can serve multiple passengers along the same highway.
          </h2>
          <p className="text-base text-white/75">
            Step through our illustrative Gujarat corridor below to see how
            Passenger A and Passenger B share Seat 1 across different segments
            without causing a detour.
          </p>
        </div>

        <InteractiveRouteMap />
      </SectionContainer>

      {/* G. Driver and Passenger Features */}
      <SectionContainer variant="light">
        <GsapScrollBand className="space-y-20">
          <DriverFeatureSection />
          <div className="border-t border-[#E8ECF2] pt-16">
            <PassengerFeatureSection />
          </div>
        </GsapScrollBand>
      </SectionContainer>

      {/* H. Safety and Trust */}
      <SectionContainer variant="white">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl space-y-2">
            <span className="font-mono text-xs font-medium uppercase tracking-wider text-[#16A36A]">
              Trust &amp; Verification Architecture
            </span>
            <h2 className="text-3xl font-semibold tracking-[-0.025em] text-[#101828] sm:text-4xl">
              Built around verified identities, RC records, and minimal data.
            </h2>
            <p className="text-base text-[#667085]">
              Below is the verification and safety specification designed for
              public launch. Live DigiLocker and payout integrations activate
              only once company registration and API approvals are completed.
            </p>
          </div>
          <Link
            href="/safety"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#236BFE] hover:underline"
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

      {/* FAQ + I. Final CTA */}
      <SectionContainer variant="light">
        <div className="mx-auto mb-16 max-w-3xl space-y-6">
          <div className="space-y-2 text-center">
            <span className="font-mono text-xs font-medium uppercase tracking-wider text-[#236BFE]">
              Clarity &amp; Transparency
            </span>
            <h2 className="text-2xl font-semibold tracking-[-0.02em] text-[#101828] sm:text-3xl">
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
