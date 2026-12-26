"use client";

import { useState } from "react";
import {
  BellRing,
  CarFront,
  ChevronDown,
  ChevronUp,
  Eye,
  Flag,
  Info,
  KeyRound,
  LocateFixed,
  Lock,
  ShieldCheck,
  UserCheck,
} from "lucide-react";
import { safetyVerificationMatrix } from "@/data/platform";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { cn } from "@/lib/utils";

type SafetyTab = "overview" | "passengers" | "drivers";

function HeroStaggeredVisual() {
  return (
    <div className="relative mx-auto grid max-w-[460px] grid-cols-12 items-center gap-3 py-2">
      {/* Left tilted/offset frame */}
      <div className="col-span-5 translate-y-4">
        <div className="rounded-xl bg-[#F5B800] p-0 pb-1.5 pr-1.5 shadow-sm">
          <svg
            viewBox="0 0 180 200"
            fill="none"
            className="block h-auto w-full rounded-xl bg-[#F4F6FA]"
            aria-label="Driver verified with RC card"
          >
            <rect width="180" height="200" rx="12" fill="#EAF2FF" />
            <circle cx="90" cy="72" r="28" fill="#101828" />
            <path d="M54 148 C56 112, 124 112, 126 148" fill="#236BFE" />
            <rect x="26" y="148" width="128" height="32" rx="8" fill="#FFFFFF" />
            <circle cx="46" cy="164" r="6" fill="#16A36A" />
            <rect x="60" y="160" width="76" height="8" rx="4" fill="#101828" />
          </svg>
        </div>
      </div>

      {/* Center taller frame */}
      <div className="col-span-4 -translate-y-4">
        <div className="rounded-xl bg-[#F5B800] p-0 pb-1.5 pr-1.5 shadow-sm">
          <svg
            viewBox="0 0 160 220"
            fill="none"
            className="block h-auto w-full rounded-xl bg-[#FFFFFF]"
            aria-label="Passenger inspecting host profile"
          >
            <rect width="160" height="220" rx="12" fill="#F8F9FB" />
            <circle cx="80" cy="64" r="24" fill="#101828" />
            <path d="M48 134 C50 102, 110 102, 112 134" fill="#16A36A" />
            <rect x="24" y="142" width="112" height="54" rx="10" fill="#FFFFFF" stroke="#E8ECF2" />
            <rect x="38" y="156" width="60" height="8" rx="4" fill="#101828" />
            <rect x="38" y="172" width="84" height="7" rx="3.5" fill="#72C8FF" />
          </svg>
        </div>
      </div>

      {/* Right bottom frame */}
      <div className="col-span-3 translate-y-8">
        <div className="rounded-xl bg-[#F5B800] p-0 pb-1.5 pr-1.5 shadow-sm">
          <svg
            viewBox="0 0 140 175"
            fill="none"
            className="block h-auto w-full rounded-xl bg-[#FFFFFF]"
            aria-label="Shared car journey along highway"
          >
            <rect width="140" height="175" rx="12" fill="#0B1330" />
            <line x1="16" y1="142" x2="124" y2="142" stroke="#FFFFFF" strokeWidth="2.5" strokeDasharray="8 6" opacity="0.7" />
            <rect x="26" y="88" width="88" height="28" rx="8" fill="#236BFE" />
            <path d="M40 88 L50 70 L90 70 L100 88 Z" fill="#72C8FF" />
            <circle cx="48" cy="116" r="10" fill="#101828" stroke="#FFFFFF" strokeWidth="2" />
            <circle cx="92" cy="116" r="10" fill="#101828" stroke="#FFFFFF" strokeWidth="2" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function SingleYellowFrameVisual({
  variant,
}: {
  variant: "passenger" | "driver";
}) {
  const isPassenger = variant === "passenger";
  return (
    <div className="mx-auto max-w-[360px] rounded-2xl bg-[#F5B800] p-0 pb-2 pr-2 shadow-sm">
      <svg
        viewBox="0 0 360 270"
        fill="none"
        className="block h-auto w-full rounded-2xl bg-[#F4F6FA]"
        aria-label={
          isPassenger
            ? "Passenger reviewing verified driver details and stop"
            : "Driver completing document check and trip setup"
        }
      >
        <rect width="360" height="270" rx="16" fill={isPassenger ? "#F4F6FA" : "#EAF2FF"} />
        <rect x="34" y="34" width="292" height="202" rx="14" fill="#FFFFFF" />
        <circle cx="98" cy="108" r="28" fill="#101828" />
        <path
          d="M62 174 C66 140, 130 140, 134 174"
          fill={isPassenger ? "#16A36A" : "#236BFE"}
        />
        <rect x="152" y="82" width="136" height="14" rx="7" fill="#101828" />
        <rect x="152" y="108" width="102" height="10" rx="5" fill="#98A2B3" />
        <rect x="152" y="132" width="124" height="28" rx="8" fill="#F5B800" />
        <rect x="52" y="192" width="256" height="22" rx="8" fill="#F8F9FB" />
      </svg>
    </div>
  );
}

const passengerChecklist = [
  {
    title: "Identity verification",
    detail:
      "Every participant—driver or passenger—is designed to verify identity through government-issued DigiLocker records before booking or hosting.",
  },
  {
    title: "Passenger visibility before booking",
    detail:
      "Before paying, passengers view the driver's name, live-camera selfie, RC vehicle model, colour, and photo. Number plate details reveal once the seat is confirmed.",
  },
  {
    title: "Vehicle verification",
    detail:
      "Vehicle make and model are read directly from the official Registration Certificate (RC) rather than free-text entry, alongside vehicle colour and photo.",
  },
  {
    title: "Owner permission",
    detail:
      "When someone drives a family member's vehicle, they need the owner's 24-hour permission. Passengers see both driver and owner; withdrawing permission cancels and refunds upcoming rides.",
  },
  {
    title: "Privacy and personal data handling",
    detail:
      "We never store full Aadhaar numbers—only minimum necessary fields: name, date of birth, gender, last four digits, and a one-way hash to prevent duplicate accounts.",
  },
];

export function SafetyRapidoExperience() {
  const [activeTab, setActiveTab] = useState<SafetyTab>("overview");
  const [expandedChecklistIdx, setExpandedChecklistIdx] = useState<number>(0);
  const [wayForwardOpen, setWayForwardOpen] = useState(false);

  const switchTab = (next: SafetyTab) => {
    setActiveTab(next);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="bg-white text-[#101828]">
      {/* Sticky Rapido-style sub-navigation strip under main header */}
      <nav
        aria-label="Safety sections"
        className="sticky top-20 z-30 border-b border-[#E8ECF2] bg-[#FBFBFB]"
      >
        <div className="mx-auto max-w-[980px] px-5 sm:px-8">
          <ul
            role="tablist"
            className="flex items-center gap-6 overflow-x-auto text-base sm:gap-10 sm:text-lg"
          >
            {(
              [
                { id: "overview", label: "Overviews" },
                { id: "passengers", label: "Customers" },
                { id: "drivers", label: "Drivers" },
              ] as const
            ).map((tab) => {
              const selected = activeTab === tab.id;
              return (
                <li key={tab.id}>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => switchTab(tab.id)}
                    className={cn(
                      "whitespace-nowrap border-b-2 py-4 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B800]",
                      selected
                        ? "border-[#101828] font-semibold text-[#101828]"
                        : "border-transparent font-normal text-[#5B5B5B] hover:text-[#101828]"
                    )}
                  >
                    {tab.label}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </nav>

      {/* Main single-column editorial container (~68% width matching Rapido's 65% panel) */}
      <div
        id="safety-panel"
        role="tabpanel"
        className="mx-auto max-w-[980px] px-5 py-12 sm:px-8 sm:py-16"
      >
        {/* OVERVIEW TAB */}
        {activeTab === "overview" && (
          <div className="space-y-16 sm:space-y-20">
            {/* 1. Asymmetric Hero Split */}
            <section>
              <Breadcrumbs items={[{ label: "Safety & Trust" }]} />
              <div className="mt-4 grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
                <div className="space-y-4 lg:col-span-5">
                  <h1 className="font-display text-4xl font-semibold leading-[1.1] tracking-[-0.03em] text-[#101828] sm:text-5xl">
                    Safety for all.
                  </h1>
                  <p className="text-base leading-relaxed text-[#4B4B4B]">
                    Nobody shares a road with an unverified stranger. Safety is
                    engineered into vehicle records, ride lifecycle states, and
                    minimal identity retention from day one.
                  </p>
                  <div className="flex items-start gap-2.5 border-l-2 border-[#F5B800] bg-[#FEFAF1] p-3.5 text-xs leading-relaxed text-[#4B4B4B]">
                    <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#101828]" />
                    <p>
                      <strong className="font-semibold text-[#101828]">
                        Pre-Launch Notice:
                      </strong>{" "}
                      Live DigiLocker checks require formal registration and
                      onboarding and are not live on this preview website. No
                      Aadhaar numbers are collected or displayed.
                    </p>
                  </div>
                </div>

                <div className="lg:col-span-7">
                  <HeroStaggeredVisual />
                </div>
              </div>
            </section>

            {/* 2. "Covers Everyone" 2-Card Split */}
            <section className="space-y-8">
              <h2 className="font-display text-3xl font-semibold tracking-[-0.025em] text-[#101828]">
                Covers Everyone
              </h2>

              <div className="grid gap-8 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => switchTab("passengers")}
                  className="group flex flex-col text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B800]"
                >
                  <div className="w-full overflow-hidden rounded-2xl bg-[#F4F6FA]">
                    <svg
                      viewBox="0 0 420 280"
                      fill="none"
                      className="h-auto w-full"
                      aria-label="For Passengers overview illustration"
                    >
                      <rect width="420" height="280" fill="#F4F6FA" />
                      <circle cx="140" cy="116" r="36" fill="#101828" />
                      <path d="M90 218 C96 168, 184 168, 190 218" fill="#16A36A" />
                      <rect x="220" y="72" width="150" height="136" rx="16" fill="#FFFFFF" />
                      <rect x="242" y="96" width="84" height="12" rx="6" fill="#101828" />
                      <rect x="242" y="120" width="104" height="9" rx="4.5" fill="#98A2B3" />
                      <rect x="242" y="152" width="96" height="32" rx="8" fill="#F5B800" />
                    </svg>
                  </div>
                  <h3 className="mt-5 font-display text-xl font-semibold text-[#101828]">
                    For Customers
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4B4B4B]">
                    Review verified driver photos, RC vehicle details, safe
                    stopping points, and active-ride tracking before you board.
                  </p>
                  <span className="mt-3 text-sm font-semibold text-[#101828] underline decoration-[#101828]/40 underline-offset-4 group-hover:decoration-[#101828]">
                    Know More
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => switchTab("drivers")}
                  className="group flex flex-col text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B800]"
                >
                  <div className="w-full overflow-hidden rounded-2xl bg-[#EAF2FF]">
                    <svg
                      viewBox="0 0 420 280"
                      fill="none"
                      className="h-auto w-full"
                      aria-label="For Drivers overview illustration"
                    >
                      <rect width="420" height="280" fill="#EAF2FF" />
                      <rect x="78" y="148" width="264" height="62" rx="16" fill="#236BFE" />
                      <path d="M118 148 L148 102 L268 102 L300 148 Z" fill="#101828" />
                      <circle cx="138" cy="212" r="24" fill="#101828" stroke="#FFFFFF" strokeWidth="4" />
                      <circle cx="282" cy="212" r="24" fill="#101828" stroke="#FFFFFF" strokeWidth="4" />
                      <circle cx="210" cy="64" r="20" fill="#F5B800" />
                    </svg>
                  </div>
                  <h3 className="mt-5 font-display text-xl font-semibold text-[#101828]">
                    For Drivers
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4B4B4B]">
                    DigiLocker licence and RC checks, 24-hour family owner
                    permissions, and 15-day document expiry alerts keep hosts
                    compliant.
                  </p>
                  <span className="mt-3 text-sm font-semibold text-[#101828] underline decoration-[#101828]/40 underline-offset-4 group-hover:decoration-[#101828]">
                    Know More
                  </span>
                </button>
              </div>
            </section>

            {/* 3. Signature Golden-Yellow 2x2 Grid Block */}
            <section className="bg-[#F4C948] p-8 text-[#101828] sm:p-12 lg:p-14">
              <div className="grid gap-10 sm:grid-cols-2 sm:gap-12">
                <div className="space-y-3">
                  <ShieldCheck className="h-9 w-9 text-[#101828]" strokeWidth={2.2} />
                  <h2 className="font-display text-2xl font-semibold leading-snug text-[#101828]">
                    Measures built for every participant sharing the road together.
                  </h2>
                </div>

                <div className="space-y-2.5">
                  <UserCheck className="h-9 w-9 text-[#101828]" strokeWidth={2.2} />
                  <h3 className="font-display text-xl font-semibold text-[#101828]">
                    Identity verification
                  </h3>
                  <p className="text-sm leading-relaxed text-[#303030]">
                    Every participant—driver or passenger—is designed to verify
                    identity through government-issued DigiLocker records before
                    booking or hosting.
                  </p>
                </div>

                <div className="space-y-2.5">
                  <LocateFixed className="h-9 w-9 text-[#101828]" strokeWidth={2.2} />
                  <h3 className="font-display text-xl font-semibold text-[#101828]">
                    Live location during rides
                  </h3>
                  <p className="text-sm leading-relaxed text-[#303030]">
                    Live location tracking runs strictly while a ride is
                    active—between start and drop-off milestones—to respect user
                    privacy and battery scope.
                  </p>
                </div>

                <div className="space-y-2.5">
                  <Flag className="h-9 w-9 text-[#101828]" strokeWidth={2.2} />
                  <h3 className="font-display text-xl font-semibold text-[#101828]">
                    Reporting and ratings
                  </h3>
                  <p className="text-sm leading-relaxed text-[#303030]">
                    Structured ride steps (met, started, dropped, completed),
                    in-app chat logs, mutual ratings, and an in-app report
                    button reinforce accountability.
                  </p>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* CUSTOMERS (PASSENGERS) TAB */}
        {activeTab === "passengers" && (
          <div className="space-y-16 sm:space-y-20">
            {/* Hero */}
            <section className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="space-y-4 lg:col-span-5">
                <h1 className="font-display text-4xl font-semibold leading-[1.1] tracking-[-0.03em] text-[#101828] sm:text-5xl">
                  Customers
                  <br />
                  Safety
                </h1>
                <p className="text-base leading-relaxed text-[#4B4B4B]">
                  Every seat you join shows verified driver identity, official
                  RC vehicle records, and a clear roadside stop before booking.
                </p>
              </div>
              <div className="lg:col-span-7">
                <SingleYellowFrameVisual variant="passenger" />
              </div>
            </section>

            {/* Driver/Vehicle Verification Hairline Accordion List (Rapido Captain Verification pattern) */}
            <section className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-5">
                <div className="overflow-hidden rounded-3xl bg-[#F8EFBC] p-6">
                  <svg
                    viewBox="0 0 320 260"
                    fill="none"
                    className="h-auto w-full"
                    aria-label="Verified host badge and vehicle document graphic"
                  >
                    <rect x="44" y="24" width="232" height="212" rx="22" fill="#FFFFFF" />
                    <circle cx="160" cy="94" r="32" fill="#101828" />
                    <path d="M116 174 C120 138, 200 138, 204 174" fill="#236BFE" />
                    <circle cx="222" cy="54" r="18" fill="#16A36A" />
                    <path d="M214 54 L220 60 L231 49" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                    <rect x="76" y="190" width="168" height="24" rx="12" fill="#F4F6FA" />
                  </svg>
                </div>
              </div>

              <div className="space-y-4 lg:col-span-7">
                <h2 className="font-display text-2xl font-semibold tracking-[-0.02em] text-[#101828] sm:text-3xl">
                  Safety Verification Architecture
                </h2>
                <p className="text-sm leading-relaxed text-[#4B4B4B]">
                  All checks run via DigiLocker credentials and RC records—not
                  manual free-text claims.
                </p>

                <div className="divide-y divide-[#DCDFE6] border-y border-[#DCDFE6]">
                  {passengerChecklist.map((item, idx) => {
                    const isOpen = expandedChecklistIdx === idx;
                    return (
                      <div key={item.title}>
                        <button
                          type="button"
                          aria-expanded={isOpen}
                          onClick={() =>
                            setExpandedChecklistIdx(isOpen ? -1 : idx)
                          }
                          className="flex w-full items-center justify-between py-4 text-left text-sm font-semibold text-[#101828] hover:text-[#236BFE] focus:outline-none"
                        >
                          <span>{item.title}</span>
                          {isOpen ? (
                            <ChevronUp className="h-4 w-4 shrink-0 text-[#5B5B5B]" />
                          ) : (
                            <ChevronDown className="h-4 w-4 shrink-0 text-[#5B5B5B]" />
                          )}
                        </button>
                        {isOpen && (
                          <p className="pb-4 text-xs leading-relaxed text-[#4B4B4B]">
                            {item.detail}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </section>

            {/* Golden Yellow 2x3 App Safety Features Block */}
            <section className="bg-[#F4C948] p-8 text-[#101828] sm:p-12 lg:p-14">
              <h2 className="font-display text-2xl font-semibold text-[#101828] sm:text-3xl">
                App Safety Features
              </h2>

              <div className="mt-10 grid gap-10 sm:grid-cols-2 sm:gap-12">
                <div className="space-y-2.5">
                  <Eye className="h-9 w-9 text-[#101828]" strokeWidth={2.2} />
                  <h3 className="font-display text-xl font-semibold text-[#101828]">
                    Passenger visibility before booking
                  </h3>
                  <p className="text-sm leading-relaxed text-[#303030]">
                    Before paying, passengers view the driver&apos;s name,
                    live-camera selfie, RC vehicle model, colour, and photo.
                    Number plate details reveal once the seat is confirmed.
                  </p>
                </div>

                <div className="space-y-2.5">
                  <Lock className="h-9 w-9 text-[#101828]" strokeWidth={2.2} />
                  <h3 className="font-display text-xl font-semibold text-[#101828]">
                    Privacy and personal data handling
                  </h3>
                  <p className="text-sm leading-relaxed text-[#303030]">
                    We never store full Aadhaar numbers—only minimum necessary
                    fields: name, date of birth, gender, last four digits, and a
                    one-way hash to prevent duplicate accounts.
                  </p>
                </div>

                <div className="space-y-2.5">
                  <LocateFixed className="h-9 w-9 text-[#101828]" strokeWidth={2.2} />
                  <h3 className="font-display text-xl font-semibold text-[#101828]">
                    Live location during rides
                  </h3>
                  <p className="text-sm leading-relaxed text-[#303030]">
                    Live location tracking runs strictly while a ride is
                    active—between start and drop-off milestones—to respect user
                    privacy and battery scope.
                  </p>
                </div>

                <div className="space-y-2.5">
                  <Flag className="h-9 w-9 text-[#101828]" strokeWidth={2.2} />
                  <h3 className="font-display text-xl font-semibold text-[#101828]">
                    Reporting and ratings
                  </h3>
                  <p className="text-sm leading-relaxed text-[#303030]">
                    Structured ride steps (met, started, dropped, completed),
                    in-app chat logs, mutual ratings, and an in-app report
                    button reinforce accountability.
                  </p>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* DRIVERS TAB */}
        {activeTab === "drivers" && (
          <div className="space-y-16 sm:space-y-20">
            {/* Hero */}
            <section className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="space-y-4 lg:col-span-5">
                <h1 className="font-display text-4xl font-semibold leading-[1.1] tracking-[-0.03em] text-[#101828] sm:text-5xl">
                  Drivers
                  <br />
                  Safety
                </h1>
                <p className="text-base leading-relaxed text-[#4B4B4B]">
                  Hosts verify Aadhaar, driving licence, vehicle RC, and a live
                  selfie—with owner tokens supported for borrowed family
                  vehicles.
                </p>
              </div>
              <div className="lg:col-span-7">
                <SingleYellowFrameVisual variant="driver" />
              </div>
            </section>

            {/* Golden Yellow 2x2 Driver Measures */}
            <section className="bg-[#F4C948] p-8 text-[#101828] sm:p-12 lg:p-14">
              <div className="grid gap-10 sm:grid-cols-2 sm:gap-12">
                <div className="space-y-2.5">
                  <UserCheck className="h-9 w-9 text-[#101828]" strokeWidth={2.2} />
                  <h3 className="font-display text-xl font-semibold text-[#101828]">
                    Driver verification
                  </h3>
                  <p className="text-sm leading-relaxed text-[#303030]">
                    Hosts verify Aadhaar, driving licence, and a live-camera
                    selfie so passengers ride with an identified person.
                  </p>
                </div>

                <div className="space-y-2.5">
                  <CarFront className="h-9 w-9 text-[#101828]" strokeWidth={2.2} />
                  <h3 className="font-display text-xl font-semibold text-[#101828]">
                    Vehicle verification
                  </h3>
                  <p className="text-sm leading-relaxed text-[#303030]">
                    Vehicle make and model are read directly from the official
                    Registration Certificate (RC) rather than free-text entry,
                    alongside vehicle colour and photo.
                  </p>
                </div>

                <div className="space-y-2.5">
                  <KeyRound className="h-9 w-9 text-[#101828]" strokeWidth={2.2} />
                  <h3 className="font-display text-xl font-semibold text-[#101828]">
                    Owner permission
                  </h3>
                  <p className="text-sm leading-relaxed text-[#303030]">
                    When someone drives a family member&apos;s vehicle, they need
                    the owner&apos;s 24-hour permission. Passengers see both
                    driver and owner; withdrawing permission cancels and refunds
                    upcoming rides.
                  </p>
                </div>

                <div className="space-y-2.5">
                  <BellRing className="h-9 w-9 text-[#101828]" strokeWidth={2.2} />
                  <h3 className="font-display text-xl font-semibold text-[#101828]">
                    Document expiry reminders
                  </h3>
                  <p className="text-sm leading-relaxed text-[#303030]">
                    Insurance, PUC, and driving licence expiry dates are tracked
                    automatically with reminders 15 days prior. Expired
                    documents block new ride listings.
                  </p>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* Expandable Bottom Section (Role Verification Matrix & Way Forward) */}
        <section className="mt-16 border-t border-[#DCDFE6] pt-10 sm:mt-20">
          <div className="space-y-3">
            <h2 className="font-display text-2xl font-semibold tracking-[-0.02em] text-[#101828] sm:text-3xl">
              Planned DigiLocker Verification by Participant Role
            </h2>
            <p className="max-w-2xl text-sm leading-relaxed text-[#4B4B4B]">
              Minimum necessary data retention rules across passengers, vehicle
              owners, and borrowed-vehicle drivers.
            </p>
            <button
              type="button"
              aria-expanded={wayForwardOpen}
              aria-controls="verification-matrix-details"
              onClick={() => setWayForwardOpen((prev) => !prev)}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#101828] hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B800]"
            >
              <span>{wayForwardOpen ? "Show Less" : "Know More"}</span>
              {wayForwardOpen ? (
                <ChevronUp className="h-4 w-4" />
              ) : (
                <ChevronDown className="h-4 w-4" />
              )}
            </button>
          </div>

          {wayForwardOpen && (
            <div
              id="verification-matrix-details"
              className="mt-8 overflow-x-auto border border-[#DCDFE6]"
            >
              <table className="w-full min-w-[640px] border-collapse text-left text-sm">
                <thead className="bg-[#F4F6FA] text-xs uppercase tracking-wider text-[#5B5B5B]">
                  <tr>
                    <th className="px-6 py-4 font-semibold">Participant</th>
                    <th className="px-6 py-4 font-semibold">
                      Planned DigiLocker Records
                    </th>
                    <th className="px-6 py-4 font-semibold">
                      Privacy &amp; Controls
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#DCDFE6] bg-white">
                  {safetyVerificationMatrix.map((row) => (
                    <tr key={row.role}>
                      <td className="px-6 py-4 font-medium text-[#101828]">
                        {row.role}
                      </td>
                      <td className="px-6 py-4 font-medium text-[#236BFE]">
                        {row.documents}
                      </td>
                      <td className="px-6 py-4 text-[#4B4B4B]">{row.notes}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
