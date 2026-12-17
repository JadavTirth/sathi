"use client";

import { useEffect, useState } from "react";
import {
  Play,
  Pause,
  RotateCcw,
  MapPin,
  ShieldCheck,
  AlertTriangle,
  StepForward,
} from "lucide-react";
import { demoRouteSegments, demoRouteStops } from "@/data/routes";
import { RouteTimeline } from "./RouteTimeline";
import { RouteSegment } from "./RouteSegment";
import { MovingVehicle } from "./MovingVehicle";
import { PassengerJourneyCard } from "./PassengerJourneyCard";
import { SeatAvailabilityIndicator } from "./SeatAvailabilityIndicator";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import {
  checkSegmentSeatAvailability,
  getSegmentAvailableSeats,
  type SegmentBooking,
} from "@/lib/routeMatching";

type ScenarioMode = "normal" | "overlap-conflict" | "segment-full";

const baseDemoBookings: SegmentBooking[] = [
  {
    seatNumber: 1,
    passengerLabel: "Passenger A",
    startStopIndex: 0,
    endStopIndex: 2,
  },
  {
    seatNumber: 1,
    passengerLabel: "Passenger B",
    startStopIndex: 2,
    endStopIndex: 3,
  },
];

const fullDemoBookings: SegmentBooking[] = [
  ...baseDemoBookings,
  {
    seatNumber: 2,
    passengerLabel: "Passenger C",
    startStopIndex: 0,
    endStopIndex: 3,
  },
  {
    seatNumber: 3,
    passengerLabel: "Passenger D",
    startStopIndex: 0,
    endStopIndex: 2,
  },
];

export function InteractiveRouteMap({
  corridorOverrideLabel,
}: {
  corridorOverrideLabel?: string;
}) {
  const reducedMotion = useReducedMotion();
  const [activeStopIndex, setActiveStopIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [scenario, setScenario] = useState<ScenarioMode>("normal");

  useEffect(() => {
    if (!isPlaying || reducedMotion) return;

    const timer = window.setInterval(() => {
      setActiveStopIndex((prev) => {
        if (prev >= demoRouteStops.length - 1) {
          setIsPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 2200);

    return () => window.clearInterval(timer);
  }, [isPlaying, reducedMotion]);

  const activeStop = demoRouteStops[activeStopIndex];
  const activeSegment =
    demoRouteSegments[Math.min(activeStopIndex, demoRouteSegments.length - 1)];

  const isLegOneOrTwo = activeStopIndex < 2;
  const isAtSihor = activeStopIndex === 2;

  const activeBookings =
    scenario === "segment-full" ? fullDemoBookings : baseDemoBookings;
  const overlapAttempt = checkSegmentSeatAvailability(
    [{ seatNumber: 1, passengerLabel: "Passenger A", startStopIndex: 0, endStopIndex: 2 }],
    1,
    1,
    3
  );
  const currentLegIndex = Math.min(activeStopIndex, demoRouteSegments.length - 1);
  const availableOnCurrentLeg = getSegmentAvailableSeats(
    activeBookings,
    3,
    currentLegIndex
  );

  // Seat occupancy model including edge cases (overlapping rejection & sold-out segment)
  const seatDetails =
    scenario === "segment-full" && isLegOneOrTwo
      ? [
          { seatNumber: 1, occupant: "Passenger A (→ Sihor)" },
          { seatNumber: 2, occupant: "Passenger C (→ Bhavnagar)" },
          { seatNumber: 3, occupant: "Passenger D (→ Sihor)" },
        ]
      : scenario === "segment-full" && !isLegOneOrTwo
        ? [
            { seatNumber: 1, occupant: "Passenger B (→ Bhavnagar)" },
            { seatNumber: 2, occupant: "Passenger C (→ Bhavnagar)" },
          ]
        : isLegOneOrTwo
          ? [{ seatNumber: 1, occupant: "Passenger A (→ Sihor)" }]
          : isAtSihor
            ? [{ seatNumber: 1, occupant: "A exits · B boards" }]
            : [{ seatNumber: 1, occupant: "Passenger B (→ Bhavnagar)" }];

  const occupiedSeatsCount = 3 - availableOnCurrentLeg;

  const handlePlayToggle = () => {
    if (reducedMotion) {
      setActiveStopIndex((prev) =>
        prev >= demoRouteStops.length - 1 ? 0 : prev + 1
      );
      return;
    }
    if (activeStopIndex === demoRouteStops.length - 1 && !isPlaying) {
      setActiveStopIndex(0);
    }
    setIsPlaying((prev) => !prev);
  };

  return (
    <div className="rounded-2xl border border-white/10 bg-[#081121] p-6 text-white shadow-[0_24px_60px_-20px_rgba(8,17,33,0.75)] sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-[#72C8FF]/25 bg-[#236BFE]/15 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-[#72C8FF]">
            Interactive Demo · Illustrative Route Data
          </span>
          <h3 className="mt-2.5 text-xl font-semibold tracking-[-0.02em] text-white sm:text-2xl">
            Ahmedabad → Dholera → Sihor → Bhavnagar
          </h3>
          <p className="mt-1 text-sm text-white/70">
            {corridorOverrideLabel
              ? corridorOverrideLabel
              : "Explore each stop to see how one seat is sold segment by segment without the host leaving the road."}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handlePlayToggle}
            className="inline-flex items-center gap-2 rounded-lg bg-[#236BFE] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1B5BE0] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#72C8FF]"
          >
            {reducedMotion ? (
              <>
                <StepForward className="h-3.5 w-3.5" />
                <span>
                  {activeStopIndex === demoRouteStops.length - 1
                    ? "Restart Stops"
                    : "Next Stop"}
                </span>
              </>
            ) : isPlaying ? (
              <>
                <Pause className="h-3.5 w-3.5" />
                <span>Pause</span>
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5" />
                <span>
                  {activeStopIndex === demoRouteStops.length - 1
                    ? "Replay Route"
                    : "Play Journey"}
                </span>
              </>
            )}
          </button>
          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setActiveStopIndex(0);
            }}
            aria-label="Reset route demonstration"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-white/80 hover:bg-white/10"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Edge-case verification bar */}
      <div className="mt-4 flex flex-wrap items-center gap-2">
        <span className="font-mono text-[11px] uppercase tracking-wider text-white/60">
          Scenario:
        </span>
        {[
          { id: "normal" as const, label: "Segment Reuse (Seat 1)" },
          {
            id: "overlap-conflict" as const,
            label: "Edge Case: Overlapping Booking",
          },
          {
            id: "segment-full" as const,
            label: "Edge Case: Full Segment (0 Open)",
          },
        ].map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setScenario(item.id)}
            className={`rounded-md border px-2.5 py-1 text-xs font-medium transition-colors ${
              scenario === item.id
                ? "border-[#72C8FF] bg-[#236BFE]/25 text-white"
                : "border-white/10 bg-white/[0.03] text-white/70 hover:border-white/25"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {scenario === "overlap-conflict" && (
        <div
          role="status"
          className="mt-4 flex items-start gap-2.5 rounded-xl border border-amber-400/35 bg-amber-500/10 p-3.5 text-xs text-amber-100"
        >
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
          <div>
            <strong className="font-semibold">
              Overlapping Seat Request Rejected (Seat 1):
            </strong>{" "}
            {overlapAttempt.reason} Passenger A holds Seat 1 for Ahmedabad →
            Sihor (including Dholera → Sihor), so a request for Dholera →
            Bhavnagar on Seat 1 is rejected and routed to Seat 2 or 3.
          </div>
        </div>
      )}

      {scenario === "segment-full" && (
        <div
          role="status"
          className="mt-4 flex items-start gap-2.5 rounded-xl border border-amber-400/35 bg-amber-500/10 p-3.5 text-xs text-amber-100"
        >
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
          <div>
            <strong className="font-semibold">
              Segment Capacity Guard:
            </strong>{" "}
            All 3 seats are occupied from Ahmedabad through Sihor (0 open), so
            Ahmedabad → Dholera and Dholera → Sihor cannot accept bookings. Once
            Passengers A &amp; D alight at Sihor, Seat 3 opens for Sihor →
            Bhavnagar.
          </div>
        </div>
      )}

      <div className="mt-6 grid gap-6 lg:grid-cols-12">
        {/* Left: Visual SVG corridor & segment matrix */}
        <div className="space-y-5 lg:col-span-7">
          <div className="relative overflow-hidden rounded-xl border border-white/10 bg-[#0E1A30] p-4 sm:p-6">
            <svg
              viewBox="0 0 640 280"
              className="w-full"
              role="img"
              aria-label="Animated segment route map from Ahmedabad through Dholera and Sihor to Bhavnagar"
            >
              <defs>
                <pattern
                  id="routeGrid"
                  width="32"
                  height="32"
                  patternUnits="userSpaceOnUse"
                >
                  <path
                    d="M 32 0 L 0 0 0 32"
                    fill="none"
                    stroke="rgba(114, 200, 255, 0.07)"
                    strokeWidth="1"
                  />
                </pattern>
              </defs>
              <rect width="640" height="280" fill="url(#routeGrid)" rx="12" />

              {/* Base route path */}
              <path
                d="M 64 67 C 145 67, 170 123, 243 123 C 320 123, 355 185, 435 185 C 495 185, 530 213, 576 213"
                fill="none"
                stroke="rgba(255,255,255,0.16)"
                strokeWidth="5"
                strokeLinecap="round"
              />

              {/* Highlighted segment: Ahmedabad → Sihor (Passenger A) */}
              <path
                d="M 64 67 C 145 67, 170 123, 243 123 C 320 123, 355 185, 435 185"
                fill="none"
                stroke={activeStopIndex <= 2 ? "#236BFE" : "rgba(35,107,254,0.4)"}
                strokeWidth="5"
                strokeLinecap="round"
              />

              {/* Highlighted segment: Sihor → Bhavnagar (Passenger B) */}
              <path
                d="M 435 185 C 495 185, 530 213, 576 213"
                fill="none"
                stroke={activeStopIndex >= 2 ? "#16A36A" : "rgba(22,163,106,0.35)"}
                strokeWidth="5"
                strokeLinecap="round"
              />

              {/* Stop nodes (keyboard focus handled via RouteTimeline) */}
              <g aria-hidden="true">
                {demoRouteStops.map((stop, idx) => {
                  const cx = stop.coordinates.x * 6.4;
                  const cy = stop.coordinates.y * 2.8;
                  const isSelected = idx === activeStopIndex;
                  return (
                    <g
                      key={stop.id}
                      className="cursor-pointer"
                      onClick={() => {
                        setIsPlaying(false);
                        setActiveStopIndex(idx);
                      }}
                    >
                      <circle
                        cx={cx}
                        cy={cy}
                        r={isSelected ? 10 : 7}
                        fill={isSelected ? "#72C8FF" : "#081121"}
                        stroke={isSelected ? "#FFFFFF" : "#72C8FF"}
                        strokeWidth="2.5"
                      />
                      <text
                        x={cx}
                        y={cy - 18}
                        textAnchor="middle"
                        fill="#FFFFFF"
                        fontSize="13"
                        fontWeight={isSelected ? "700" : "500"}
                      >
                        {stop.name}
                      </text>
                      <text
                        x={cx}
                        y={cy + 26}
                        textAnchor="middle"
                        fill="#94A3B8"
                        fontSize="10"
                      >
                        {stop.etaDisplay}
                      </text>
                    </g>
                  );
                })}
              </g>

              {/* Animated vehicle dot */}
              <MovingVehicle
                xPercent={activeStop.coordinates.x}
                yPercent={activeStop.coordinates.y}
              />
            </svg>

            {/* Seat 1 Segment Resale Visual Strip */}
            <div className="mt-4 rounded-xl border border-white/10 bg-[#081121]/80 p-4">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-mono text-[#72C8FF]">
                  SEAT 1 SEGMENT RESALE TIMELINE
                </span>
                <span className="text-white/65">
                  Non-overlapping segments reuse Seat 1
                </span>
              </div>
              <div className="mt-3 grid grid-cols-12 gap-1.5 text-center text-[11px] font-medium">
                <div
                  className={`col-span-8 rounded-md border px-2 py-2 transition-colors ${
                    activeStopIndex <= 2
                      ? "border-[#236BFE] bg-[#236BFE]/25 text-white"
                      : "border-white/10 bg-white/5 text-white/60"
                  }`}
                >
                  Passenger A: Ahmedabad → Sihor (152 km)
                </div>
                <div
                  className={`col-span-4 rounded-md border px-2 py-2 transition-colors ${
                    activeStopIndex >= 2
                      ? "border-[#16A36A] bg-[#16A36A]/25 text-white"
                      : "border-white/10 bg-white/5 text-white/60"
                  }`}
                >
                  Passenger B: Sihor → Bhavnagar (22 km)
                </div>
              </div>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <PassengerJourneyCard
              passengerLabel="Passenger A"
              segment="Ahmedabad → Sihor"
              seatLabel="Seat 1 · Leg 1 & 2"
              status={
                activeStopIndex === 0
                  ? "Boards at Ahmedabad pickup point"
                  : activeStopIndex === 1
                    ? "Onboard passing Dholera"
                    : activeStopIndex === 2
                      ? "Alights at Sihor; Seat 1 frees up"
                      : "Completed Ahmedabad → Sihor leg"
              }
              active={activeStopIndex <= 2}
            />
            <PassengerJourneyCard
              passengerLabel="Passenger B"
              segment="Sihor → Bhavnagar"
              seatLabel="Seat 1 · Leg 3"
              status={
                activeStopIndex < 2
                  ? "Reserved Seat 1 starting from Sihor"
                  : activeStopIndex === 2
                    ? "Boards Seat 1 at Sihor bypass"
                    : "Completes Sihor → Bhavnagar leg"
              }
              active={activeStopIndex >= 2}
            />
          </div>

          <div className="grid gap-2.5 sm:grid-cols-3">
            {demoRouteSegments.map((segment, idx) => {
              const adjustedSegment =
                scenario === "segment-full"
                  ? {
                      ...segment,
                      occupiedSeats: idx < 2 ? 3 : 2,
                      availableSeats: idx < 2 ? 0 : 1,
                    }
                  : segment;

              return (
                <RouteSegment
                  key={segment.id}
                  segment={adjustedSegment}
                  highlighted={activeSegment.id === segment.id}
                  onSelect={() => {
                    setIsPlaying(false);
                    setActiveStopIndex(idx);
                  }}
                />
              );
            })}
          </div>
        </div>

        {/* Right: Stop selector, active stop details & seat indicator */}
        <div className="space-y-4 lg:col-span-5">
          <RouteTimeline
            stops={demoRouteStops}
            activeStopIndex={activeStopIndex}
            onSelectStop={(idx) => {
              setIsPlaying(false);
              setActiveStopIndex(idx);
            }}
          />

          <div className="space-y-4 rounded-xl border border-white/10 bg-[#0E1A30] p-4">
            <div className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#72C8FF]" />
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#72C8FF]">
                  Stop Detail · {activeStop.name}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-white/80">
                  {activeStop.pickupNote}
                </p>
              </div>
            </div>

            <ul className="space-y-1.5 border-t border-white/10 pt-3">
              {activeStop.events.map((evt) => (
                <li
                  key={evt}
                  className="flex items-start gap-2 text-xs text-white/85"
                >
                  <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#16A36A]" />
                  <span>{evt}</span>
                </li>
              ))}
            </ul>

            <div className="border-t border-white/10 pt-3">
              <SeatAvailabilityIndicator
                totalSeats={3}
                occupiedSeats={occupiedSeatsCount}
                seatDetails={seatDetails}
                tone="dark"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
