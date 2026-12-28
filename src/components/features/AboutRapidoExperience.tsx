"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Compass,
  Layers,
  Users,
} from "lucide-react";
import { brandConfig } from "@/config/brand";
import { roadmapPhases } from "@/data/platform";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { cn } from "@/lib/utils";

const corridorVisuals = [
  {
    id: "cities",
    label: "Indian cities",
    bg: "#EAF2FF",
    accent: "#236BFE",
  },
  {
    id: "highways",
    label: "Intercity highways",
    bg: "#E9F7F2",
    accent: "#16A36A",
  },
  {
    id: "towns",
    label: "Towns & intermediate stops",
    bg: "#EEF2FA",
    accent: "#101828",
  },
  {
    id: "villages",
    label: "Corridors to villages",
    bg: "#EAF2FF",
    accent: "#236BFE",
  },
] as const;

function CorridorVisualArtwork({
  variant,
  bg,
  accent,
  label,
}: {
  variant: (typeof corridorVisuals)[number]["id"];
  bg: string;
  accent: string;
  label: string;
}) {
  return (
    <svg
      viewBox="0 0 420 340"
      fill="none"
      className="h-auto w-full"
      aria-label={label}
    >
      <rect width="420" height="340" fill={bg} />
      {variant === "cities" && (
        <>
          <rect x="44" y="96" width="54" height="148" rx="6" fill="#FFFFFF" />
          <rect x="112" y="64" width="68" height="180" rx="6" fill="#D5E4FC" />
          <rect x="194" y="112" width="58" height="132" rx="6" fill="#FFFFFF" />
          <rect x="268" y="80" width="76" height="164" rx="6" fill="#D5E4FC" />
        </>
      )}
      {variant === "highways" && (
        <>
          <path
            d="M0 198 Q140 130 280 178 T420 156 L420 260 L0 260 Z"
            fill="#CBECE0"
          />
          <circle cx="320" cy="76" r="28" fill="#72C8FF" opacity="0.55" />
        </>
      )}
      {variant === "towns" && (
        <>
          <rect x="52" y="142" width="72" height="104" rx="8" fill="#FFFFFF" />
          <rect x="148" y="116" width="84" height="130" rx="8" fill="#DCE4F5" />
          <rect x="256" y="138" width="96" height="108" rx="8" fill="#FFFFFF" />
        </>
      )}
      {variant === "villages" && (
        <>
          <path
            d="M0 212 Q160 152 300 194 T420 176 L420 260 L0 260 Z"
            fill="#D5E4FC"
          />
          <circle cx="96" cy="112" r="24" fill="#16A36A" opacity="0.2" />
          <circle cx="96" cy="112" r="10" fill="#16A36A" />
        </>
      )}

      {/* Shared bottom asphalt highway */}
      <rect x="0" y="238" width="420" height="102" fill="#0B1330" />
      <line
        x1="20"
        y1="289"
        x2="400"
        y2="289"
        stroke="#FFFFFF"
        strokeWidth="3"
        strokeDasharray="16 14"
        opacity="0.72"
      />

      {/* Shared car icon travelling corridor */}
      <g transform="translate(132, 206)">
        <rect x="10" y="26" width="136" height="32" rx="10" fill={accent} />
        <path d="M36 26 L54 4 L106 4 L124 26 Z" fill="#101828" />
        <circle cx="44" cy="58" r="13" fill="#101828" stroke="#FFFFFF" strokeWidth="3" />
        <circle cx="114" cy="58" r="13" fill="#101828" stroke="#FFFFFF" strokeWidth="3" />
      </g>

      <rect
        x="24"
        y="24"
        width="180"
        height="28"
        rx="14"
        fill="#FFFFFF"
        opacity="0.92"
      />
      <circle cx="42" cy="38" r="5" fill={accent} />
      <rect x="56" y="34" width="128" height="8" rx="4" fill="#101828" />
    </svg>
  );
}

export function AboutRapidoExperience() {
  const isDesktop = useMediaQuery("(min-width: 1024px)");
  const [stripIndex, setStripIndex] = useState(0);
  const [roadmapIndex, setRoadmapIndex] = useState(0);

  // Carousel 1 (Corridor visual strip): clamped, non-looping (3-up desktop -> 2 stops, 1-up mobile -> 4 stops)
  const stripVisibleCount = isDesktop ? 3 : 1;
  const maxStripIndex = Math.max(0, corridorVisuals.length - stripVisibleCount);
  const boundedStripIndex = Math.min(stripIndex, maxStripIndex);

  // Carousel 2 (Roadmap Phases): looping wrap-around (2-up desktop -> 6 stops, 1-up mobile -> 7 stops)
  const roadmapVisibleCount = isDesktop ? 2 : 1;
  const maxRoadmapIndex = Math.max(0, roadmapPhases.length - roadmapVisibleCount);
  const boundedRoadmapIndex = Math.min(roadmapIndex, maxRoadmapIndex);

  const handleRoadmapPrev = () => {
    setRoadmapIndex((prev) => (prev <= 0 ? maxRoadmapIndex : prev - 1));
  };

  const handleRoadmapNext = () => {
    setRoadmapIndex((prev) => (prev >= maxRoadmapIndex ? 0 : prev + 1));
  };

  return (
    <div className="overflow-x-clip bg-white text-[#101828]">
      {/* 1. Asymmetric Hero with Tilted Background Capsule & 4-Shape Collage */}
      <section className="relative isolate pt-10 pb-16 sm:pt-12 lg:pt-16 lg:pb-24">
        {/* Giant subtle tilted Sathi Ice-Blue capsule blob behind hero collage (desktop) */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-12 -z-10 hidden h-[470px] w-[820px] rotate-[200deg] rounded-[250px] bg-[#EAF2FF] opacity-85 lg:block"
        />

        <div className="mx-auto max-w-[1170px] px-5 sm:px-8">
          <Breadcrumbs items={[{ label: "About Us" }]} />

          <div className="mt-4 flex flex-col items-center gap-12 lg:flex-row lg:items-center">
            {/* Left Copy & Hero CTAs */}
            <div className="flex flex-1 flex-col items-center text-center lg:items-start lg:text-left">
              <span className="font-mono text-xs font-medium uppercase tracking-wider text-[#236BFE]">
                Vision &amp; Philosophy
              </span>
              <h1 className="mt-3 font-display text-4xl font-semibold leading-[1.12] tracking-[-0.03em] text-[#101828] sm:text-5xl">
                People are already travelling on the same roads.
              </h1>
              <p className="mt-4 max-w-md text-base leading-relaxed text-[#667085] sm:text-lg">
                {brandConfig.name} exists to connect empty seats in private
                vehicles with fellow travellers heading along the same
                corridor—across Indian cities, highways, towns, and intermediate
                villages.
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
                <Link
                  href="/careers"
                  className="inline-flex h-11 items-center justify-center rounded-[20px] bg-[#236BFE] px-6 text-sm font-semibold text-white transition-opacity hover:opacity-90"
                >
                  View Careers
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-[20px] border border-[#E8ECF2] bg-white px-5 text-sm font-medium text-[#101828] transition-colors hover:bg-[#F8F9FB]"
                >
                  <span>Investor &amp; Partner Enquiries</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            {/* Right 4-Shape Staggered Asymmetric Collage (Rapido proportions in Sathi palette) */}
            <div className="relative h-64 w-[264px] shrink-0 sm:h-72 sm:w-[300px] lg:h-[464px] lg:w-[464px]">
              {/* Top-left rounded frame with sharp bottom-right corner */}
              <div className="absolute left-0 top-0 h-[156px] w-[118px] overflow-hidden rounded-[60px_60px_5px_60px] border border-[#E8ECF2] bg-white shadow-sm sm:h-[172px] sm:w-[132px] lg:h-[244px] lg:w-[180px] lg:rounded-[92px_92px_5px_92px]">
                <svg
                  viewBox="0 0 180 244"
                  fill="none"
                  className="h-full w-full"
                  aria-label="Shared passenger seat corridor"
                >
                  <rect width="180" height="244" fill="#F8F9FB" />
                  <circle cx="90" cy="86" r="28" fill="#101828" />
                  <path d="M52 162 C56 122, 124 122, 128 162" fill="#236BFE" />
                  <rect x="24" y="172" width="132" height="40" rx="12" fill="#FFFFFF" stroke="#E8ECF2" />
                  <circle cx="46" cy="192" r="6" fill="#16A36A" />
                  <rect x="62" y="188" width="76" height="8" rx="4" fill="#101828" />
                </svg>
              </div>

              {/* Top-right accent pill with sharp bottom-left */}
              <div
                aria-hidden="true"
                className="absolute left-[130px] top-0 h-[34px] w-[78px] rounded-[20px_20px_20px_5px] bg-[#72C8FF] sm:left-[144px] lg:left-[192px] lg:h-[50px] lg:w-[128px] lg:rounded-[29px_29px_29px_5px] lg:bg-white lg:shadow-xs"
              />

              {/* Bottom-left vertical accent pill with sharp top-right */}
              <div
                aria-hidden="true"
                className="absolute left-[68px] top-[166px] h-[72px] w-[42px] rounded-[26px_5px_26px_26px] bg-[#72C8FF] sm:left-[80px] sm:top-[184px] lg:left-[130px] lg:top-[256px] lg:h-[186px] lg:w-[50px] lg:rounded-[39px_5px_39px_39px] lg:bg-[#236BFE]"
              />

              {/* Bottom-right tall main frame with sharp top-left */}
              <div className="absolute left-[130px] top-[44px] h-[196px] w-[132px] overflow-hidden rounded-[5px_64px_64px_64px] bg-[#0B1330] shadow-lg sm:left-[144px] sm:h-[214px] sm:w-[152px] lg:left-[192px] lg:top-[60px] lg:h-[404px] lg:w-[272px] lg:rounded-[5px_92px_92px_92px]">
                <svg
                  viewBox="0 0 272 404"
                  fill="none"
                  className="h-full w-full"
                  aria-label="Sathi highway carpool vehicle corridor illustration"
                >
                  <rect width="272" height="404" fill="#0B1330" />
                  <circle cx="198" cy="78" r="34" fill="#236BFE" opacity="0.28" />
                  <path d="M0 246 Q136 202 272 238 L272 404 L0 404 Z" fill="#152144" />
                  <line
                    x1="18"
                    y1="312"
                    x2="254"
                    y2="312"
                    stroke="#FFFFFF"
                    strokeWidth="3"
                    strokeDasharray="14 12"
                    opacity="0.7"
                  />
                  {/* Car & 2 shared companions */}
                  <g transform="translate(52, 234)">
                    <rect x="0" y="28" width="168" height="36" rx="12" fill="#236BFE" />
                    <path d="M30 28 L48 4 L120 4 L140 28 Z" fill="#72C8FF" />
                    <circle cx="42" cy="64" r="15" fill="#101828" stroke="#FFFFFF" strokeWidth="3" />
                    <circle cx="126" cy="64" r="15" fill="#101828" stroke="#FFFFFF" strokeWidth="3" />
                  </g>
                  <rect x="34" y="42" width="136" height="32" rx="16" fill="#FFFFFF" opacity="0.1" />
                  <circle cx="52" cy="58" r="5" fill="#16A36A" />
                  <rect x="66" y="54" width="84" height="8" rx="4" fill="#FFFFFF" opacity="0.8" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Vision, Mission & Mobility Philosophy + Corridor Visual Strip Carousel */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-[1170px] px-5 sm:px-8">
          <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
            <h2 className="font-display text-2xl font-semibold tracking-[-0.025em] text-[#101828] sm:text-3xl">
              Vision, Mission &amp; Philosophy
            </h2>
            <span
              aria-hidden="true"
              className="mt-2.5 inline-block h-[3px] w-[50px] bg-[#236BFE]"
            />
          </div>

          {/* Open 3-Column Feature Row matching Rapido's "Why work with us" */}
          <ul className="mt-10 grid gap-10 lg:grid-cols-3 lg:gap-8">
            <li className="flex flex-col items-center text-center lg:items-start lg:text-left">
              <span className="relative flex h-[72px] w-[90px] items-center justify-center">
                <span
                  aria-hidden="true"
                  className="absolute right-1 top-0 h-14 w-14 rounded-full bg-[#EAF2FF]"
                />
                <Compass
                  className="relative z-10 h-9 w-9 text-[#101828]"
                  strokeWidth={1.8}
                />
              </span>
              <h3 className="mt-4 text-lg font-semibold text-[#101828]">
                Our Vision
              </h3>
              <p className="mt-2 max-w-[290px] text-sm leading-relaxed text-[#667085] sm:text-base">
                Make seat sharing viable on every Indian road—not just corporate
                tech parks in a handful of metro cities.
              </p>
            </li>

            <li className="flex flex-col items-center text-center lg:items-start lg:text-left">
              <span className="relative flex h-[72px] w-[90px] items-center justify-center">
                <span
                  aria-hidden="true"
                  className="absolute right-1 top-0 h-14 w-14 rounded-full bg-[#EAF2FF]"
                />
                <Layers
                  className="relative z-10 h-9 w-9 text-[#101828]"
                  strokeWidth={1.8}
                />
              </span>
              <h3 className="mt-4 text-lg font-semibold text-[#101828]">
                Our Mission
              </h3>
              <p className="mt-2 max-w-[290px] text-sm leading-relaxed text-[#667085] sm:text-base">
                Unite intercity drives, daily office commutes, and local trips on
                one route-segment engine backed by verified identities and fair
                fuel cost sharing.
              </p>
            </li>

            <li className="flex flex-col items-center text-center lg:items-start lg:text-left">
              <span className="relative flex h-[72px] w-[90px] items-center justify-center">
                <span
                  aria-hidden="true"
                  className="absolute right-1 top-0 h-14 w-14 rounded-full bg-[#E9F7F2]"
                />
                <Users
                  className="relative z-10 h-9 w-9 text-[#101828]"
                  strokeWidth={1.8}
                />
              </span>
              <h3 className="mt-4 text-lg font-semibold text-[#101828]">
                Mobility Philosophy
              </h3>
              <p className="mt-2 max-w-[290px] text-sm leading-relaxed text-[#667085] sm:text-base">
                Hosts never operate as commercial cabs. Passengers walk to safe
                roadside stops along the host&apos;s road, keeping traffic
                lighter and journeys social and affordable.
              </p>
            </li>
          </ul>

          {/* 3-Up Desktop / 1-Up Mobile Smooth Slide Carousel */}
          <div
            role="region"
            aria-label="Indian road corridors"
            className="relative mt-14 px-12 sm:px-14"
          >
            <div className="overflow-hidden">
              <div
                className="flex transition-transform duration-500 ease-out motion-reduce:transition-none"
                style={{
                  transform: `translateX(-${
                    (boundedStripIndex * 100) / stripVisibleCount
                  }%)`,
                }}
              >
                {corridorVisuals.map((item) => (
                  <div
                    key={item.id}
                    className="w-full shrink-0 px-2 lg:w-1/3"
                  >
                    <div className="overflow-hidden border border-[#E8ECF2] bg-white">
                      <CorridorVisualArtwork
                        variant={item.id}
                        bg={item.bg}
                        accent={item.accent}
                        label={item.label}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => setStripIndex((prev) => Math.max(0, prev - 1))}
              disabled={boundedStripIndex === 0}
              aria-label="Previous corridor"
              className="absolute left-0 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white text-[#101828] shadow-[10px_10px_20px_0_rgba(16,24,40,0.08)] border border-[#E8ECF2] transition-opacity hover:bg-[#F8F9FB] disabled:cursor-default disabled:opacity-30"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={() =>
                setStripIndex((prev) => Math.min(maxStripIndex, prev + 1))
              }
              disabled={boundedStripIndex >= maxStripIndex}
              aria-label="Next corridor"
              className="absolute right-0 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white text-[#101828] shadow-[10px_10px_20px_0_rgba(16,24,40,0.08)] border border-[#E8ECF2] transition-opacity hover:bg-[#F8F9FB] disabled:cursor-default disabled:opacity-30"
            >
              <ChevronRight className="h-5 w-5" />
            </button>

            <div className="mt-5 flex items-center justify-center gap-2.5">
              {Array.from({ length: maxStripIndex + 1 }, (_, i) => (
                <button
                  key={i}
                  type="button"
                  aria-label={`View corridor slide ${i + 1}`}
                  onClick={() => setStripIndex(i)}
                  className={cn(
                    "h-2 w-2 rounded-full transition-colors",
                    boundedStripIndex === i ? "bg-[#236BFE]" : "bg-[#101828]/25"
                  )}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Seven-Phase Product Roadmap (Curved Asymmetric Lavender-Blue Panel + Looping Carousel) */}
      <section className="relative isolate mt-8 py-14 sm:py-20">
        {/* Dramatic rounded-[0_221px_20px_0] background panel on desktop, full width on mobile */}
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[#F4F6FC] lg:inset-y-6 lg:left-0 lg:right-auto lg:w-[82%] lg:rounded-[0_221px_20px_0]"
        />

        {/* Decorative dot matrices (desktop only) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-8 top-0 -z-10 hidden h-36 w-36 opacity-50 lg:block"
          style={{
            backgroundImage: "radial-gradient(#98A2B3 1.75px, transparent 1.75px)",
            backgroundSize: "14px 14px",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 right-[16%] -z-20 hidden h-44 w-44 opacity-60 lg:block"
          style={{
            backgroundImage: "radial-gradient(#72C8FF 2px, transparent 2px)",
            backgroundSize: "14px 14px",
          }}
        />

        <div className="mx-auto max-w-[1170px] px-5 sm:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="font-mono text-xs uppercase tracking-wider text-[#236BFE]">
              Execution Plan
            </span>
            <h2 className="mt-2 font-display text-2xl font-semibold tracking-[-0.025em] text-[#101828] sm:text-3xl">
              Seven-Phase Product Roadmap
            </h2>
            <span
              aria-hidden="true"
              className="mx-auto mt-3 inline-block h-[3px] w-[50px] bg-[#236BFE]"
            />
            <p className="mt-3 text-sm leading-relaxed text-[#667085]">
              Built on managed cloud infrastructure so a focused team can launch
              reliably. Specific release dates are not yet finalized.
            </p>
          </div>

          {/* 2-Up Desktop / 1-Up Mobile Looping Roadmap Carousel */}
          <div
            role="region"
            aria-label="Seven-Phase Product Roadmap slides"
            className="relative mt-10 px-12 sm:px-14"
          >
            <div className="overflow-hidden py-3">
              <div
                className="flex transition-transform duration-500 ease-out motion-reduce:transition-none"
                style={{
                  transform: `translateX(-${
                    (boundedRoadmapIndex * 100) / roadmapVisibleCount
                  }%)`,
                }}
              >
                {roadmapPhases.map((item) => (
                  <div
                    key={item.phase}
                    className="w-full shrink-0 px-3 lg:w-1/2"
                  >
                    <article className="flex h-full flex-col gap-5 rounded-[38px_38px_10px_38px] bg-white p-7 shadow-[10px_10px_20px_0_rgba(16,24,40,0.05)] sm:flex-row sm:items-start">
                      {/* Signature overlapping square badge over blue offset square */}
                      <div className="relative shrink-0 pt-1 pl-1">
                        <span
                          aria-hidden="true"
                          className="absolute left-0 top-0 h-[54px] w-[54px] rounded-[18px] bg-[#72C8FF]"
                        />
                        <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-[18px_18px_5px_18px] bg-[#236BFE] font-mono text-sm font-bold text-white">
                          P{String(item.phase).padStart(2, "0")}
                        </div>
                      </div>

                      <div className="space-y-2">
                        <span className="font-mono text-xs font-semibold text-[#236BFE]">
                          PHASE {String(item.phase).padStart(2, "0")}
                        </span>
                        <h3 className="text-base font-semibold leading-snug text-[#101828]">
                          {item.outcome}
                        </h3>
                        <p className="text-sm leading-relaxed text-[#667085]">
                          {item.scope}
                        </p>
                      </div>
                    </article>
                  </div>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={handleRoadmapPrev}
              aria-label="Previous roadmap phase"
              className="absolute left-0 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#E8ECF2] bg-white text-[#101828] shadow-[10px_10px_20px_0_rgba(16,24,40,0.08)] transition-opacity hover:bg-[#F8F9FB]"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={handleRoadmapNext}
              aria-label="Next roadmap phase"
              className="absolute right-0 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#E8ECF2] bg-white text-[#101828] shadow-[10px_10px_20px_0_rgba(16,24,40,0.08)] transition-opacity hover:bg-[#F8F9FB]"
            >
              <ChevronRight className="h-5 w-5" />
            </button>

            <div className="mt-6 flex items-center justify-center gap-2.5">
              {Array.from({ length: maxRoadmapIndex + 1 }, (_, i) => (
                <button
                  key={i}
                  type="button"
                  aria-label={`View roadmap phase group ${i + 1}`}
                  onClick={() => setRoadmapIndex(i)}
                  className={cn(
                    "h-2 w-2 rounded-full transition-colors",
                    boundedRoadmapIndex === i
                      ? "bg-[#236BFE]"
                      : "bg-[#101828]/25"
                  )}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Founding Team & Entity Status + Centered Sathi Accent Divider */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-[1170px] px-5 sm:px-8">
          <div className="rounded-2xl border border-[#E8ECF2] bg-[#F8F9FB] p-8">
            <div className="flex flex-wrap items-start justify-between gap-6">
              <div className="max-w-2xl space-y-3">
                <span className="font-mono text-xs uppercase tracking-wider text-[#667085]">
                  Team &amp; Entity Status (Configurable)
                </span>
                <h2 className="font-display text-2xl font-semibold text-[#101828]">
                  Founding Team &amp; Company Information
                </h2>
                <p className="text-sm leading-relaxed text-[#667085]">
                  {brandConfig.workingIdentityNote}. Public founder profiles,
                  advisors, and corporate registration details will be
                  published here once company incorporation and regulatory
                  review are completed.
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <Link
                  href="/careers"
                  className="inline-flex items-center gap-2 rounded-lg border border-[#E8ECF2] bg-white px-4 py-2.5 text-sm font-medium text-[#101828] hover:bg-[#EFEFEF]"
                >
                  <span>View Careers</span>
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#236BFE] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#1B5BE0]"
                >
                  <span>Investor &amp; Partner Enquiries</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>

          {/* Centered accent divider echoing Rapido bottom spacer */}
          <div
            aria-hidden="true"
            className="mt-14 flex justify-center sm:mt-16"
          >
            <span className="h-[3px] w-[50px] bg-[#236BFE]" />
          </div>
        </div>
      </section>
    </div>
  );
}
