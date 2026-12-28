"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  Check,
  Pause,
  Play,
  RotateCcw,
} from "lucide-react";
import { PageContainer } from "@/components/layout/PageContainer";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { cn } from "@/lib/utils";

type GroupStage = 0 | 1 | 2;

const fiveStepFlow = [
  {
    number: "01",
    title: "Choose Shared or Personal",
    detail:
      "Inside the Sathi app, choose Shared Taxi to group with fellow travellers or Personal Taxi to reserve an entire cab privately.",
  },
  {
    number: "02",
    title: "Enter Your Travel Details",
    detail:
      "Share pickup location, destination, travel date, preferred time, passenger count, and luggage count with bag size.",
  },
  {
    number: "03",
    title: "Sathi Checks Route & Capacity",
    detail:
      "The system checks other travellers' routes, timings, total passenger headcount, and luggage space to assemble one compatible group.",
  },
  {
    number: "04",
    title: "One Suitable Taxi Assigned",
    detail:
      "A group is formed only after confirming an available vehicle can accommodate every passenger and all bags.",
  },
  {
    number: "05",
    title: "Review, Confirm & Travel Together",
    detail:
      "Review group details, vehicle assignment, and estimated shared fare before meeting at pickup to travel together.",
  },
] as const;

const exampleTravelDetails = [
  { label: "From", value: "Ahmedabad" },
  { label: "To", value: "Bhavnagar" },
  { label: "Passengers", value: "2 people" },
  { label: "Luggage", value: "2 medium bags" },
  { label: "Travel date", value: "Selected date" },
] as const;

const matchingRules = [
  "Match people travelling in the same direction along compatible routes.",
  "Align departure windows and practical pickup locations.",
  "Count total passengers across every request, not just the number of bookings.",
  "Check total luggage quantity and bag size before assigning a vehicle.",
  "Never confirm a group until a taxi with sufficient seats and boot space is available.",
  "If no group fits, offer a nearby departure time or an instant Personal Taxi option.",
] as const;

const comparisonRows = [
  {
    aspect: "How It Starts",
    shared: "Sathi matches travellers",
    personal: "Customer books directly",
  },
  {
    aspect: "Route Selection",
    shared: "Same or compatible route",
    personal: "Customer chooses journey",
  },
  {
    aspect: "Fare Structure",
    shared: "Fare shared between group",
    personal: "Customer pays full fare",
  },
  {
    aspect: "Vehicle Allocation",
    shared: "Taxi assigned for group",
    personal: "Entire taxi reserved privately",
  },
] as const;

const simplifiedCorridors = [
  {
    label: "01 · Airport Corridors",
    title: "Airport Approach Roads",
    detail:
      "Connect travellers heading along major airport approach roads toward city neighbourhoods or nearby highways.",
  },
  {
    label: "02 · Intercity",
    title: "City to City Highways",
    detail:
      "Turn expensive one-way intercity cab journeys into shared group travel across intercity highways.",
  },
  {
    label: "03 · Regional",
    title: "Towns & Village Corridors",
    detail:
      "Group travellers sharing highway routes toward regional towns and intermediate destinations in one vehicle.",
  },
] as const;

function HeroConvergenceVisual() {
  return (
    <div className="relative w-full">
      <svg
        viewBox="0 0 600 440"
        fill="none"
        className="h-auto w-full"
        aria-label="Illustration showing three travellers on the same Ahmedabad to Bhavnagar route merging into one shared taxi"
      >
        <circle
          cx="340"
          cy="220"
          r="178"
          stroke="#E8ECF2"
          strokeWidth="1.5"
          strokeDasharray="6 6"
        />
        <circle cx="340" cy="220" r="120" fill="#F8F9FB" />

        {/* Converging route tracks emerging from each traveller box */}
        <path
          d="M180 92 C230 92, 238 214, 290 220"
          stroke="#236BFE"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <path
          d="M172 220 L290 220"
          stroke="#101828"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path
          d="M180 348 C230 348, 238 226, 290 220"
          stroke="#16A36A"
          strokeWidth="2.5"
          strokeLinecap="round"
        />

        {/* Shared main highway extending to destination */}
        <path
          d="M290 220 L512 220"
          stroke="#101828"
          strokeWidth="14"
          strokeLinecap="round"
        />
        <path
          d="M296 220 L506 220"
          stroke="#FFFFFF"
          strokeWidth="2"
          strokeDasharray="10 10"
          strokeLinecap="round"
        />

        {/* Traveller A pill */}
        <g transform="translate(18, 60)">
          <rect
            width="162"
            height="64"
            rx="10"
            fill="#FFFFFF"
            stroke="#E8ECF2"
            strokeWidth="1.5"
          />
          <circle cx="24" cy="32" r="12" fill="#EAF2FF" />
          <circle cx="24" cy="32" r="5" fill="#236BFE" />
          <text
            x="46"
            y="28"
            fill="#101828"
            fontSize="12"
            fontWeight="600"
            fontFamily="system-ui, sans-serif"
          >
            Traveller A · 2 ppl
          </text>
          <text
            x="46"
            y="46"
            fill="#667085"
            fontSize="11"
            fontFamily="system-ui, sans-serif"
          >
            2 bags · Same road
          </text>
        </g>

        {/* Traveller B pill */}
        <g transform="translate(10, 188)">
          <rect
            width="162"
            height="64"
            rx="10"
            fill="#FFFFFF"
            stroke="#101828"
            strokeWidth="1.5"
          />
          <circle cx="24" cy="32" r="12" fill="#EEF2FA" />
          <circle cx="24" cy="32" r="5" fill="#101828" />
          <text
            x="46"
            y="28"
            fill="#101828"
            fontSize="12"
            fontWeight="600"
            fontFamily="system-ui, sans-serif"
          >
            Traveller B · 1 person
          </text>
          <text
            x="46"
            y="46"
            fill="#667085"
            fontSize="11"
            fontFamily="system-ui, sans-serif"
          >
            1 bag · Compatible time
          </text>
        </g>

        {/* Traveller C pill */}
        <g transform="translate(18, 316)">
          <rect
            width="162"
            height="64"
            rx="10"
            fill="#FFFFFF"
            stroke="#E8ECF2"
            strokeWidth="1.5"
          />
          <circle cx="24" cy="32" r="12" fill="#E9F7F2" />
          <circle cx="24" cy="32" r="5" fill="#16A36A" />
          <text
            x="46"
            y="28"
            fill="#101828"
            fontSize="12"
            fontWeight="600"
            fontFamily="system-ui, sans-serif"
          >
            Traveller C · 1 person
          </text>
          <text
            x="46"
            y="46"
            fill="#667085"
            fontSize="11"
            fontFamily="system-ui, sans-serif"
          >
            1 bag · Shared route
          </text>
        </g>

        {/* Group Match Junction Node */}
        <circle cx="290" cy="220" r="22" fill="#236BFE" />
        <circle cx="290" cy="220" r="10" fill="#FFFFFF" />
        <text
          x="290"
          y="182"
          textAnchor="middle"
          fill="#236BFE"
          fontSize="11"
          fontWeight="700"
          fontFamily="monospace"
        >
          1 GROUP MATCHED
        </text>

        {/* Stylized One Shared Taxi silhouette */}
        <g transform="translate(340, 174)">
          <rect x="44" y="4" width="32" height="10" rx="3" fill="#F5B800" />
          <path
            d="M14 40 L28 16 C31 12 36 10 42 10 L82 10 C89 10 94 13 98 18 L112 40 L122 44 C125 46 126 50 126 54 L126 62 C126 65 123 68 120 68 L8 68 C5 68 2 65 2 62 L2 48 C2 44 7 41 14 40 Z"
            fill="#101828"
          />
          <path
            d="M32 18 L57 18 L57 36 L22 36 Z"
            fill="#72C8FF"
            opacity="0.85"
          />
          <path
            d="M64 18 L86 18 L101 36 L64 36 Z"
            fill="#72C8FF"
            opacity="0.85"
          />
          <rect x="18" y="44" width="88" height="3" rx="1.5" fill="#236BFE" />
          <circle
            cx="30"
            cy="68"
            r="12"
            fill="#101828"
            stroke="#FFFFFF"
            strokeWidth="3"
          />
          <circle
            cx="98"
            cy="68"
            r="12"
            fill="#101828"
            stroke="#FFFFFF"
            strokeWidth="3"
          />
        </g>

        {/* Destination marker */}
        <g transform="translate(490, 198)">
          <circle cx="22" cy="22" r="22" fill="#16A36A" opacity="0.14" />
          <circle cx="22" cy="22" r="9" fill="#16A36A" />
          <text
            x="22"
            y="62"
            textAnchor="middle"
            fill="#101828"
            fontSize="12"
            fontWeight="600"
            fontFamily="system-ui, sans-serif"
          >
            Bhavnagar
          </text>
          <text
            x="22"
            y="78"
            textAnchor="middle"
            fill="#667085"
            fontSize="10"
            fontFamily="monospace"
          >
            4 TRAVELLERS · 1 TAXI
          </text>
        </g>

        <text
          x="290"
          y="396"
          textAnchor="middle"
          fill="#667085"
          fontSize="11"
          fontFamily="monospace"
        >
          ILLUSTRATIVE GROUP CONCEPT · SHARED FARE
        </text>
      </svg>
    </div>
  );
}

export function TaxiGroupExperience() {
  const [groupStage, setGroupStage] = useState<GroupStage>(2);
  const [isAnimating, setIsAnimating] = useState(false);
  const [showNoMatchFallback, setShowNoMatchFallback] = useState(false);

  useEffect(() => {
    if (!isAnimating) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      return;
    }

    const timer = window.setTimeout(() => {
      if (groupStage < 2) {
        setGroupStage((prev) => (prev + 1) as GroupStage);
      } else {
        setIsAnimating(false);
      }
    }, 1500);

    return () => window.clearTimeout(timer);
  }, [isAnimating, groupStage]);

  const handleTogglePlay = () => {
    setShowNoMatchFallback(false);
    if (groupStage === 2) {
      setGroupStage(0);
    }
    setIsAnimating((prev) => !prev);
  };

  return (
    <div className="bg-white text-[#101828]">
      {/* 01 · FULL-SCREEN HERO SECTION */}
      <section className="relative flex min-h-[calc(100svh-4rem)] flex-col justify-between border-b border-[#E8ECF2] bg-white pt-6 pb-8 sm:pt-10 sm:pb-10">
        <PageContainer className="flex flex-1 flex-col justify-between gap-10">
          <div>
            <Breadcrumbs items={[{ label: "Sathi Taxi" }]} />
          </div>

          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="space-y-6 lg:col-span-6">
              <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-[#236BFE]">
                <span className="h-2 w-2 rounded-full bg-[#236BFE]" />
                Sathi Taxi · Concept Explained
              </span>

              <h1 className="font-display text-4xl font-semibold leading-[1.06] tracking-[-0.035em] text-[#101828] sm:text-5xl lg:text-[58px]">
                Your Destination.
                <br />
                Their Destination.
                <br />
                <span className="text-[#236BFE]">One Taxi.</span>
              </h1>

              <div className="max-w-xl space-y-3">
                <p className="text-lg font-medium leading-snug text-[#101828] sm:text-xl">
                  Don&apos;t book an expensive taxi alone. Find people going your
                  way.
                </p>
                <p className="text-base leading-relaxed text-[#667085]">
                  Instead of hiring separate cabs on the same corridor, Sathi
                  brings travellers together into one group matched by route,
                  timing, seats and luggage capacity—or lets you reserve a
                  Personal Taxi privately.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href="#group-matching"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#236BFE] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1B5BE0]"
                >
                  <span>How Shared Taxi Works</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="#travel-your-way"
                  className="inline-flex items-center gap-2 rounded-lg border border-[#101828]/20 bg-white px-6 py-3 text-sm font-semibold text-[#101828] transition-colors hover:border-[#101828] hover:bg-[#F8F9FB]"
                >
                  <span>Personal Taxi Option</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <HeroConvergenceVisual />
            </div>
          </div>

          {/* Quiet fold footer strip */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#E8ECF2] pt-5 text-xs text-[#667085]">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
              <span className="font-mono uppercase tracking-wider text-[#101828]">
                Corridors:
              </span>
              <span>Airport Approach Roads</span>
              <span>Intercity Highways</span>
              <span>City to Town Routes</span>
            </div>
            <a
              href="#travel-your-way"
              className="inline-flex items-center gap-1.5 font-medium text-[#101828] hover:text-[#236BFE]"
            >
              <span>See Shared vs Personal</span>
              <ArrowDown className="h-3.5 w-3.5" />
            </a>
          </div>
        </PageContainer>
      </section>

      {/* 02 · CHOOSE YOUR TAXI — SPLIT ARCHITECTURAL EXPLANATION */}
      <section id="travel-your-way" className="border-b border-[#E8ECF2]">
        <PageContainer className="py-14 sm:py-16">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl space-y-2">
              <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[#236BFE]">
                02 · Two Modes Explained
              </span>
              <h2 className="font-display text-3xl font-semibold tracking-[-0.03em] text-[#101828] sm:text-4xl">
                Travel Your Way.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#667085]">
              Shared Taxi lowers travel costs by uniting fellow travellers on
              one road. Personal Taxi remains available whenever you want the
              entire vehicle privately.
            </p>
          </div>
        </PageContainer>

        <div className="grid border-t border-[#E8ECF2] lg:grid-cols-2">
          {/* Shared Taxi Half */}
          <div className="flex flex-col justify-between border-b border-[#E8ECF2] bg-[#F8F9FB] px-6 py-12 sm:px-12 lg:border-b-0 lg:border-r lg:py-16">
            <div className="mx-auto w-full max-w-xl space-y-6">
              <span className="inline-block font-mono text-xs font-semibold uppercase tracking-wider text-[#236BFE]">
                01 · Group Matched (Primary)
              </span>

              <div className="space-y-3">
                <h3 className="font-display text-3xl font-semibold tracking-[-0.025em] text-[#101828]">
                  Shared Taxi
                </h3>
                <p className="text-base leading-relaxed text-[#667085]">
                  Get matched with travellers going to the same destination.
                  Share the taxi and fare.
                </p>
              </div>

              <ul className="divide-y divide-[#E8ECF2] border-t border-[#E8ECF2] text-sm">
                <li className="flex items-center justify-between py-3.5">
                  <span className="text-[#667085]">Matching</span>
                  <span className="font-medium text-[#101828]">
                    Same or compatible route & time
                  </span>
                </li>
                <li className="flex items-center justify-between py-3.5">
                  <span className="text-[#667085]">Capacity check</span>
                  <span className="font-medium text-[#101828]">
                    Total passengers + bag volume checked
                  </span>
                </li>
                <li className="flex items-center justify-between py-3.5">
                  <span className="text-[#667085]">Fare</span>
                  <span className="font-medium text-[#16A36A]">
                    Divided across the matched group
                  </span>
                </li>
              </ul>

              <div className="pt-2">
                <a
                  href="#group-matching"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#236BFE] hover:underline"
                >
                  <span>See how group matching works</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Personal Taxi Half */}
          <div className="flex flex-col justify-between bg-[#081121] px-6 py-12 text-white sm:px-12 lg:py-16">
            <div className="mx-auto w-full max-w-xl space-y-6">
              <span className="inline-block font-mono text-xs font-semibold uppercase tracking-wider text-[#72C8FF]">
                02 · Private Alternative
              </span>

              <div className="space-y-3">
                <h3 className="font-display text-3xl font-semibold tracking-[-0.025em] text-white">
                  Personal Taxi
                </h3>
                <p className="text-base leading-relaxed text-[#D5D9EA]">
                  Your own taxi. Travel privately with your chosen passengers.
                  Reserve the entire vehicle directly.
                </p>
              </div>

              <ul className="divide-y divide-white/10 border-t border-white/10 text-sm">
                <li className="flex items-center justify-between py-3.5">
                  <span className="text-[#98A2B3]">Direct mode</span>
                  <span className="font-medium text-white">
                    No group matching required
                  </span>
                </li>
                <li className="flex items-center justify-between py-3.5">
                  <span className="text-[#98A2B3]">Schedule</span>
                  <span className="font-medium text-white">
                    Your exact route & pickup time
                  </span>
                </li>
                <li className="flex items-center justify-between py-3.5">
                  <span className="text-[#98A2B3]">Vehicle</span>
                  <span className="font-medium text-[#72C8FF]">
                    Entire cab reserved privately
                  </span>
                </li>
              </ul>

              <div className="pt-2">
                <a
                  href="#mode-comparison"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#72C8FF] hover:underline"
                >
                  <span>Compare Shared vs Personal</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 03 · SIGNATURE SECTION — GROUP MATCHING EXPLANATION */}
      <section
        id="group-matching"
        className="border-b border-[#E8ECF2] bg-[#F8F9FB] py-16 sm:py-24"
      >
        <PageContainer>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-2xl space-y-2.5">
              <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[#236BFE]">
                Signature Concept · Group Matching System
              </span>
              <h2 className="font-display text-3xl font-semibold tracking-[-0.03em] text-[#101828] sm:text-4xl">
                How Sathi brings travellers together
              </h2>
              <p className="text-base text-[#667085]">
                People travelling the same route become one group and share one
                suitable taxi—after verifying passenger count and luggage space.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleTogglePlay}
                className="inline-flex items-center gap-2 rounded-lg bg-[#101828] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-black"
              >
                {isAnimating ? (
                  <Pause className="h-3.5 w-3.5" />
                ) : (
                  <Play className="h-3.5 w-3.5" />
                )}
                <span>{isAnimating ? "Pause Flow" : "Animate Concept"}</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setIsAnimating(false);
                  setShowNoMatchFallback((prev) => !prev);
                  setGroupStage(2);
                }}
                className={cn(
                  "rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors",
                  showNoMatchFallback
                    ? "border-[#F5B800] bg-[#F5B800] text-[#101828]"
                    : "border-[#E8ECF2] bg-white text-[#101828] hover:border-[#101828]"
                )}
              >
                {showNoMatchFallback
                  ? "Showing Fallback Rule"
                  : "See Fallback Rule"}
              </button>

              <button
                type="button"
                onClick={() => {
                  setIsAnimating(false);
                  setShowNoMatchFallback(false);
                  setGroupStage(0);
                }}
                aria-label="Reset group matching illustration"
                className="inline-flex items-center justify-center rounded-lg border border-[#E8ECF2] bg-white p-2 text-[#101828] hover:bg-[#EFEFEF]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {/* Stage switcher strip */}
          <div className="mt-8 grid grid-cols-3 border-y border-[#E8ECF2] bg-white">
            {[
              { id: 0 as GroupStage, label: "1. Individual Requests" },
              { id: 1 as GroupStage, label: "2. Sathi Matching Check" },
              { id: 2 as GroupStage, label: "3. One Shared Taxi" },
            ].map((tab) => {
              const active = groupStage === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setIsAnimating(false);
                    setGroupStage(tab.id);
                  }}
                  className={cn(
                    "border-b-2 px-3 py-3 text-left font-mono text-xs font-semibold transition-colors sm:px-5 sm:text-sm",
                    active
                      ? "border-[#236BFE] bg-[#EAF2FF]/45 text-[#101828]"
                      : "border-transparent text-[#667085] hover:text-[#101828]"
                  )}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Architectural Convergence Pipeline */}
          <div className="mt-8 grid items-stretch gap-8 lg:grid-cols-12 lg:gap-0">
            <div className="divide-y divide-[#E8ECF2] border-y border-[#E8ECF2] bg-white lg:col-span-5">
              {[
                {
                  name: "Traveller A",
                  count: "2 people · 2 bags",
                  route: "Ahmedabad → Bhavnagar",
                  dot: "bg-[#236BFE]",
                },
                {
                  name: "Traveller B",
                  count: "1 person · 1 bag",
                  route: "Ahmedabad → Bhavnagar",
                  dot: "bg-[#101828]",
                },
                {
                  name: "Traveller C",
                  count: "1 person · 1 bag",
                  route: "Ahmedabad → Bhavnagar",
                  dot: "bg-[#16A36A]",
                },
              ].map((t) => (
                <div
                  key={t.name}
                  className="flex items-center justify-between gap-4 px-5 py-5"
                >
                  <div className="flex items-center gap-3.5">
                    <span
                      className={cn("h-3 w-3 shrink-0 rounded-full", t.dot)}
                    />
                    <div>
                      <p className="font-display text-base font-semibold text-[#101828]">
                        {t.name}
                      </p>
                      <p className="text-sm text-[#667085]">{t.count}</p>
                    </div>
                  </div>
                  <span className="font-mono text-xs font-medium text-[#101828]">
                    {t.route}
                  </span>
                </div>
              ))}
            </div>

            <div
              className={cn(
                "flex flex-col justify-between border-y border-[#E8ECF2] px-6 py-6 transition-colors duration-300 lg:col-span-3 lg:border-x",
                groupStage >= 1
                  ? "bg-[#081121] text-white"
                  : "bg-white text-[#101828]"
              )}
            >
              <div className="space-y-1.5">
                <span
                  className={cn(
                    "font-mono text-[11px] font-semibold uppercase tracking-widest",
                    groupStage >= 1 ? "text-[#72C8FF]" : "text-[#236BFE]"
                  )}
                >
                  Sathi Matching
                </span>
                <p className="text-sm leading-relaxed opacity-85">
                  Checks route, time, total seats and luggage space before
                  assigning a vehicle.
                </p>
              </div>

              <div className="mt-6 space-y-2.5 text-xs">
                {[
                  { label: "Route alignment", val: "Ahmedabad → Bhavnagar" },
                  {
                    label: "Total seats counted",
                    val: showNoMatchFallback
                      ? "Mismatch (exceeds)"
                      : "2 + 1 + 1 = 4 seats",
                  },
                  {
                    label: "Total bags checked",
                    val: showNoMatchFallback
                      ? "No cab fit"
                      : "4 medium bags fit",
                  },
                ].map((row) => (
                  <div
                    key={row.label}
                    className={cn(
                      "flex items-center justify-between border-t pt-2.5",
                      groupStage >= 1 ? "border-white/10" : "border-[#E8ECF2]"
                    )}
                  >
                    <span className="opacity-70">{row.label}</span>
                    <span
                      className={cn(
                        "font-mono font-semibold",
                        groupStage >= 1 &&
                          !showNoMatchFallback &&
                          "text-[#16A36A]",
                        groupStage >= 1 &&
                          showNoMatchFallback &&
                          "text-[#F5B800]"
                      )}
                    >
                      {row.val}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div
              className={cn(
                "flex flex-col justify-between border-y border-[#E8ECF2] px-6 py-6 transition-colors duration-300 lg:col-span-4",
                groupStage === 2 && !showNoMatchFallback
                  ? "bg-[#E9F7F2]"
                  : groupStage === 2 && showNoMatchFallback
                    ? "bg-[#FFF8E1]"
                    : "bg-white"
              )}
            >
              {showNoMatchFallback ? (
                <div className="space-y-4">
                  <span className="inline-block rounded-full bg-[#F5B800] px-2.5 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#101828]">
                    Fallback Rule Explained
                  </span>
                  <h3 className="font-display text-2xl font-semibold text-[#101828]">
                    If matching does not align
                  </h3>
                  <p className="text-sm leading-relaxed text-[#333333]">
                    When departure times do not align or combined luggage
                    exceeds boot space, Sathi does not confirm an unsuitable
                    group. The app suggests a nearby departure time or offers a
                    Personal Taxi instead.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-widest text-[#16A36A]">
                    {groupStage === 2
                      ? "Example Outcome · One Group"
                      : "Target Outcome"}
                  </span>
                  <h3 className="font-display text-2xl font-semibold tracking-[-0.02em] text-[#101828] sm:text-3xl">
                    One shared taxi
                    <br />4 Travellers
                  </h3>
                  <p className="text-sm font-medium text-[#101828]">
                    One suitable vehicle · Shared journey · Shared fare
                  </p>
                  <div className="border-t border-[#101828]/10 pt-3 text-xs text-[#667085]">
                    All 4 seats utilised · 4 bags verified for boot capacity ·
                    Each party contributes their share instead of hiring 3
                    separate cabs.
                  </div>
                </div>
              )}
            </div>
          </div>

          <p className="mt-5 text-xs leading-relaxed text-[#667085]">
            This is an illustrative example, not a guaranteed match. Sathi
            assigns a taxi only after checking the actual vehicle&apos;s
            passenger and luggage capacity.
          </p>
        </PageContainer>
      </section>

      {/* 04 · 5-STEP PROCESS & EXAMPLE APP TRAVEL DETAILS (EXPLANATION ONLY) */}
      <section className="border-b border-[#E8ECF2] py-16 sm:py-24">
        <PageContainer>
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
            <div className="space-y-8 lg:col-span-5">
              <div className="space-y-2">
                <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[#236BFE]">
                  03–05 · Step-by-Step Explanation
                </span>
                <h2 className="font-display text-3xl font-semibold tracking-[-0.03em] text-[#101828] sm:text-4xl">
                  From travel details to one shared taxi.
                </h2>
              </div>

              <ol className="divide-y divide-[#E8ECF2] border-y border-[#E8ECF2]">
                {fiveStepFlow.map((step) => (
                  <li key={step.number} className="flex gap-4 py-4">
                    <span className="font-mono text-sm font-semibold text-[#236BFE]">
                      {step.number}
                    </span>
                    <div className="space-y-1">
                      <h3 className="font-display text-base font-semibold text-[#101828]">
                        {step.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-[#667085]">
                        {step.detail}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            {/* Pure editorial example of inputs collected inside the Sathi app */}
            <div className="border border-[#E8ECF2] bg-[#F8F9FB] p-6 sm:p-8 lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E8ECF2] pb-4">
                <div>
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-widest text-[#236BFE]">
                    Example · Your Travel Details
                  </span>
                  <h3 className="mt-1 font-display text-xl font-semibold text-[#101828]">
                    What the Sathi app collects before matching
                  </h3>
                </div>
                <span className="bg-white px-2.5 py-1 font-mono text-[11px] font-medium text-[#667085]">
                  Illustrative concept
                </span>
              </div>

              <dl className="mt-6 divide-y divide-[#E8ECF2] border-y border-[#E8ECF2] bg-white">
                {exampleTravelDetails.map((item) => (
                  <div
                    key={item.label}
                    className="flex items-center justify-between gap-4 px-5 py-4 text-sm"
                  >
                    <dt className="font-mono text-xs uppercase tracking-wider text-[#667085]">
                      {item.label}
                    </dt>
                    <dd className="font-semibold text-[#101828]">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="mt-6 space-y-3 border-l-2 border-[#16A36A] bg-white px-5 py-4">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#16A36A]">
                  Ready for matching in the app
                </p>
                <p className="text-sm leading-relaxed text-[#667085]">
                  Using these details, the matching system pairs this 2-person
                  request with compatible fellow travellers (such as{" "}
                  <strong className="font-medium text-[#101828]">
                    Traveller B · 1 person
                  </strong>{" "}
                  and{" "}
                  <strong className="font-medium text-[#101828]">
                    Traveller C · 1 person
                  </strong>
                  ) and verifies combined passenger count plus boot space before
                  assigning one taxi.
                </p>
              </div>
            </div>
          </div>
        </PageContainer>
      </section>

      {/* 05 · COMPARISON LEDGER + 6 MATCHING RULES + CORRIDORS */}
      <section id="mode-comparison" className="py-16 sm:py-24">
        <PageContainer className="space-y-20">
          <div>
            <div className="max-w-2xl space-y-2">
              <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[#236BFE]">
                Mode Comparison
              </span>
              <h2 className="font-display text-3xl font-semibold tracking-[-0.03em] text-[#101828]">
                Shared Taxi vs Personal Taxi
              </h2>
            </div>

            <div className="mt-8 overflow-x-auto border-t border-[#101828]">
              <table className="w-full min-w-[560px] text-left text-sm">
                <thead>
                  <tr className="border-b border-[#E8ECF2]">
                    <th className="py-4 pr-4 font-mono text-xs font-semibold uppercase tracking-wider text-[#667085]">
                      How It Works
                    </th>
                    <th className="py-4 px-4 font-display text-base font-semibold text-[#236BFE]">
                      Shared Taxi
                    </th>
                    <th className="py-4 pl-4 font-display text-base font-semibold text-[#101828]">
                      Personal Taxi
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E8ECF2]">
                  {comparisonRows.map((row) => (
                    <tr key={row.aspect}>
                      <td className="py-4 pr-4 font-medium text-[#667085]">
                        {row.aspect}
                      </td>
                      <td className="py-4 px-4 font-semibold text-[#101828]">
                        {row.shared}
                      </td>
                      <td className="py-4 pl-4 text-[#101828]">
                        {row.personal}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div>
            <div className="max-w-2xl space-y-2">
              <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[#236BFE]">
                Matching Rules
              </span>
              <h2 className="font-display text-3xl font-semibold tracking-[-0.03em] text-[#101828]">
                Six rules checked before any taxi is assigned.
              </h2>
            </div>

            <div className="mt-8 grid gap-x-10 gap-y-0 border-t border-[#E8ECF2] md:grid-cols-2">
              {matchingRules.map((rule, idx) => (
                <div
                  key={rule}
                  className="flex items-start gap-3.5 border-b border-[#E8ECF2] py-4"
                >
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#EAF2FF] text-[#236BFE]">
                    <Check className="h-3 w-3" />
                  </span>
                  <div className="flex gap-2.5 text-sm leading-relaxed text-[#101828]">
                    <span className="font-mono text-xs font-semibold text-[#667085]">
                      0{idx + 1}
                    </span>
                    <span>{rule}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="border-t border-[#E8ECF2] pt-12">
            <div className="grid gap-8 md:grid-cols-3">
              {simplifiedCorridors.map((item) => (
                <div key={item.title} className="space-y-2">
                  <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#236BFE]">
                    {item.label}
                  </span>
                  <h3 className="font-display text-lg font-semibold text-[#101828]">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#667085]">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>

            <p className="mt-8 border-l-2 border-[#236BFE] pl-4 text-xs leading-relaxed text-[#667085]">
              <strong className="font-semibold text-[#101828]">
                Transparency Note:
              </strong>{" "}
              Airport corridor connections coordinate pickups along public
              approach roads. No formal airport authority partnerships or
              exclusive terminal pickup bays are claimed at this stage.
            </p>
          </div>
        </PageContainer>
      </section>

      {/* 06 · DARK EDITORIAL CLOSING CTA */}
      <section className="bg-[#081121] py-16 text-white sm:py-20">
        <PageContainer className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div className="max-w-2xl space-y-3">
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[#72C8FF]">
              Smarter Shared Travel
            </span>
            <h2 className="font-display text-3xl font-semibold tracking-[-0.03em] text-white sm:text-4xl">
              Don&apos;t book an expensive taxi alone. Travel together on the
              same road.
            </h2>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              href="/how-it-works"
              className="inline-flex items-center gap-2 rounded-lg bg-[#236BFE] px-5 py-3 text-sm font-semibold text-white hover:bg-[#1B5BE0]"
            >
              <span>How Sathi Works</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-lg border border-white/20 px-5 py-3 text-sm font-semibold text-white hover:border-white/50"
            >
              <span>Mobility & Airport Enquiries</span>
            </Link>
          </div>
        </PageContainer>
      </section>
    </div>
  );
}
