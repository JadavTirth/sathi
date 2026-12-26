"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Calendar,
  Check,
  Clock,
  FileCheck2,
  MapPin,
  ShieldCheck,
  UserCheck,
  X,
} from "lucide-react";
import { PageContainer } from "@/components/layout/PageContainer";
import { AppDownloadModal } from "@/components/common/AppDownloadModal";
import { ScrollReveal } from "@/components/interactions/ScrollReveal";
import { cn } from "@/lib/utils";

function BikeHeroVisual() {
  return (
    <div className="overflow-hidden rounded-2xl bg-[#F6F6F6] p-4 sm:p-6">
      <div className="relative overflow-hidden rounded-xl border border-[#E8ECF2] bg-white">
        <svg
          viewBox="0 0 640 380"
          fill="none"
          className="h-auto w-full"
          aria-label="Illustration of a bike rider parked beside an open morning highway ahead of a shared local ride"
        >
          {/* Soft morning sky and distant hills */}
          <rect width="640" height="380" fill="#EAF2FF" />
          <circle cx="510" cy="86" r="42" fill="#F5B800" opacity="0.22" />
          <circle cx="510" cy="86" r="24" fill="#F5B800" opacity="0.4" />
          <path
            d="M0 245 Q150 185 320 225 T640 205 L640 380 L0 380 Z"
            fill="#D4E3FA"
          />
          <path
            d="M0 272 Q210 232 420 264 T640 250 L640 380 L0 380 Z"
            fill="#0B1330"
          />
          {/* Clean highway dashes */}
          <path
            d="M0 326 Q240 296 640 318"
            stroke="#FFFFFF"
            strokeWidth="3.5"
            strokeDasharray="18 16"
            opacity="0.72"
          />
          {/* Stylized motorcycle & confident rider silhouette waiting roadside */}
          <g transform="translate(132, 134)">
            {/* Rear wheel */}
            <circle cx="54" cy="148" r="32" fill="#101828" />
            <circle cx="54" cy="148" r="18" fill="#E8ECF2" />
            <circle cx="54" cy="148" r="6" fill="#101828" />
            {/* Front wheel */}
            <circle cx="212" cy="148" r="32" fill="#101828" />
            <circle cx="212" cy="148" r="18" fill="#E8ECF2" />
            <circle cx="212" cy="148" r="6" fill="#101828" />
            {/* Chassis & forks */}
            <path
              d="M54 148 L112 108 L168 106 L212 148"
              stroke="#101828"
              strokeWidth="9"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M168 106 L186 74 L208 72"
              stroke="#101828"
              strokeWidth="7"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Fuel tank & bike body accent */}
            <path
              d="M108 102 C122 82, 162 82, 174 102 Z"
              fill="#236BFE"
            />
            <rect x="64" y="102" width="52" height="12" rx="6" fill="#101828" />
            {/* Rider standing / leaning calmly by the bike */}
            <circle cx="136" cy="22" r="16" fill="#101828" />
            <rect x="126" y="15" width="22" height="9" rx="4.5" fill="#72C8FF" />
            <path
              d="M118 42 L152 44 L156 96 L112 96 Z"
              fill="#236BFE"
            />
            <path
              d="M118 94 L94 144 M144 94 L160 144"
              stroke="#101828"
              strokeWidth="12"
              strokeLinecap="round"
            />
          </g>
        </svg>

        {/* Grounded route badge overlay */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#E8ECF2] bg-white px-4 py-3 text-xs">
          <div className="flex items-center gap-2 text-[#101828]">
            <MapPin className="h-3.5 w-3.5 text-[#236BFE]" />
            <span className="font-medium">
              College Rd → Ghogha Circle · 14 km (Local example)
            </span>
          </div>
          <span className="rounded-full bg-[#EAF2FF] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#236BFE]">
            Planned · Up to 50 km
          </span>
        </div>
      </div>
    </div>
  );
}

function StepOneVisual() {
  return (
    <div className="rounded-2xl bg-[#F6F6F6] p-5 sm:p-7">
      <div className="w-full overflow-hidden rounded-xl border border-[#E8ECF2] bg-white p-4 shadow-xs sm:aspect-[16/10] sm:p-5">
        <div className="flex items-center justify-between border-b border-[#E8ECF2] pb-3">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#101828] text-xs font-semibold text-white">
              RK
            </span>
            <div>
              <p className="text-sm font-semibold text-[#101828]">
                Rider Verification Checklist
              </p>
              <p className="text-[11px] text-[#667085]">
                Completed once via DigiLocker (Planned)
              </p>
            </div>
          </div>
          <ShieldCheck className="h-4 w-4 text-[#16A36A]" />
        </div>

        <div className="mt-4 space-y-2.5">
          {[
            { label: "Aadhaar Identity Check", note: "Minimum verification fields" },
            { label: "Two-Wheeler Driving Licence", note: "Active validity checked" },
            { label: "Bike RC Document", note: "Linked to registered rider" },
          ].map((doc) => (
            <div
              key={doc.label}
              className="flex items-center justify-between rounded-lg bg-[#F8F9FB] px-3.5 py-2.5"
            >
              <div className="flex items-center gap-2.5">
                <FileCheck2 className="h-4 w-4 text-[#236BFE]" />
                <div>
                  <p className="text-xs font-semibold text-[#101828]">
                    {doc.label}
                  </p>
                  <p className="text-[11px] text-[#667085]">{doc.note}</p>
                </div>
              </div>
              <span className="rounded-full bg-[#16A36A]/15 px-2.5 py-0.5 text-[11px] font-medium text-[#16A36A]">
                Ready
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function StepTwoVisual() {
  return (
    <div className="rounded-2xl bg-[#F6F6F6] p-5 sm:p-7">
      <div className="w-full overflow-hidden rounded-xl border border-[#E8ECF2] bg-white p-4 shadow-xs sm:aspect-[16/10] sm:p-5">
        <div className="mb-3 flex items-center justify-between">
          <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-[#667085]">
            Post Local Bike Ride
          </span>
          <span className="rounded-full bg-[#F6F6F6] px-2.5 py-0.5 text-[11px] font-medium text-[#101828]">
            Max 50 km (Configurable)
          </span>
        </div>

        <div className="relative space-y-2">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-5 left-[17px] top-5 z-10 w-px bg-[#101828]"
          />
          <div className="relative rounded-lg bg-[#F6F6F6] px-3 py-2 pl-9">
            <span
              aria-hidden="true"
              className="absolute left-3.5 top-1/2 h-2 w-2 -translate-y-1/2 rounded-full bg-[#101828]"
            />
            <p className="text-[10px] uppercase tracking-wide text-[#667085]">
              Start
            </p>
            <p className="text-xs font-semibold text-[#101828]">
              Nilambagh Circle, Bhavnagar
            </p>
          </div>
          <div className="relative rounded-lg bg-[#F6F6F6] px-3 py-2 pl-9">
            <span
              aria-hidden="true"
              className="absolute left-3.5 top-1/2 h-2 w-2 -translate-y-1/2 bg-[#101828]"
            />
            <p className="text-[10px] uppercase tracking-wide text-[#667085]">
              Destination
            </p>
            <p className="text-xs font-semibold text-[#101828]">
              Sihor Town Junction (22 km)
            </p>
          </div>
        </div>

        <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
          <div className="flex items-center gap-2 rounded-lg border border-[#E8ECF2] px-3 py-2 text-[#101828]">
            <Calendar className="h-3.5 w-3.5 text-[#236BFE]" />
            <span className="font-medium">Mon · Morning</span>
          </div>
          <div className="flex items-center gap-2 rounded-lg border border-[#E8ECF2] px-3 py-2 text-[#101828]">
            <Clock className="h-3.5 w-3.5 text-[#236BFE]" />
            <span className="font-medium">08:45 AM</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function StepThreeVisual() {
  const [selectedRoad, setSelectedRoad] = useState<"highway" | "bypass">(
    "highway"
  );

  return (
    <div className="rounded-2xl bg-[#F6F6F6] p-5 sm:p-7">
      <div className="w-full overflow-hidden rounded-xl border border-[#E8ECF2] bg-white p-4 shadow-xs sm:aspect-[16/10] sm:p-5">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-[#667085]">
            Route &amp; Pillion Settings
          </span>
          <span className="rounded-full bg-[#EAF2FF] px-2.5 py-0.5 text-[11px] font-semibold text-[#236BFE]">
            1 Pillion Seat
          </span>
        </div>

        <div className="mt-3.5 grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={() => setSelectedRoad("highway")}
            className={cn(
              "rounded-lg border px-3 py-2.5 text-left text-xs transition-colors",
              selectedRoad === "highway"
                ? "border-[#101828] bg-[#101828] text-white"
                : "border-[#E8ECF2] bg-[#F8F9FB] text-[#101828] hover:bg-[#EFEFEF]"
            )}
          >
            <p className="font-semibold">Main Highway Road</p>
            <p
              className={cn(
                "mt-0.5 text-[11px]",
                selectedRoad === "highway" ? "text-[#D5D9EA]" : "text-[#667085]"
              )}
            >
              22 km · Direct stops
            </p>
          </button>

          <button
            type="button"
            onClick={() => setSelectedRoad("bypass")}
            className={cn(
              "rounded-lg border px-3 py-2.5 text-left text-xs transition-colors",
              selectedRoad === "bypass"
                ? "border-[#101828] bg-[#101828] text-white"
                : "border-[#E8ECF2] bg-[#F8F9FB] text-[#101828] hover:bg-[#EFEFEF]"
            )}
          >
            <p className="font-semibold">University Bypass</p>
            <p
              className={cn(
                "mt-0.5 text-[11px]",
                selectedRoad === "bypass" ? "text-[#D5D9EA]" : "text-[#667085]"
              )}
            >
              25 km · Campus belt
            </p>
          </button>
        </div>

        <div className="mt-3.5 flex items-center justify-between rounded-lg bg-[#F8F9FB] px-3.5 py-2.5 text-xs">
          <span className="text-[#333333]">Distance-based fuel share</span>
          <span className="font-semibold text-[#101828]">
            {selectedRoad === "highway" ? "22 km share (Preview)" : "25 km share (Preview)"}
          </span>
        </div>
      </div>
    </div>
  );
}

function StepFourVisual() {
  const [requestState, setRequestState] = useState<"pending" | "accepted" | "declined">(
    "pending"
  );

  return (
    <div className="rounded-2xl bg-[#F6F6F6] p-5 sm:p-7">
      <div className="w-full overflow-hidden rounded-xl border border-[#E8ECF2] bg-white p-4 shadow-xs sm:aspect-[16/10] sm:p-5">
        <div className="flex items-center justify-between border-b border-[#E8ECF2] pb-3">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#EAF2FF] text-[#236BFE]">
              <UserCheck className="h-4 w-4" />
            </span>
            <div>
              <p className="text-sm font-semibold text-[#101828]">
                Aarav P. · Verified Profile
              </p>
              <p className="text-[11px] text-[#667085]">
                Joins at Waghawadi Rd → Drops at Chitra
              </p>
            </div>
          </div>
          <span className="rounded-full bg-[#F6F6F6] px-2.5 py-0.5 font-mono text-[11px] text-[#333333]">
            Demo request
          </span>
        </div>

        <p className="mt-3 text-xs leading-relaxed text-[#667085]">
          Same direction along your planned morning route. No detour needed.
        </p>

        <div className="mt-4 flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setRequestState("accepted")}
            className={cn(
              "inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold transition-colors",
              requestState === "accepted"
                ? "bg-[#16A36A] text-white"
                : "bg-[#101828] text-white hover:bg-black"
            )}
          >
            <Check className="h-3.5 w-3.5" />
            <span>
              {requestState === "accepted" ? "Request Confirmed (Demo)" : "Confirm Request"}
            </span>
          </button>
          <button
            type="button"
            onClick={() => setRequestState("declined")}
            aria-label="Decline demo request"
            className={cn(
              "inline-flex items-center justify-center gap-1 rounded-lg border px-3 py-2 text-xs font-medium transition-colors",
              requestState === "declined"
                ? "border-[#101828] bg-[#F6F6F6] text-[#101828]"
                : "border-[#E8ECF2] bg-white text-[#667085] hover:text-[#101828]"
            )}
          >
            <X className="h-3.5 w-3.5" />
            <span>{requestState === "declined" ? "Skipped" : "Pass"}</span>
          </button>
        </div>
      </div>
    </div>
  );
}

function StepFiveVisual() {
  return (
    <div className="rounded-2xl bg-[#F6F6F6] p-5 sm:p-7">
      <div className="aspect-[16/10] w-full overflow-hidden rounded-xl border border-[#E8ECF2] bg-white shadow-xs">
        <svg
          viewBox="0 0 480 300"
          fill="none"
          className="h-full w-full"
          aria-label="Illustration of driver and pillion passenger meeting at pickup landmark and riding together"
        >
          <rect width="480" height="300" fill="#F8F9FB" />
          {/* Trees & road */}
          <rect x="0" y="196" width="480" height="104" fill="#101828" />
          <line
            x1="20"
            y1="248"
            x2="460"
            y2="248"
            stroke="#FFFFFF"
            strokeWidth="3"
            strokeDasharray="16 14"
            opacity="0.7"
          />
          {/* Pickup marker */}
          <circle cx="88" cy="144" r="14" fill="#236BFE" opacity="0.16" />
          <circle cx="88" cy="144" r="6" fill="#236BFE" />
          <rect x="44" y="160" width="88" height="22" rx="11" fill="#FFFFFF" stroke="#E8ECF2" />
          <rect x="58" y="168" width="60" height="6" rx="3" fill="#101828" />
          {/* Drop-off marker */}
          <circle cx="394" cy="144" r="14" fill="#16A36A" opacity="0.16" />
          <circle cx="394" cy="144" r="6" fill="#16A36A" />
          <rect x="350" y="160" width="88" height="22" rx="11" fill="#FFFFFF" stroke="#E8ECF2" />
          <rect x="364" y="168" width="60" height="6" rx="3" fill="#101828" />

          {/* Two helmeted riders on motorcycle */}
          <g transform="translate(176, 118)">
            <circle cx="28" cy="86" r="21" fill="#101828" stroke="#FFFFFF" strokeWidth="3" />
            <circle cx="110" cy="86" r="21" fill="#101828" stroke="#FFFFFF" strokeWidth="3" />
            <path
              d="M28 86 L62 60 L92 60 L110 86"
              stroke="#FFFFFF"
              strokeWidth="5"
              strokeLinecap="round"
            />
            <path d="M56 54 C68 42, 92 42, 100 54 Z" fill="#236BFE" />
            {/* Driver */}
            <circle cx="78" cy="18" r="10" fill="#236BFE" />
            <path d="M68 30 L88 32 L90 58 L64 58 Z" fill="#101828" />
            {/* Pillion */}
            <circle cx="52" cy="20" r="9.5" fill="#F5B800" />
            <path d="M43 32 L61 32 L63 56 L41 56 Z" fill="#333333" />
          </g>
        </svg>
      </div>
    </div>
  );
}

const bikeDriverSteps = [
  {
    number: "01",
    title: "Get Started",
    description:
      "Create your profile and verify your identity, driving licence and bike documents.",
    note: "One-time document verification through DigiLocker keeps rides straightforward for both you and your passenger.",
    visual: <StepOneVisual />,
  },
  {
    number: "02",
    title: "Post Your Ride",
    description:
      "Enter your starting point, destination, travel date and departure time.",
    note: "Built for everyday trips and local routes up to 50 km (configurable)—whether it is your morning commute or an errand across town.",
    visual: <StepTwoVisual />,
  },
  {
    number: "03",
    title: "Set Your Ride Details",
    description:
      "Choose your route, available passenger seat and cost-sharing details.",
    note: "Pick the exact road you want to ride, confirm your pillion seat availability, and see the distance-linked fuel split.",
    visual: <StepThreeVisual />,
  },
  {
    number: "04",
    title: "Connect With Passengers",
    description:
      "Find passengers travelling your way. Review their details and confirm booking requests.",
    note: "Approve someone heading along the same road and pickup stop—you stay in control of who shares the ride.",
    visual: <StepFourVisual />,
  },
  {
    number: "05",
    title: "Meet & Ride Together",
    description:
      "Meet your passenger at the agreed pickup point and complete your shared journey.",
    note: "Start at the agreed landmark, ride with both helmets on, and part ways wherever your routes diverge.",
    visual: <StepFiveVisual />,
  },
] as const;

export function BikeDriverHowItWorksSection() {
  const [appModalOpen, setAppModalOpen] = useState(false);

  return (
    <section
      id="bike-driver-how-it-works"
      className="border-t border-[#E8ECF2] bg-white py-16 text-[#101828] sm:py-24"
    >
      <PageContainer>
        {/* 01. Hero Section */}
        <ScrollReveal>
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="space-y-5 lg:col-span-5">
              <span className="inline-flex items-center rounded-full bg-[#EAF2FF] px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#236BFE]">
                Upcoming Bike Hosting · Up to 50 km
              </span>
              <h2 className="font-display text-3xl font-semibold leading-[1.08] tracking-[-0.03em] text-[#101828] sm:text-4xl lg:text-[46px]">
                Your Bike. Your Route. Shared Journey.
              </h2>
              <p className="text-base leading-relaxed text-[#333333]">
                Already heading somewhere? Share your bike ride with someone
                travelling along the same route and split your travel expenses.
              </p>
              <p className="text-xs leading-relaxed text-[#667085]">
                Planned after our car-first rollout: bike rides are designed for
                short routes up to 50 km (configurable) and are not live yet.
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-1">
                <button
                  type="button"
                  onClick={() => setAppModalOpen(true)}
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-[#101828] px-6 text-sm font-semibold text-white transition-colors hover:bg-black focus:outline-none focus-visible:ring-2 focus-visible:ring-[#101828]"
                >
                  <span>Start Sharing Your Ride</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
                <Link
                  href="/cost-sharing"
                  className="text-sm font-medium text-[#101828] underline decoration-[#CBCBCB] underline-offset-4 hover:decoration-[#101828]"
                >
                  See fuel-split formula
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7">
              <BikeHeroVisual />
            </div>
          </div>
        </ScrollReveal>

        {/* 02. A Simple Guide Heading */}
        <ScrollReveal className="mt-20 border-t border-[#E8ECF2] pt-16 sm:mt-24 sm:pt-20">
          <div className="max-w-2xl space-y-3">
            <h2 className="font-display text-3xl font-semibold tracking-[-0.025em] text-[#101828] sm:text-4xl">
              A Simple Guide for Bike Drivers
            </h2>
            <p className="text-base leading-relaxed text-[#333333] sm:text-lg">
              From posting your ride to meeting your passenger, here&apos;s how
              Sathi makes sharing your bike journey simple.
            </p>
          </div>
        </ScrollReveal>

        {/* 03. Five Numbered Steps (Alternating desktop, visual above text on mobile) */}
        <div className="mt-14 space-y-16 sm:mt-16 lg:space-y-24">
          {bikeDriverSteps.map((step, index) => {
            const imageOnLeftDesktop = index % 2 === 0;

            return (
              <ScrollReveal key={step.number}>
                <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-14">
                  {/* Visual: Always first on mobile (order-1), alternates on lg */}
                  <div
                    className={cn(
                      "order-1 lg:col-span-6",
                      imageOnLeftDesktop ? "lg:order-1" : "lg:order-2"
                    )}
                  >
                    {step.visual}
                  </div>

                  {/* Text: Always second on mobile (order-2), alternates on lg */}
                  <div
                    className={cn(
                      "order-2 space-y-3 lg:col-span-6",
                      imageOnLeftDesktop ? "lg:order-2" : "lg:order-1"
                    )}
                  >
                    <span className="font-mono text-sm font-semibold tracking-wider text-[#236BFE]">
                      {step.number}
                    </span>
                    <h3 className="font-display text-2xl font-semibold tracking-[-0.02em] text-[#101828] sm:text-3xl">
                      {step.title}
                    </h3>
                    <p className="text-base leading-relaxed text-[#101828]">
                      {step.description}
                    </p>
                    <p className="text-sm leading-relaxed text-[#667085]">
                      {step.note}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>

        {/* 04. Closing Section */}
        <ScrollReveal className="mt-20 sm:mt-24">
          <div className="overflow-hidden rounded-2xl border border-[#E8ECF2] bg-[#F8F9FB]">
            <div className="grid items-center gap-8 lg:grid-cols-12">
              <div className="space-y-4 p-7 sm:p-10 lg:col-span-6">
                <span className="font-mono text-xs font-medium uppercase tracking-wider text-[#236BFE]">
                  Pre-Launch · Early Access
                </span>
                <h2 className="font-display text-3xl font-semibold tracking-[-0.025em] text-[#101828] sm:text-4xl">
                  Make Every Ride Count.
                </h2>
                <p className="text-base leading-relaxed text-[#333333]">
                  Your journey becomes better when someone travels the same way.
                </p>
                <p className="text-xs leading-relaxed text-[#667085]">
                  Cars launch first; two-wheeler route sharing (up to 50 km)
                  follows once confirmed for your city.
                </p>
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => setAppModalOpen(true)}
                    className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-[#236BFE] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#1B5BE0] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#236BFE]"
                  >
                    <span>Post Your First Ride</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="lg:col-span-6">
                <svg
                  viewBox="0 0 560 320"
                  fill="none"
                  className="h-full w-full"
                  aria-label="Early morning bike ride along a clean open highway"
                >
                  <rect width="560" height="320" fill="#EAF2FF" />
                  <circle cx="430" cy="74" r="34" fill="#F5B800" opacity="0.32" />
                  <path
                    d="M0 198 Q140 164 290 192 T560 176 L560 320 L0 320 Z"
                    fill="#D4E3FA"
                  />
                  <path
                    d="M0 226 Q210 202 560 224 L560 320 L0 320 Z"
                    fill="#0B1330"
                  />
                  <path
                    d="M0 272 Q210 250 560 270"
                    stroke="#FFFFFF"
                    strokeWidth="3"
                    strokeDasharray="16 14"
                    opacity="0.7"
                  />
                  <g transform="translate(198, 146)">
                    <circle cx="24" cy="78" r="19" fill="#101828" stroke="#FFFFFF" strokeWidth="3" />
                    <circle cx="96" cy="78" r="19" fill="#101828" stroke="#FFFFFF" strokeWidth="3" />
                    <path
                      d="M24 78 L54 54 L82 54 L96 78"
                      stroke="#72C8FF"
                      strokeWidth="4.5"
                      strokeLinecap="round"
                    />
                    <path d="M50 50 C60 40, 82 40, 88 50 Z" fill="#236BFE" />
                    <circle cx="68" cy="20" r="9.5" fill="#F5B800" />
                    <path d="M59 31 L77 32 L79 54 L56 54 Z" fill="#FFFFFF" />
                  </g>
                </svg>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </PageContainer>

      <AppDownloadModal
        open={appModalOpen}
        onClose={() => setAppModalOpen(false)}
      />
    </section>
  );
}
