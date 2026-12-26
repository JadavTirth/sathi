"use client";

import { useEffect, useState } from "react";
import {
  Calendar,
  CarFront,
  CarTaxiFront,
  Check,
  MapPin,
  Navigation,
  Play,
  RotateCcw,
  ShieldCheck,
  Users,
} from "lucide-react";
import { PageContainer } from "@/components/layout/PageContainer";
import { cn } from "@/lib/utils";

type RideChoiceMode = "shared" | "full";
type DemoStage = 0 | 1 | 2;

const journeySteps = [
  {
    number: "01",
    title: "Choose Your Journey",
    description:
      "Enter your pickup, destination and travel date to discover available taxis.",
  },
  {
    number: "02",
    title: "Select Your Ride",
    description:
      "Choose between booking the entire taxi or reserving an individual seat.",
  },
  {
    number: "03",
    title: "Confirm Your Booking",
    description:
      "Review your route, fare and ride details before confirming your seat or entire vehicle.",
  },
  {
    number: "04",
    title: "Enjoy Your Journey",
    description:
      "Meet your verified driver, travel along your selected route and reach your destination.",
  },
] as const;

const differentiatorStops: {
  id: DemoStage;
  city: string;
  kmLabel: string;
  headline: string;
  detail: string;
  passengerAStatus: string;
  passengerBStatus: string;
  seatLabel: string;
  taxiProgressPercent: number;
}[] = [
  {
    id: 0,
    city: "Bhavnagar",
    kmLabel: "0 km · Start",
    headline: "Passenger A boards at Bhavnagar",
    detail:
      "The taxi starts from Bhavnagar. Passenger A reserves Seat 1 for the Bhavnagar → Dhandhuka segment.",
    passengerAStatus: "On board (Bhavnagar → Dhandhuka)",
    passengerBStatus: "Waiting at Dhandhuka",
    seatLabel: "Seat 1: Passenger A",
    taxiProgressPercent: 10,
  },
  {
    id: 1,
    city: "Dhandhuka",
    kmLabel: "Midpoint · Interchange",
    headline: "Passenger A drops off · Passenger B boards",
    detail:
      "At Dhandhuka, Passenger A completes their journey and Passenger B takes the same seat to continue toward Ahmedabad.",
    passengerAStatus: "Arrived at Dhandhuka",
    passengerBStatus: "Boarding now (Dhandhuka → Ahmedabad)",
    seatLabel: "Seat 1: Handoff → Passenger B",
    taxiProgressPercent: 50,
  },
  {
    id: 2,
    city: "Ahmedabad",
    kmLabel: "Destination",
    headline: "Passenger B arrives at Ahmedabad",
    detail:
      "One taxi completed both journeys seamlessly. Each passenger paid only for the distance they travelled.",
    passengerAStatus: "Completed (paid Bhavnagar → Dhandhuka)",
    passengerBStatus: "Arrived (paid Dhandhuka → Ahmedabad)",
    seatLabel: "Seat 1: Journey complete",
    taxiProgressPercent: 90,
  },
];

function StepOneVisual() {
  const [selectedCorridor, setSelectedCorridor] = useState<"highway" | "coastal">(
    "highway"
  );

  return (
    <div className="rounded-2xl bg-[#F6F6F6] p-5 sm:p-7">
      <div className="rounded-xl border border-[#E8ECF2] bg-white p-5 shadow-xs">
        <div className="mb-4 flex items-center justify-between">
          <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-[#667085]">
            Search Taxi Route
          </span>
          <span className="rounded-full bg-[#EAF2FF] px-2.5 py-0.5 text-[11px] font-medium text-[#236BFE]">
            Illustrative UI
          </span>
        </div>

        {/* Stacked Uber-style pickup / dropoff rail */}
        <div className="relative space-y-2.5">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-6 left-[17px] top-6 z-10 w-px bg-[#101828]"
          />
          <div className="relative flex items-center rounded-lg bg-[#F6F6F6] px-3.5 py-2.5 pl-9">
            <span
              aria-hidden="true"
              className="absolute left-3.5 top-1/2 h-2.5 w-2.5 -translate-y-1/2 rounded-full bg-[#101828]"
            />
            <div>
              <p className="text-[10px] font-medium uppercase tracking-wide text-[#667085]">
                Pickup
              </p>
              <p className="text-sm font-semibold text-[#101828]">Bhavnagar</p>
            </div>
          </div>

          <div className="relative flex items-center rounded-lg bg-[#F6F6F6] px-3.5 py-2.5 pl-9">
            <span
              aria-hidden="true"
              className="absolute left-3.5 top-1/2 h-2.5 w-2.5 -translate-y-1/2 bg-[#101828]"
            />
            <div>
              <p className="text-[10px] font-medium uppercase tracking-wide text-[#667085]">
                Destination
              </p>
              <p className="text-sm font-semibold text-[#101828]">Ahmedabad</p>
            </div>
          </div>
        </div>

        {/* Date + Route selection pills */}
        <div className="mt-3.5 flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#E8ECF2] bg-white px-2.5 py-1.5 text-xs font-medium text-[#101828]">
            <Calendar className="h-3.5 w-3.5 text-[#236BFE]" />
            <span>Flexible departure</span>
          </span>
          <button
            type="button"
            onClick={() => setSelectedCorridor("highway")}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors",
              selectedCorridor === "highway"
                ? "border-[#101828] bg-[#101828] text-white"
                : "border-[#E8ECF2] bg-[#F8F9FB] text-[#333333] hover:bg-[#EFEFEF]"
            )}
          >
            <MapPin className="h-3 w-3" />
            <span>Via Dhandhuka</span>
          </button>
          <button
            type="button"
            onClick={() => setSelectedCorridor("coastal")}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors",
              selectedCorridor === "coastal"
                ? "border-[#101828] bg-[#101828] text-white"
                : "border-[#E8ECF2] bg-[#F8F9FB] text-[#333333] hover:bg-[#EFEFEF]"
            )}
          >
            <MapPin className="h-3 w-3" />
            <span>Via Dholera</span>
          </button>
        </div>

        <div className="mt-3 rounded-lg bg-[#EAF2FF]/65 px-3 py-2 text-xs text-[#333333]">
          Showing illustrative taxis scheduled along the{" "}
          <span className="font-semibold text-[#101828]">
            {selectedCorridor === "highway"
              ? "Bhavnagar → Dhandhuka → Ahmedabad"
              : "Bhavnagar → Dholera → Ahmedabad"}
          </span>{" "}
          corridor.
        </div>
      </div>
    </div>
  );
}

function StepTwoVisual({
  mode,
  onChangeMode,
}: {
  mode: RideChoiceMode;
  onChangeMode: (next: RideChoiceMode) => void;
}) {
  return (
    <div className="rounded-2xl bg-[#F6F6F6] p-5 sm:p-7">
      <div className="rounded-xl border border-[#E8ECF2] bg-white p-5 shadow-xs">
        <div className="mb-4 flex items-center justify-between">
          <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-[#667085]">
            Choose Booking Option
          </span>
          <span className="rounded-full bg-[#F6F6F6] px-2.5 py-0.5 text-[11px] font-medium text-[#333333]">
            Tap to compare
          </span>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <button
            type="button"
            onClick={() => onChangeMode("shared")}
            aria-pressed={mode === "shared"}
            className={cn(
              "flex flex-col justify-between rounded-xl border p-4 text-left transition-all",
              mode === "shared"
                ? "border-[#236BFE] bg-[#EAF2FF]/65 ring-1 ring-[#236BFE]"
                : "border-[#E8ECF2] bg-[#F8F9FB] hover:border-[#CBCBCB]"
            )}
          >
            <div className="flex items-center justify-between">
              <span
                className={cn(
                  "flex h-9 w-9 items-center justify-center rounded-lg",
                  mode === "shared"
                    ? "bg-[#236BFE] text-white"
                    : "bg-white text-[#101828]"
                )}
              >
                <Users className="h-4 w-4" />
              </span>
              {mode === "shared" && (
                <span className="rounded-full bg-[#16A36A]/15 px-2 py-0.5 text-[10px] font-semibold text-[#16A36A]">
                  Selected
                </span>
              )}
            </div>
            <div className="mt-3">
              <p className="text-sm font-semibold text-[#101828]">Shared Taxi</p>
              <p className="mt-1 text-xs leading-relaxed text-[#667085]">
                Reserve 1 or more individual seats along your route segment.
              </p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onChangeMode("full")}
            aria-pressed={mode === "full"}
            className={cn(
              "flex flex-col justify-between rounded-xl border p-4 text-left transition-all",
              mode === "full"
                ? "border-[#101828] bg-[#101828] text-white ring-1 ring-[#101828]"
                : "border-[#E8ECF2] bg-[#F8F9FB] text-[#101828] hover:border-[#CBCBCB]"
            )}
          >
            <div className="flex items-center justify-between">
              <span
                className={cn(
                  "flex h-9 w-9 items-center justify-center rounded-lg",
                  mode === "full"
                    ? "bg-white text-[#101828]"
                    : "bg-white text-[#101828]"
                )}
              >
                <CarTaxiFront className="h-4 w-4" />
              </span>
              {mode === "full" && (
                <span className="rounded-full bg-white/15 px-2 py-0.5 text-[10px] font-semibold text-[#72C8FF]">
                  Selected
                </span>
              )}
            </div>
            <div className="mt-3">
              <p className="text-sm font-semibold">Full Taxi</p>
              <p
                className={cn(
                  "mt-1 text-xs leading-relaxed",
                  mode === "full" ? "text-[#D5D9EA]" : "text-[#667085]"
                )}
              >
                Book the entire vehicle privately for family or solo travel.
              </p>
            </div>
          </button>
        </div>

        {/* Live seat visual strip */}
        <div className="mt-4 flex items-center justify-between rounded-lg bg-[#F6F6F6] px-3.5 py-2.5">
          <span className="text-xs font-medium text-[#333333]">
            {mode === "shared"
              ? "1 seat reserved · Other seats open on non-overlapping stretches"
              : "All 4 passenger seats reserved exclusively for your trip"}
          </span>
          <div className="flex items-center gap-1" aria-hidden="true">
            {[0, 1, 2, 3].map((seatIdx) => {
              const occupied = mode === "full" || seatIdx === 0;
              return (
                <span
                  key={seatIdx}
                  className={cn(
                    "h-3 w-3 rounded-xs",
                    occupied ? "bg-[#236BFE]" : "border border-[#CBCBCB] bg-white"
                  )}
                />
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

function StepThreeVisual({ mode }: { mode: RideChoiceMode }) {
  const [previewConfirmed, setPreviewConfirmed] = useState(false);

  return (
    <div className="rounded-2xl bg-[#F6F6F6] p-5 sm:p-7">
      <div className="rounded-xl border border-[#E8ECF2] bg-white p-5 shadow-xs">
        <div className="flex items-center justify-between border-b border-[#E8ECF2] pb-3">
          <div>
            <p className="font-mono text-[11px] font-medium uppercase tracking-wider text-[#667085]">
              Booking Summary · Demo Preview
            </p>
            <p className="mt-0.5 text-sm font-semibold text-[#101828]">
              {mode === "shared"
                ? "Bhavnagar → Dhandhuka (Segment)"
                : "Bhavnagar → Ahmedabad (Direct)"}
            </p>
          </div>
          <span className="rounded-full bg-[#EAF2FF] px-2.5 py-1 text-[11px] font-semibold text-[#236BFE]">
            {mode === "shared" ? "Shared Seat" : "Entire Taxi"}
          </span>
        </div>

        <dl className="mt-3.5 space-y-2 text-xs">
          <div className="flex items-center justify-between text-[#333333]">
            <dt>Selected stretch</dt>
            <dd className="font-medium text-[#101828]">
              {mode === "shared" ? "Partway stop along highway" : "Full corridor"}
            </dd>
          </div>
          <div className="flex items-center justify-between text-[#333333]">
            <dt>Reservation</dt>
            <dd className="font-medium text-[#101828]">
              {mode === "shared" ? "1 Passenger Seat" : "Full Vehicle (4 seats)"}
            </dd>
          </div>
          <div className="flex items-center justify-between border-t border-dashed border-[#E8ECF2] pt-2 text-[#101828]">
            <dt className="font-semibold">Fare calculation</dt>
            <dd className="font-semibold text-[#236BFE]">
              Based on your distance (Preview)
            </dd>
          </div>
        </dl>

        <button
          type="button"
          onClick={() => setPreviewConfirmed((prev) => !prev)}
          className={cn(
            "mt-4 inline-flex w-full items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-xs font-semibold transition-colors",
            previewConfirmed
              ? "bg-[#16A36A] text-white"
              : "bg-[#101828] text-white hover:bg-black"
          )}
        >
          {previewConfirmed ? (
            <>
              <Check className="h-4 w-4" />
              <span>Summary Reviewed (Demo Only)</span>
            </>
          ) : (
            <span>Preview Booking Confirmation</span>
          )}
        </button>
      </div>
    </div>
  );
}

function StepFourVisual() {
  return (
    <div className="rounded-2xl bg-[#F6F6F6] p-5 sm:p-7">
      <div className="rounded-xl border border-[#E8ECF2] bg-white p-5 shadow-xs">
        <div className="mb-3 flex items-center justify-between">
          <div className="inline-flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#16A36A]/15 text-[#16A36A]">
              <ShieldCheck className="h-4 w-4" />
            </span>
            <div>
              <p className="text-xs font-semibold text-[#101828]">
                Verified Driver · Illustrative View
              </p>
              <p className="text-[11px] text-[#667085]">
                Meet at pickup point &amp; follow route progress
              </p>
            </div>
          </div>
          <Navigation className="h-4 w-4 text-[#236BFE]" />
        </div>

        <svg
          viewBox="0 0 360 132"
          fill="none"
          className="h-auto w-full rounded-lg bg-[#EAF2FF]/70"
          aria-label="Illustration of a taxi travelling along the selected highway route"
        >
          <rect width="360" height="132" rx="10" fill="#EAF2FF" />
          {/* Curved road */}
          <path
            d="M22 92 C108 92, 134 44, 212 44 C268 44, 294 76, 338 76"
            stroke="#101828"
            strokeWidth="18"
            strokeLinecap="round"
          />
          <path
            d="M22 92 C108 92, 134 44, 212 44 C268 44, 294 76, 338 76"
            stroke="#FFFFFF"
            strokeWidth="2.5"
            strokeDasharray="8 8"
            strokeLinecap="round"
          />
          {/* Completed segment highlight */}
          <path
            d="M22 92 C108 92, 134 44, 212 44"
            stroke="#236BFE"
            strokeWidth="4"
            strokeLinecap="round"
          />
          {/* Origin and destination pins */}
          <circle cx="28" cy="92" r="7" fill="#101828" stroke="#FFFFFF" strokeWidth="2.5" />
          <circle cx="332" cy="76" r="7" fill="#16A36A" stroke="#FFFFFF" strokeWidth="2.5" />

          {/* Moving taxi positioned mid-route */}
          <g transform="translate(184, 22)">
            <rect x="0" y="10" width="52" height="22" rx="7" fill="#F5B800" stroke="#101828" strokeWidth="2" />
            <path d="M11 10 L17 2 L35 2 L41 10 Z" fill="#FFFFFF" stroke="#101828" strokeWidth="2" />
            <circle cx="13" cy="32" r="5" fill="#101828" />
            <circle cx="39" cy="32" r="5" fill="#101828" />
          </g>
        </svg>
      </div>
    </div>
  );
}

export function TaxiHowItWorksSection() {
  const [rideChoiceMode, setRideChoiceMode] = useState<RideChoiceMode>("shared");
  const [demoStage, setDemoStage] = useState<DemoStage>(1);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (!isPlaying) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      return;
    }

    const timer = window.setTimeout(() => {
      if (demoStage < 2) {
        setDemoStage((prev) => (prev + 1) as DemoStage);
      } else {
        setIsPlaying(false);
      }
    }, 1800);

    return () => window.clearTimeout(timer);
  }, [isPlaying, demoStage]);

  const currentStage = differentiatorStops[demoStage];

  const handlePlayAnimation = () => {
    if (demoStage === 2) {
      setDemoStage(0);
    }
    setIsPlaying((prev) => !prev);
  };

  return (
    <section
      id="taxi-how-it-works"
      className="border-t border-[#E8ECF2] bg-white py-16 text-[#101828] sm:py-24"
    >
      <PageContainer>
        {/* 1. Section Heading (Order 1) */}
        <div className="max-w-2xl space-y-3">
          <span className="font-mono text-xs font-medium uppercase tracking-wider text-[#236BFE]">
            How Sathi Taxi Works
          </span>
          <h2 className="font-display text-3xl font-semibold tracking-[-0.025em] text-[#101828] sm:text-4xl lg:text-[42px] lg:leading-[1.12]">
            Your Ride, Made Simple.
          </h2>
          <p className="text-base leading-relaxed text-[#333333] sm:text-lg">
            From choosing your route to reaching your destination, Sathi makes
            every taxi journey simple and flexible.
          </p>
          <p className="text-sm text-[#667085]">
            A simpler way to book your next journey.
          </p>
        </div>

        {/* 2–5. Alternating 4-Step Journey Timeline (Order 2–5) */}
        <div className="relative mt-14 space-y-12 sm:mt-16 lg:space-y-16">
          {/* Mobile left rail (mirrors HowItWorksExperience) */}
          <div
            aria-hidden="true"
            className="absolute bottom-6 left-2 top-3 w-px bg-[#CBCBCB] lg:hidden"
          />
          {/* Desktop center timeline rail */}
          <div
            aria-hidden="true"
            className="hidden lg:absolute lg:bottom-8 lg:left-1/2 lg:top-8 lg:block lg:w-px lg:-translate-x-1/2 lg:bg-[#CBCBCB]"
          />

          {journeySteps.map((step, index) => {
            const textOnLeft = index % 2 === 0;

            const textBlock = (
              <div className="space-y-3">
                <span className="inline-flex items-center rounded-full bg-[#F6F6F6] px-3 py-1 font-mono text-xs font-semibold text-[#101828]">
                  Step {step.number}
                </span>
                <h3 className="font-display text-2xl font-semibold tracking-[-0.02em] text-[#101828]">
                  {step.title}
                </h3>
                <p className="text-base leading-relaxed text-[#333333]">
                  {step.description}
                </p>
              </div>
            );

            const visualBlock =
              step.number === "01" ? (
                <StepOneVisual />
              ) : step.number === "02" ? (
                <StepTwoVisual
                  mode={rideChoiceMode}
                  onChangeMode={setRideChoiceMode}
                />
              ) : step.number === "03" ? (
                <StepThreeVisual mode={rideChoiceMode} />
              ) : (
                <StepFourVisual />
              );

            return (
              <div
                key={step.number}
                className="relative grid items-center gap-6 pl-8 lg:grid-cols-11 lg:gap-8 lg:pl-0"
              >
                {/* Mobile square node */}
                <span
                  aria-hidden="true"
                  className="absolute left-1 top-2.5 h-2.5 w-2.5 bg-[#101828] lg:hidden"
                />

                {/* Left desktop slot */}
                <div
                  className={cn(
                    "lg:col-span-5",
                    !textOnLeft && "order-2 lg:order-none"
                  )}
                >
                  {textOnLeft ? textBlock : visualBlock}
                </div>

                {/* Center desktop square timeline marker */}
                <div className="hidden lg:col-span-1 lg:flex lg:justify-center">
                  <span
                    aria-hidden="true"
                    className="relative z-10 flex h-8 w-8 items-center justify-center rounded-full border border-[#CBCBCB] bg-white"
                  >
                    <span className="h-2.5 w-2.5 bg-[#101828]" />
                  </span>
                </div>

                {/* Right desktop slot */}
                <div
                  className={cn(
                    "lg:col-span-5",
                    !textOnLeft && "order-1 lg:order-none"
                  )}
                >
                  {textOnLeft ? visualBlock : textBlock}
                </div>
              </div>
            );
          })}
        </div>

        {/* 6. Sathi Differentiator — One Taxi. Multiple Destinations. (Order 6) */}
        <div className="mt-20 rounded-2xl border border-[#E8ECF2] bg-[#F8F9FB] p-6 sm:p-10">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl space-y-2">
              <span className="font-mono text-xs font-medium uppercase tracking-wider text-[#236BFE]">
                Sathi Differentiator · Segment-Based Shared Taxi
              </span>
              <h3 className="font-display text-2xl font-semibold tracking-[-0.025em] text-[#101828] sm:text-3xl">
                One Taxi. Multiple Destinations.
              </h3>
              <p className="text-sm leading-relaxed text-[#333333] sm:text-base">
                Same taxi, different journeys. Each passenger pays for their own
                travel distance.
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePlayAnimation}
                className="inline-flex items-center gap-2 rounded-lg bg-[#101828] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-black"
              >
                <Play className="h-3.5 w-3.5" />
                <span>{isPlaying ? "Pause Journey" : "Animate Route"}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsPlaying(false);
                  setDemoStage(0);
                }}
                aria-label="Reset route demonstration"
                className="inline-flex items-center justify-center rounded-lg border border-[#E8ECF2] bg-white p-2 text-[#101828] transition-colors hover:bg-[#EFEFEF]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {/* Interactive Animated Route Strip: Bhavnagar -> Dhandhuka -> Ahmedabad */}
          <div className="mt-8 rounded-xl border border-[#E8ECF2] bg-white p-5 sm:p-6">
            <div className="relative pt-10 pb-2">
              {/* Background Track */}
              <div
                aria-hidden="true"
                className="absolute left-[10%] right-[10%] top-[46px] h-1.5 rounded-full bg-[#E8ECF2]"
              />
              {/* Active Segment Highlight */}
              <div
                aria-hidden="true"
                className="absolute left-[10%] top-[46px] h-1.5 rounded-full bg-[#236BFE] transition-all duration-500"
                style={{
                  width:
                    demoStage === 0 ? "0%" : demoStage === 1 ? "40%" : "80%",
                }}
              />

              {/* Moving Taxi Pill */}
              <div
                className="absolute top-0 -translate-x-1/2 transition-all duration-500"
                style={{ left: `${currentStage.taxiProgressPercent}%` }}
              >
                <div className="inline-flex items-center gap-1.5 rounded-full bg-[#101828] px-3 py-1 text-[11px] font-semibold text-white shadow-sm">
                  <CarFront className="h-3.5 w-3.5 text-[#F5B800]" />
                  <span>{currentStage.seatLabel}</span>
                </div>
              </div>

              {/* Three Stop Buttons */}
              <div className="relative z-10 grid grid-cols-3 gap-2">
                {differentiatorStops.map((stop) => {
                  const isActive = demoStage === stop.id;
                  const isPassed = demoStage > stop.id;
                  return (
                    <button
                      key={stop.city}
                      type="button"
                      onClick={() => {
                        setIsPlaying(false);
                        setDemoStage(stop.id);
                      }}
                      className="group flex flex-col items-center text-center focus:outline-none"
                    >
                      <span
                        className={cn(
                          "flex h-5 w-5 items-center justify-center rounded-full border-2 transition-colors",
                          isActive
                            ? "border-[#236BFE] bg-[#236BFE] ring-4 ring-[#EAF2FF]"
                            : isPassed
                              ? "border-[#16A36A] bg-[#16A36A]"
                              : "border-[#CBCBCB] bg-white group-hover:border-[#101828]"
                        )}
                      />
                      <span
                        className={cn(
                          "mt-2.5 text-sm font-semibold sm:text-base",
                          isActive ? "text-[#101828]" : "text-[#333333]"
                        )}
                      >
                        {stop.city}
                      </span>
                      <span className="text-[11px] text-[#667085]">
                        {stop.kmLabel}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Segment Breakdown Rows (Passenger A & Passenger B) */}
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <div
                className={cn(
                  "rounded-lg border p-3.5 transition-colors",
                  demoStage === 0
                    ? "border-[#236BFE]/40 bg-[#EAF2FF]/60"
                    : "border-[#E8ECF2] bg-[#F8F9FB]"
                )}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[#101828]">
                    Passenger A
                  </span>
                  <span className="font-mono text-[11px] font-medium text-[#236BFE]">
                    Bhavnagar → Dhandhuka
                  </span>
                </div>
                <p className="mt-1 text-xs text-[#667085]">
                  {currentStage.passengerAStatus}
                </p>
              </div>

              <div
                className={cn(
                  "rounded-lg border p-3.5 transition-colors",
                  demoStage >= 1
                    ? "border-[#16A36A]/40 bg-[#E9F7F2]/70"
                    : "border-[#E8ECF2] bg-[#F8F9FB]"
                )}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[#101828]">
                    Passenger B
                  </span>
                  <span className="font-mono text-[11px] font-medium text-[#16A36A]">
                    Dhandhuka → Ahmedabad
                  </span>
                </div>
                <p className="mt-1 text-xs text-[#667085]">
                  {currentStage.passengerBStatus}
                </p>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#E8ECF2] pt-3 text-xs">
              <p className="font-medium text-[#101828]">
                {currentStage.headline} —{" "}
                <span className="font-normal text-[#667085]">
                  {currentStage.detail}
                </span>
              </p>
              <span className="font-mono text-[11px] text-[#667085]">
                Demo illustration
              </span>
            </div>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
