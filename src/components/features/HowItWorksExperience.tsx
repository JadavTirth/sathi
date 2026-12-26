"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Bike,
  CarFront,
  Compass,
  Loader2,
  QrCode,
  Route,
  Users,
  Wallet,
  X,
} from "lucide-react";
import { PageContainer } from "@/components/layout/PageContainer";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { AppDownloadModal } from "@/components/common/AppDownloadModal";
import { driverWorkflowSteps, passengerWorkflowSteps } from "@/data/platform";
import { calculateCostSharing } from "@/lib/costSharing";
import type { PlaceSuggestion } from "@/app/api/maps/autocomplete/route";
import type { WorkflowStep } from "@/types";
import { cn } from "@/lib/utils";

interface QuickRouteLookup {
  originName: string;
  destinationName: string;
  distanceKm: number;
  distanceText: string;
  durationText: string;
}

function StepIllustration({ step, mode }: { step: number; mode: "driver" | "passenger" }) {
  const accent = mode === "driver" ? "#236BFE" : "#16A36A";
  const variant = step % 5;

  return (
    <div className="flex aspect-video w-full items-center justify-center overflow-hidden rounded-xl bg-[#F6F6F6] p-5">
      <svg
        viewBox="0 0 320 180"
        fill="none"
        className="h-full w-full max-w-[290px]"
        aria-hidden="true"
      >
        <rect x="12" y="12" width="296" height="156" rx="14" fill="#FFFFFF" />
        {variant === 1 && (
          <>
            <rect x="34" y="34" width="112" height="112" rx="16" fill="#101828" />
            <rect x="46" y="48" width="88" height="10" rx="5" fill="#72C8FF" opacity="0.7" />
            <circle cx="90" cy="94" r="22" fill={accent} opacity="0.2" />
            <circle cx="90" cy="90" r="10" fill={accent} />
            <path d="M72 118c4-9 32-9 36 0" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" />
            <rect x="168" y="48" width="114" height="14" rx="7" fill="#E8ECF2" />
            <rect x="168" y="74" width="90" height="10" rx="5" fill="#F1F3F6" />
            <rect x="168" y="102" width="96" height="28" rx="8" fill={accent} />
          </>
        )}
        {variant === 2 && (
          <>
            <path d="M36 132 C92 128, 128 54, 184 54 C228 54, 246 96, 284 92" stroke="#E8ECF2" strokeWidth="14" strokeLinecap="round" />
            <path d="M36 132 C92 128, 128 54, 184 54 C228 54, 246 96, 284 92" stroke={accent} strokeWidth="4" strokeLinecap="round" strokeDasharray="8 6" />
            <circle cx="48" cy="130" r="9" fill="#101828" />
            <circle cx="184" cy="54" r="9" fill={accent} />
            <circle cx="276" cy="92" r="9" fill="#F5B800" />
            <rect x="134" y="104" width="112" height="32" rx="10" fill="#F6F6F6" />
            <rect x="146" y="116" width="62" height="8" rx="4" fill="#101828" />
          </>
        )}
        {variant === 3 && (
          <>
            <rect x="34" y="118" width="252" height="24" rx="6" fill="#101828" />
            <line x1="56" y1="130" x2="264" y2="130" stroke="#F8F9FB" strokeWidth="2.5" strokeDasharray="10 10" />
            <rect x="92" y="72" width="116" height="36" rx="10" fill={accent} />
            <path d="M112 72 L128 50 L176 50 L194 72 Z" fill="#101828" />
            <circle cx="120" cy="108" r="12" fill="#101828" />
            <circle cx="180" cy="108" r="12" fill="#101828" />
            <circle cx="120" cy="108" r="5" fill="#E8ECF2" />
            <circle cx="180" cy="108" r="5" fill="#E8ECF2" />
          </>
        )}
        {variant === 4 && (
          <>
            <rect x="40" y="38" width="70" height="30" rx="8" fill="#101828" />
            <rect x="125" y="38" width="70" height="30" rx="8" fill={accent} />
            <rect x="210" y="38" width="70" height="30" rx="8" fill="#E8ECF2" />
            <rect x="40" y="84" width="240" height="18" rx="9" fill="#F6F6F6" />
            <rect x="40" y="84" width="152" height="18" rx="9" fill={accent} opacity="0.25" />
            <rect x="40" y="116" width="160" height="12" rx="6" fill="#E8ECF2" />
          </>
        )}
        {variant === 0 && (
          <>
            <rect x="44" y="34" width="232" height="112" rx="12" fill="#F6F6F6" />
            <circle cx="90" cy="78" r="22" fill="#FFFFFF" />
            <circle cx="90" cy="73" r="8" fill="#101828" />
            <path d="M76 92c3-7 25-7 28 0" stroke="#101828" strokeWidth="3.5" strokeLinecap="round" />
            <rect x="130" y="58" width="114" height="14" rx="7" fill="#101828" />
            <rect x="130" y="82" width="78" height="10" rx="5" fill="#98A2B3" />
            <rect x="130" y="106" width="94" height="22" rx="11" fill="#F5B800" />
          </>
        )}
      </svg>
    </div>
  );
}

function usePlaceAutocomplete(query: string, isOpen: boolean) {
  const [suggestions, setSuggestions] = useState<PlaceSuggestion[]>([]);

  useEffect(() => {
    const trimmed = query.trim();
    if (!isOpen || trimmed.length < 2) return;

    const controller = new AbortController();
    const timer = window.setTimeout(async () => {
      try {
        const res = await fetch(
          `/api/maps/autocomplete?q=${encodeURIComponent(trimmed)}`,
          { signal: controller.signal }
        );
        if (!res.ok) return;
        const data = (await res.json()) as {
          configured?: boolean;
          suggestions?: PlaceSuggestion[];
        };
        if (data.configured && Array.isArray(data.suggestions)) {
          setSuggestions(data.suggestions);
        } else {
          setSuggestions([]);
        }
      } catch {
        if (!controller.signal.aborted) setSuggestions([]);
      }
    }, 220);

    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [query, isOpen]);

  return isOpen && query.trim().length >= 2 ? suggestions : [];
}

const suggestions = [
  {
    title: "For Drivers",
    description:
      "Publish routes, empty seats, booking mode, and weekly schedules.",
    href: "/drivers",
    icon: CarFront,
  },
  {
    title: "For Passengers",
    description:
      "Join overlapping rides, inspect verified details, and book seats.",
    href: "/passengers",
    icon: Users,
  },
  {
    title: "City, Local & Airport Trips",
    description:
      "Discover intercity highways, village stops, and airport corridors.",
    href: "/travel",
    icon: Compass,
  },
  {
    title: "Smart Route Matching",
    description:
      "Explore intermediate stops, alternative roads, and segment reuse.",
    href: "/route-matching",
    icon: Route,
  },
  {
    title: "Cost Sharing",
    description:
      "See how per-kilometre fuel expense sharing is calculated.",
    href: "/cost-sharing",
    icon: Wallet,
  },
  {
    title: "Bike & Short Trips",
    description:
      "Share a two-wheeler or car seat for local trips up to 50 km.",
    href: "/travel",
    icon: Bike,
  },
];

function getStepInlineLinks(step: WorkflowStep, mode: "driver" | "passenger") {
  if (mode === "driver" && step.step === 2) {
    return { label: "Verification safety rules", href: "/safety" };
  }
  if (mode === "driver" && step.step === 5) {
    return { label: "How road matching works", href: "/route-matching" };
  }
  if (mode === "passenger" && step.step === 5) {
    return { label: "Explore segment matching", href: "/route-matching" };
  }
  if (mode === "passenger" && step.step === 6) {
    return { label: "See safety verification", href: "/safety" };
  }
  if (mode === "passenger" && step.step === 8) {
    return { label: "Cost-sharing formula", href: "/cost-sharing" };
  }
  return null;
}

export function HowItWorksExperience() {
  const [pickup, setPickup] = useState("Ahmedabad");
  const [pickupId, setPickupId] = useState<string | undefined>();
  const [dropoff, setDropoff] = useState("Sihor");
  const [dropoffId, setDropoffId] = useState<string | undefined>();
  const [openField, setOpenField] = useState<"pickup" | "dropoff" | null>(null);
  const [isLookingUp, setIsLookingUp] = useState(false);
  const [lookupError, setLookupError] = useState<string | null>(null);
  const [lookupResult, setLookupResult] = useState<QuickRouteLookup | null>(null);

  const [activeWorkflow, setActiveWorkflow] = useState<"passenger" | "driver">(
    "passenger"
  );
  const [appModalOpen, setAppModalOpen] = useState(false);

  const pickupSuggestions = usePlaceAutocomplete(pickup, openField === "pickup");
  const dropoffSuggestions = usePlaceAutocomplete(dropoff, openField === "dropoff");

  const handleHeroLookup = async (e: FormEvent) => {
    e.preventDefault();
    setOpenField(null);
    setLookupError(null);

    const cleanPickup = pickup.trim();
    const cleanDropoff = dropoff.trim();
    if (cleanPickup.length < 2 || cleanDropoff.length < 2) {
      setLookupError("Enter both a pickup location and a destination.");
      setLookupResult(null);
      return;
    }

    setIsLookingUp(true);
    try {
      const res = await fetch("/api/maps/distance", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          origin: cleanPickup,
          destination: cleanDropoff,
          originPlaceId: pickupId,
          destinationPlaceId: dropoffId,
        }),
      });
      const data = (await res.json()) as Partial<QuickRouteLookup> & {
        configured?: boolean;
        error?: string;
      };
      if (!res.ok) {
        setLookupResult(null);
        setLookupError(data.error || "Unable to compute corridor distance.");
        return;
      }
      if (data.configured && typeof data.distanceKm === "number") {
        setLookupResult({
          originName: data.originName || cleanPickup,
          destinationName: data.destinationName || cleanDropoff,
          distanceKm: data.distanceKm,
          distanceText: data.distanceText || `${data.distanceKm} km`,
          durationText: data.durationText || "",
        });
      } else {
        setLookupResult(null);
        setLookupError(
          "Live road distance lookup requires Google Maps configuration; preview segment demos on Route Matching."
        );
      }
    } catch {
      setLookupResult(null);
      setLookupError("Unable to reach route service right now.");
    } finally {
      setIsLookingUp(false);
    }
  };

  const steps =
    activeWorkflow === "passenger" ? passengerWorkflowSteps : driverWorkflowSteps;

  const costExample = lookupResult
    ? calculateCostSharing({
        routeDistanceKm: Math.max(lookupResult.distanceKm, 40),
        passengerDistanceKm: lookupResult.distanceKm,
        perKmRate: 5,
        platformFeePct: 10,
      })
    : null;

  return (
    <div className="bg-white text-[#101828]">
      {/* 1. Editorial Split Hero (Uber How-It-Works Structure) */}
      <section className="bg-white pt-8 pb-16 sm:pt-12 sm:pb-20">
        <PageContainer>
          <Breadcrumbs items={[{ label: "How It Works" }]} />

          <div className="mt-4 grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Left column */}
            <div className="space-y-6 lg:col-span-5">
              <h1 className="font-display text-4xl font-semibold leading-[1.08] tracking-[-0.03em] text-[#101828] sm:text-5xl lg:text-[52px]">
                How Sathi works
              </h1>
              <p className="text-base leading-relaxed text-[#333333]">
                Whether you are offering empty seats on a drive you already
                planned or joining partway along a highway, Sathi matches
                people moving along the same road and divides fuel costs fairly.
              </p>

              {/* Stacked location widget with vertical pickup-to-dropoff line */}
              <form onSubmit={handleHeroLookup} className="space-y-3 pt-1">
                <div className="relative space-y-2.5">
                  {/* Connecting vertical rail between circle and square */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute left-[19px] top-7 bottom-7 z-10 w-px bg-[#101828]"
                  />

                  {/* Pickup */}
                  <div className="relative">
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute left-4 top-1/2 z-20 h-2.5 w-2.5 -translate-y-1/2 rounded-full bg-[#101828]"
                    />
                    <input
                      type="text"
                      aria-label="Enter pickup location"
                      value={pickup}
                      onFocus={() => setOpenField("pickup")}
                      onBlur={() => setTimeout(() => setOpenField(null), 160)}
                      onChange={(e) => {
                        setPickup(e.target.value);
                        setPickupId(undefined);
                        setOpenField("pickup");
                      }}
                      placeholder="Enter pickup location"
                      autoComplete="off"
                      className="h-12 w-full rounded-lg bg-[#F6F6F6] pl-10 pr-10 text-sm font-medium text-[#101828] placeholder:text-[#667085] focus:bg-[#EFEFEF] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#101828]"
                    />
                    {pickup && (
                      <button
                        type="button"
                        onClick={() => {
                          setPickup("");
                          setPickupId(undefined);
                          setLookupResult(null);
                        }}
                        aria-label="Clear pickup location"
                        className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-[#667085] hover:text-[#101828]"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    )}

                    {openField === "pickup" && pickupSuggestions.length > 0 && (
                      <ul
                        role="listbox"
                        aria-label="Pickup suggestions"
                        className="absolute left-0 right-0 top-full z-30 mt-1 max-h-52 overflow-y-auto rounded-lg border border-[#E8ECF2] bg-white p-1 shadow-xl"
                      >
                        {pickupSuggestions.map((item) => (
                          <li key={item.placeId}>
                            <button
                              type="button"
                              onMouseDown={(e) => {
                                e.preventDefault();
                                setPickup(item.fullName);
                                setPickupId(item.placeId);
                                setOpenField(null);
                              }}
                              className="w-full rounded-md px-3 py-2 text-left text-sm text-[#101828] hover:bg-[#F6F6F6]"
                            >
                              <span className="block font-medium">
                                {item.mainText}
                              </span>
                              {item.secondaryText && (
                                <span className="block text-xs text-[#667085]">
                                  {item.secondaryText}
                                </span>
                              )}
                            </button>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  {/* Destination */}
                  <div className="relative">
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute left-4 top-1/2 z-20 h-2.5 w-2.5 -translate-y-1/2 bg-[#101828]"
                    />
                    <input
                      type="text"
                      aria-label="Enter destination"
                      value={dropoff}
                      onFocus={() => setOpenField("dropoff")}
                      onBlur={() => setTimeout(() => setOpenField(null), 160)}
                      onChange={(e) => {
                        setDropoff(e.target.value);
                        setDropoffId(undefined);
                        setOpenField("dropoff");
                      }}
                      placeholder="Enter destination"
                      autoComplete="off"
                      className="h-12 w-full rounded-lg bg-[#F6F6F6] pl-10 pr-10 text-sm font-medium text-[#101828] placeholder:text-[#667085] focus:bg-[#EFEFEF] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#101828]"
                    />
                    {dropoff && (
                      <button
                        type="button"
                        onClick={() => {
                          setDropoff("");
                          setDropoffId(undefined);
                          setLookupResult(null);
                        }}
                        aria-label="Clear destination"
                        className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-[#667085] hover:text-[#101828]"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    )}

                    {openField === "dropoff" && dropoffSuggestions.length > 0 && (
                      <ul
                        role="listbox"
                        aria-label="Destination suggestions"
                        className="absolute left-0 right-0 top-full z-30 mt-1 max-h-52 overflow-y-auto rounded-lg border border-[#E8ECF2] bg-white p-1 shadow-xl"
                      >
                        {dropoffSuggestions.map((item) => (
                          <li key={item.placeId}>
                            <button
                              type="button"
                              onMouseDown={(e) => {
                                e.preventDefault();
                                setDropoff(item.fullName);
                                setDropoffId(item.placeId);
                                setOpenField(null);
                              }}
                              className="w-full rounded-md px-3 py-2 text-left text-sm text-[#101828] hover:bg-[#F6F6F6]"
                            >
                              <span className="block font-medium">
                                {item.mainText}
                              </span>
                              {item.secondaryText && (
                                <span className="block text-xs text-[#667085]">
                                  {item.secondaryText}
                                </span>
                              )}
                            </button>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="submit"
                    disabled={isLookingUp}
                    className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-[#101828] px-6 text-sm font-semibold text-white transition-colors hover:bg-black disabled:opacity-70"
                  >
                    {isLookingUp ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        <span>Checking…</span>
                      </>
                    ) : (
                      <span>See route &amp; cost</span>
                    )}
                  </button>
                  <Link
                    href="/cost-sharing"
                    className="text-sm font-medium text-[#101828] underline decoration-[#CBCBCB] underline-offset-4 hover:decoration-[#101828]"
                  >
                    Cost formula
                  </Link>
                </div>

                {(lookupResult || lookupError) && (
                  <div
                    aria-live="polite"
                    className="rounded-lg bg-[#F6F6F6] p-3.5 text-xs text-[#333333]"
                  >
                    {lookupError ? (
                      <p>{lookupError}</p>
                    ) : (
                      lookupResult &&
                      costExample && (
                        <div className="space-y-1">
                          <p className="font-semibold text-[#101828]">
                            {lookupResult.originName} →{" "}
                            {lookupResult.destinationName}
                          </p>
                          <p>
                            Road distance:{" "}
                            <strong>{lookupResult.distanceKm} km</strong> (
                            {lookupResult.distanceText})
                            {lookupResult.durationText &&
                              ` · Est. ${lookupResult.durationText}`}
                          </p>
                          <p className="text-[#667085]">
                            Illustrative contribution:{" "}
                            <strong className="text-[#101828]">
                              ₹{costExample.passengerContribution}
                            </strong>{" "}
                            (@ ₹5/km example rate, pending launch pricing)
                          </p>
                        </div>
                      )
                    )}
                  </div>
                )}
              </form>
            </div>

            {/* Right column square visual (hidden on mobile like Uber design) */}
            <div className="hidden lg:col-span-7 lg:block">
              <div className="flex aspect-square max-h-[540px] w-full items-center justify-center overflow-hidden rounded-2xl bg-[#EAF2FF] p-8">
                <svg
                  viewBox="0 0 480 480"
                  fill="none"
                  className="h-full w-full"
                  aria-label="Illustration of navigating a shared corridor route on the Sathi app"
                >
                  <rect width="480" height="480" rx="24" fill="#EAF2FF" />
                  {/* Stylized highway & city skyline behind */}
                  <rect x="38" y="130" width="44" height="150" rx="4" fill="#D5E5FD" />
                  <rect x="92" y="96" width="52" height="184" rx="4" fill="#C4DBFC" />
                  <rect x="348" y="114" width="46" height="166" rx="4" fill="#D5E5FD" />
                  <rect x="404" y="148" width="38" height="132" rx="4" fill="#C4DBFC" />
                  <path d="M0 326 Q240 278 480 330 L480 480 L0 480 Z" fill="#0B1330" />
                  <path d="M0 364 Q240 324 480 368" stroke="#FFFFFF" strokeWidth="4" strokeDasharray="16 14" opacity="0.7" />
                  {/* Smartphone frame centered */}
                  <rect x="136" y="48" width="208" height="360" rx="28" fill="#101828" />
                  <rect x="148" y="64" width="184" height="328" rx="18" fill="#FFFFFF" />
                  <rect x="208" y="56" width="64" height="6" rx="3" fill="#2A3447" />
                  {/* Route path inside screen */}
                  <rect x="164" y="84" width="152" height="162" rx="12" fill="#F6F6F6" />
                  <path d="M188 214 C204 176, 232 162, 246 138 C258 118, 274 114, 290 104" stroke="#236BFE" strokeWidth="5" strokeLinecap="round" />
                  <circle cx="188" cy="214" r="7" fill="#101828" />
                  <circle cx="246" cy="138" r="6" fill="#236BFE" />
                  <circle cx="290" cy="104" r="7" fill="#16A36A" />
                  {/* Segment pills inside screen */}
                  <rect x="164" y="262" width="152" height="38" rx="10" fill="#F6F6F6" />
                  <rect x="176" y="275" width="74" height="10" rx="5" fill="#101828" />
                  <rect x="262" y="273" width="42" height="14" rx="7" fill="#16A36A" opacity="0.2" />
                  <rect x="164" y="312" width="152" height="44" rx="10" fill="#236BFE" />
                  <rect x="196" y="329" width="88" height="10" rx="5" fill="#FFFFFF" />
                </svg>
              </div>
            </div>
          </div>
        </PageContainer>
      </section>

      {/* 2. "A quick guide to Sathi" — Borderless Vertical Timeline */}
      <section className="bg-white py-16 sm:py-20">
        <PageContainer>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-2xl space-y-2">
              <h2 className="font-display text-3xl font-semibold tracking-[-0.025em] text-[#101828] sm:text-4xl">
                A quick guide to Sathi
              </h2>
              <p className="text-base text-[#333333]">
                Switch between passenger and driver workflows to see every step
                from discovery to completion.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Workflow switcher"
              className="inline-flex rounded-lg bg-[#F6F6F6] p-1"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeWorkflow === "passenger"}
                onClick={() => setActiveWorkflow("passenger")}
                className={cn(
                  "rounded-md px-4 py-2 text-sm font-medium transition-colors",
                  activeWorkflow === "passenger"
                    ? "bg-[#101828] text-white"
                    : "text-[#333333] hover:text-[#101828]"
                )}
              >
                Passenger ({passengerWorkflowSteps.length} steps)
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeWorkflow === "driver"}
                onClick={() => setActiveWorkflow("driver")}
                className={cn(
                  "rounded-md px-4 py-2 text-sm font-medium transition-colors",
                  activeWorkflow === "driver"
                    ? "bg-[#101828] text-white"
                    : "text-[#333333] hover:text-[#101828]"
                )}
              >
                Driver ({driverWorkflowSteps.length} steps)
              </button>
            </div>
          </div>

          <div className="relative mt-14 space-y-12 lg:space-y-14">
            {/* Continuous vertical timeline rail: left-pinned on mobile, center column on desktop */}
            <div
              aria-hidden="true"
              className="absolute bottom-4 left-2 top-3 w-px bg-[#CBCBCB] lg:left-[calc(33.333%+1.25rem)]"
            />

            {steps.map((item) => {
              const inlineLink = getStepInlineLinks(item, activeWorkflow);
              return (
                <div
                  key={`${activeWorkflow}-${item.step}`}
                  className="relative grid items-start gap-6 pl-8 lg:grid-cols-12 lg:items-center lg:gap-8 lg:pl-0"
                >
                  {/* Left illustration (desktop left track, mobile top) */}
                  <div className="lg:col-span-4">
                    <StepIllustration step={item.step} mode={activeWorkflow} />
                  </div>

                  {/* Center timeline square marker */}
                  <div className="absolute left-1 top-2 lg:static lg:col-span-1 lg:flex lg:justify-center">
                    <span
                      aria-hidden="true"
                      className="block h-2.5 w-2.5 bg-[#101828]"
                    />
                  </div>

                  {/* Right step copy */}
                  <div className="space-y-2 lg:col-span-7 lg:pl-2">
                    <h3 className="text-lg font-semibold tracking-[-0.015em] text-[#101828] sm:text-xl">
                      {item.step}. {item.title}
                    </h3>
                    <p className="text-base leading-relaxed text-[#333333]">
                      {item.description}
                    </p>
                    <p className="text-sm leading-relaxed text-[#667085]">
                      {item.detail}
                      {inlineLink && (
                        <>
                          {" "}
                          <Link
                            href={inlineLink.href}
                            className="font-medium text-[#101828] underline decoration-[#101828]/40 underline-offset-4 hover:decoration-[#101828]"
                          >
                            {inlineLink.label}
                          </Link>
                          .
                        </>
                      )}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </PageContainer>
      </section>

      {/* 3. "Suggestions" — Light Gray Rounded Service Grid */}
      <section className="bg-white py-14 sm:py-20">
        <PageContainer>
          <h2 className="font-display text-3xl font-semibold tracking-[-0.025em] text-[#101828] sm:text-4xl">
            Suggestions
          </h2>

          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {suggestions.map((card) => {
              const Icon = card.icon;
              return (
                <Link
                  key={card.title}
                  href={card.href}
                  className="group flex items-center justify-between gap-4 rounded-xl bg-[#F6F6F6] p-5 transition-colors hover:bg-[#EFEFEF]"
                >
                  <div className="space-y-2.5">
                    <h3 className="text-base font-semibold text-[#101828]">
                      {card.title}
                    </h3>
                    <p className="text-xs leading-relaxed text-[#545454]">
                      {card.description}
                    </p>
                    <span className="inline-flex rounded-full bg-white px-3.5 py-1.5 text-xs font-medium text-[#101828] shadow-xs transition-colors group-hover:bg-[#101828] group-hover:text-white">
                      Details
                    </span>
                  </div>

                  <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-xl bg-white/80 text-[#101828]">
                    <Icon className="h-10 w-10 text-[#236BFE]" />
                  </div>
                </Link>
              );
            })}
          </div>
        </PageContainer>
      </section>

      {/* 4. "Explore routes online" — Feature Split */}
      <section className="bg-white py-14 sm:py-20">
        <PageContainer>
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="space-y-5 lg:col-span-5">
              <h2 className="font-display text-3xl font-semibold tracking-[-0.025em] text-[#101828] sm:text-4xl">
                Explore routes online
              </h2>
              <p className="text-base leading-relaxed text-[#333333]">
                Test how seat reuse works between intermediate towns using our{" "}
                <Link
                  href="/route-matching"
                  className="font-medium text-[#101828] underline decoration-[#101828]/40 underline-offset-4 hover:decoration-[#101828]"
                >
                  Smart Route Matching
                </Link>{" "}
                engine directly in your browser before the mobile app launches.
              </p>
              <div>
                <Link
                  href="/route-matching"
                  className="inline-flex h-12 items-center justify-center rounded-lg bg-[#101828] px-6 text-sm font-semibold text-white transition-colors hover:bg-black"
                >
                  Explore segment route engine
                </Link>
              </div>
            </div>

            <div className="hidden lg:col-span-7 lg:block">
              <div className="flex aspect-[3/2] w-full items-center justify-center overflow-hidden rounded-2xl bg-[#F6F6F6] p-8">
                <svg
                  viewBox="0 0 480 320"
                  fill="none"
                  className="h-full w-full"
                  aria-label="Desktop browser view of segment-based corridor route matching"
                >
                  <rect width="480" height="320" rx="18" fill="#F6F6F6" />
                  <rect x="44" y="34" width="392" height="252" rx="16" fill="#FFFFFF" />
                  <rect x="44" y="34" width="392" height="34" rx="16" fill="#101828" />
                  <circle cx="68" cy="51" r="4" fill="#F5B800" />
                  <circle cx="82" cy="51" r="4" fill="#72C8FF" />
                  <circle cx="96" cy="51" r="4" fill="#16A36A" />
                  <rect x="66" y="88" width="348" height="96" rx="12" fill="#EAF2FF" />
                  <line x1="94" y1="136" x2="386" y2="136" stroke="#236BFE" strokeWidth="5" strokeLinecap="round" />
                  <circle cx="94" cy="136" r="8" fill="#101828" />
                  <circle cx="194" cy="136" r="7" fill="#236BFE" />
                  <circle cx="298" cy="136" r="7" fill="#F5B800" />
                  <circle cx="386" cy="136" r="8" fill="#16A36A" />
                  <rect x="66" y="204" width="166" height="58" rx="10" fill="#F6F6F6" />
                  <rect x="82" y="220" width="94" height="10" rx="5" fill="#101828" />
                  <rect x="82" y="238" width="60" height="8" rx="4" fill="#667085" />
                  <rect x="248" y="204" width="166" height="58" rx="10" fill="#101828" />
                  <rect x="264" y="220" width="102" height="10" rx="5" fill="#FFFFFF" />
                  <rect x="264" y="238" width="70" height="8" rx="4" fill="#72C8FF" />
                </svg>
              </div>
            </div>
          </div>
        </PageContainer>
      </section>

      {/* 5. "It's easier in the apps" — Pre-Footer Light Gray Band */}
      <section className="bg-[#F6F6F6] py-16 sm:py-20">
        <PageContainer>
          <h2 className="font-display text-3xl font-semibold tracking-[-0.025em] text-[#101828] sm:text-4xl">
            It&apos;s easier in the apps
          </h2>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <button
              type="button"
              onClick={() => setAppModalOpen(true)}
              className="group flex w-full items-center justify-between gap-4 rounded-xl bg-white p-6 text-left transition-shadow hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[#101828]"
            >
              <div className="flex items-center gap-5">
                <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-xl bg-[#F6F6F6] text-[#101828] sm:h-24 sm:w-24">
                  <QrCode className="hidden h-12 w-12 sm:block" />
                  <CarFront className="h-9 w-9 sm:hidden" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-[#101828] sm:text-xl">
                    Sathi Passenger App
                  </h3>
                  <p className="mt-1 text-sm text-[#545454]">
                    Pre-launch · Android &amp; iOS release info
                  </p>
                </div>
              </div>
              <ArrowRight className="h-5 w-5 shrink-0 text-[#101828] transition-transform group-hover:translate-x-1" />
            </button>

            <button
              type="button"
              onClick={() => setAppModalOpen(true)}
              className="group flex w-full items-center justify-between gap-4 rounded-xl bg-white p-6 text-left transition-shadow hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[#101828]"
            >
              <div className="flex items-center gap-5">
                <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-xl bg-[#F6F6F6] text-[#101828] sm:h-24 sm:w-24">
                  <QrCode className="hidden h-12 w-12 sm:block" />
                  <Compass className="h-9 w-9 sm:hidden" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-[#101828] sm:text-xl">
                    Sathi Driver App
                  </h3>
                  <p className="mt-1 text-sm text-[#545454]">
                    Pre-launch · Route host release info
                  </p>
                </div>
              </div>
              <ArrowRight className="h-5 w-5 shrink-0 text-[#101828] transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        </PageContainer>
      </section>

      <AppDownloadModal
        open={appModalOpen}
        onClose={() => setAppModalOpen(false)}
      />
    </div>
  );
}
