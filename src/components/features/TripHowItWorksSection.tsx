"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Calendar,
  CarFront,
  Check,
  Clock,
  Compass,
  Luggage,
  MapPin,
  ShieldCheck,
  Users,
  X,
} from "lucide-react";
import { PageContainer } from "@/components/layout/PageContainer";
import { AppDownloadModal } from "@/components/common/AppDownloadModal";
import { ScrollReveal } from "@/components/interactions/ScrollReveal";
import { cn } from "@/lib/utils";

type TripRole = "driver" | "passenger";

function TripDriverHeroVisual() {
  return (
    <div className="overflow-hidden rounded-2xl bg-[#F6F6F6] p-4 sm:p-6">
      <div className="overflow-hidden rounded-xl border border-[#E8ECF2] bg-white">
        <svg
          viewBox="0 0 640 380"
          fill="none"
          className="h-auto w-full"
          aria-label="Illustration of a dark SUV road-trip vehicle with luggage travelling along a misty mountain highway"
        >
          {/* Misty mountain sky */}
          <rect width="640" height="380" fill="#EAF2FF" />
          <path
            d="M0 220 Q120 120 265 188 Q410 105 640 182 L640 380 L0 380 Z"
            fill="#C7DCF8"
          />
          {/* Mist veil band */}
          <rect x="0" y="196" width="640" height="38" fill="#FFFFFF" opacity="0.35" />
          <path
            d="M0 258 Q210 218 420 252 T640 238 L640 380 L0 380 Z"
            fill="#0B1330"
          />
          <path
            d="M0 320 Q235 288 640 314"
            stroke="#FFFFFF"
            strokeWidth="3.5"
            strokeDasharray="18 16"
            opacity="0.72"
          />

          {/* Road-trip SUV silhouette with luggage carrier */}
          <g transform="translate(154, 168)">
            {/* Roof rack & travel luggage boxes */}
            <rect x="92" y="14" width="128" height="14" rx="5" fill="#F5B800" />
            <rect x="108" y="6" width="44" height="10" rx="4" fill="#236BFE" />
            <rect x="160" y="8" width="48" height="8" rx="4" fill="#16A36A" />
            {/* SUV cabin & body */}
            <path
              d="M36 92 L52 54 L94 28 L244 28 L272 56 L296 64 L304 92 Z"
              fill="#101828"
            />
            {/* Cabin windows */}
            <path d="M98 34 L154 34 L154 56 L68 56 Z" fill="#72C8FF" opacity="0.6" />
            <path d="M164 34 L236 34 L256 56 L164 56 Z" fill="#72C8FF" opacity="0.6" />
            {/* Wheels */}
            <circle cx="96" cy="96" r="24" fill="#101828" stroke="#FFFFFF" strokeWidth="3.5" />
            <circle cx="96" cy="96" r="10" fill="#E8ECF2" />
            <circle cx="248" cy="96" r="24" fill="#101828" stroke="#FFFFFF" strokeWidth="3.5" />
            <circle cx="248" cy="96" r="10" fill="#E8ECF2" />
          </g>
        </svg>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#E8ECF2] bg-white px-4 py-3 text-xs">
          <div className="flex items-center gap-2 text-[#101828]">
            <Luggage className="h-3.5 w-3.5 text-[#236BFE]" />
            <span className="font-medium">
              Ahmedabad → Udaipur Weekend Drive · 3 Seats + Boot Space (Concept)
            </span>
          </div>
          <span className="rounded-full bg-[#EAF2FF] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#236BFE]">
            Conceptual preview
          </span>
        </div>
      </div>
    </div>
  );
}

function TripPassengerHeroVisual() {
  return (
    <div className="overflow-hidden rounded-2xl bg-[#F6F6F6] p-4 sm:p-6">
      <div className="overflow-hidden rounded-xl border border-[#E8ECF2] bg-white">
        <svg
          viewBox="0 0 640 380"
          fill="none"
          className="h-auto w-full"
          aria-label="Illustration of travellers discovering a planned road-trip car journey toward mountain destinations"
        >
          <rect width="640" height="380" fill="#EAF2FF" />
          <circle cx="144" cy="86" r="34" fill="#F5B800" opacity="0.28" />
          <path
            d="M0 232 Q160 144 335 196 Q480 132 640 190 L640 380 L0 380 Z"
            fill="#C7DCF8"
          />
          <path
            d="M0 264 Q220 228 430 256 T640 242 L640 380 L0 380 Z"
            fill="#0B1330"
          />
          <path
            d="M0 322 Q240 296 640 318"
            stroke="#FFFFFF"
            strokeWidth="3.5"
            strokeDasharray="18 16"
            opacity="0.7"
          />

          {/* Passenger with suitcase beside car stop */}
          <g transform="translate(116, 174)">
            <circle cx="26" cy="18" r="13" fill="#101828" />
            <path d="M12 34 L40 34 L44 76 L8 76 Z" fill="#16A36A" />
            <path
              d="M16 76 L14 114 M36 76 L38 114"
              stroke="#101828"
              strokeWidth="10"
              strokeLinecap="round"
            />
            {/* Carry-on luggage bag */}
            <rect x="48" y="68" width="24" height="34" rx="5" fill="#F5B800" />
            <line x1="60" y1="50" x2="60" y2="68" stroke="#101828" strokeWidth="3" />
          </g>

          {/* Planned road-trip car waiting */}
          <g transform="translate(262, 178)">
            <path
              d="M24 84 L42 52 L82 30 L206 30 L234 54 L254 62 L262 84 Z"
              fill="#236BFE"
            />
            <path d="M88 36 L140 36 L140 54 L58 54 Z" fill="#FFFFFF" opacity="0.75" />
            <path d="M148 36 L202 36 L220 54 L148 54 Z" fill="#FFFFFF" opacity="0.75" />
            <circle cx="76" cy="86" r="21" fill="#101828" stroke="#FFFFFF" strokeWidth="3" />
            <circle cx="210" cy="86" r="21" fill="#101828" stroke="#FFFFFF" strokeWidth="3" />
          </g>
        </svg>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#E8ECF2] bg-white px-4 py-3 text-xs">
          <div className="flex items-center gap-2 text-[#101828]">
            <Compass className="h-3.5 w-3.5 text-[#16A36A]" />
            <span className="font-medium">
              2 open seats · Departing Saturday 07:00 AM toward Mount Abu (Concept)
            </span>
          </div>
          <span className="rounded-full bg-[#E9F7F2] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#16A36A]">
            Shared trip expenses
          </span>
        </div>
      </div>
    </div>
  );
}

/* --- Driver Step Visuals --- */

function DriverStepOneVisual() {
  return (
    <div className="rounded-2xl bg-[#F6F6F6] p-5 sm:p-7">
      <div className="w-full overflow-hidden rounded-xl border border-[#E8ECF2] bg-white p-4 shadow-xs sm:aspect-[16/10] sm:p-5">
        <div className="mb-3 flex items-center justify-between">
          <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-[#667085]">
            Plan Your Trip Schedule
          </span>
          <span className="rounded-full bg-[#EAF2FF] px-2.5 py-0.5 text-[11px] font-medium text-[#236BFE]">
            Concept UI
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
              Origin
            </p>
            <p className="text-xs font-semibold text-[#101828]">
              Ahmedabad, Gujarat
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
              Udaipur, Rajasthan (~260 km)
            </p>
          </div>
        </div>

        <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
          <div className="flex items-center gap-2 rounded-lg border border-[#E8ECF2] px-3 py-2 text-[#101828]">
            <Calendar className="h-3.5 w-3.5 text-[#236BFE]" />
            <span className="font-medium">Sat Morning</span>
          </div>
          <div className="flex items-center gap-2 rounded-lg border border-[#E8ECF2] px-3 py-2 text-[#101828]">
            <Clock className="h-3.5 w-3.5 text-[#236BFE]" />
            <span className="font-medium">06:30 AM</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function DriverStepTwoVisual() {
  const [seats, setSeats] = useState<2 | 3>(3);

  return (
    <div className="rounded-2xl bg-[#F6F6F6] p-5 sm:p-7">
      <div className="w-full overflow-hidden rounded-xl border border-[#E8ECF2] bg-white p-4 shadow-xs sm:aspect-[16/10] sm:p-5">
        <div className="mb-3 flex items-center justify-between">
          <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-[#667085]">
            Vehicle &amp; Expense Preview
          </span>
          <span className="rounded-full bg-[#F6F6F6] px-2.5 py-0.5 text-[11px] font-medium text-[#101828]">
            Pending spec check
          </span>
        </div>

        <div className="flex items-center justify-between rounded-lg bg-[#F8F9FB] px-3.5 py-2.5">
          <div className="flex items-center gap-2.5">
            <CarFront className="h-4 w-4 text-[#236BFE]" />
            <div>
              <p className="text-xs font-semibold text-[#101828]">
                Compact SUV · Boot Luggage Ready
              </p>
              <p className="text-[11px] text-[#667085]">
                Cabin bags fit in rear boot
              </p>
            </div>
          </div>
          <Luggage className="h-4 w-4 text-[#667085]" />
        </div>

        <div className="mt-3 flex items-center justify-between gap-2 text-xs">
          <span className="font-medium text-[#333333]">Available seats:</span>
          <div className="flex items-center gap-1.5">
            {([2, 3] as const).map((count) => (
              <button
                key={count}
                type="button"
                onClick={() => setSeats(count)}
                className={cn(
                  "rounded-md border px-3 py-1 text-xs font-semibold transition-colors",
                  seats === count
                    ? "border-[#101828] bg-[#101828] text-white"
                    : "border-[#E8ECF2] bg-white text-[#101828] hover:bg-[#F6F6F6]"
                )}
              >
                {count} seats
              </button>
            ))}
          </div>
        </div>

        <div className="mt-3 flex items-center justify-between rounded-lg border border-dashed border-[#E8ECF2] px-3 py-2 text-xs">
          <span className="text-[#667085]">Estimated fuel &amp; highway share</span>
          <span className="font-semibold text-[#236BFE]">
            Split among {seats + 1} travellers (Concept)
          </span>
        </div>
      </div>
    </div>
  );
}

function DriverStepThreeVisual() {
  return (
    <div className="rounded-2xl bg-[#F6F6F6] p-5 sm:p-7">
      <div className="w-full overflow-hidden rounded-xl border border-[#E8ECF2] bg-white p-4 shadow-xs sm:aspect-[16/10] sm:p-5">
        <div className="mb-3 flex items-center justify-between">
          <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-[#667085]">
            Published Highway Corridor
          </span>
          <span className="rounded-full bg-[#16A36A]/15 px-2.5 py-0.5 text-[11px] font-semibold text-[#16A36A]">
            Discoverable
          </span>
        </div>

        <svg
          viewBox="0 0 360 112"
          fill="none"
          className="h-auto w-full rounded-lg bg-[#EAF2FF]/65"
          aria-label="Published trip corridor with stops along the highway"
        >
          <rect width="360" height="112" rx="10" fill="#EAF2FF" />
          <path
            d="M28 72 C108 72, 138 36, 200 40 C260 44, 286 68, 332 64"
            stroke="#236BFE"
            strokeWidth="5"
            strokeLinecap="round"
          />
          <circle cx="34" cy="72" r="7" fill="#101828" stroke="#FFFFFF" strokeWidth="2.5" />
          <circle cx="152" cy="48" r="6" fill="#236BFE" stroke="#FFFFFF" strokeWidth="2" />
          <circle cx="248" cy="50" r="6" fill="#F5B800" stroke="#FFFFFF" strokeWidth="2" />
          <circle cx="328" cy="64" r="7" fill="#16A36A" stroke="#FFFFFF" strokeWidth="2.5" />
        </svg>

        <p className="mt-3 text-xs leading-relaxed text-[#667085]">
          People searching toward Himatnagar, Shamlaji, or Udaipur can discover
          your planned departure.
        </p>
      </div>
    </div>
  );
}

function DriverStepFourVisual() {
  const [decision, setDecision] = useState<"pending" | "confirmed" | "passed">(
    "pending"
  );

  return (
    <div className="rounded-2xl bg-[#F6F6F6] p-5 sm:p-7">
      <div className="w-full overflow-hidden rounded-xl border border-[#E8ECF2] bg-white p-4 shadow-xs sm:aspect-[16/10] sm:p-5">
        <div className="flex items-center justify-between border-b border-[#E8ECF2] pb-3">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#EAF2FF] text-[#236BFE]">
              <Users className="h-4 w-4" />
            </span>
            <div>
              <p className="text-sm font-semibold text-[#101828]">
                Devika M. · 1 Seat + Cabin Bag
              </p>
              <p className="text-[11px] text-[#667085]">
                Same destination (Udaipur) · Verified Profile
              </p>
            </div>
          </div>
          <span className="rounded-full bg-[#F6F6F6] px-2 py-0.5 font-mono text-[10px] text-[#333333]">
            Concept
          </span>
        </div>

        <p className="mt-3 text-xs text-[#667085]">
          &ldquo;Heading to Fateh Sagar area Saturday morning—happy to split
          fuel and highway tolls.&rdquo;
        </p>

        <div className="mt-4 flex items-center gap-2">
          <button
            type="button"
            onClick={() => setDecision("confirmed")}
            className={cn(
              "inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold transition-colors",
              decision === "confirmed"
                ? "bg-[#16A36A] text-white"
                : "bg-[#101828] text-white hover:bg-black"
            )}
          >
            <Check className="h-3.5 w-3.5" />
            <span>
              {decision === "confirmed" ? "Companion Confirmed (Demo)" : "Confirm Companion"}
            </span>
          </button>
          <button
            type="button"
            onClick={() => setDecision("passed")}
            aria-label="Decline sample companion request"
            className="inline-flex items-center justify-center gap-1 rounded-lg border border-[#E8ECF2] bg-white px-3 py-2 text-xs font-medium text-[#667085] hover:text-[#101828]"
          >
            <X className="h-3.5 w-3.5" />
            <span>{decision === "passed" ? "Passed" : "Pass"}</span>
          </button>
        </div>
      </div>
    </div>
  );
}

function DriverStepFiveVisual() {
  return (
    <div className="rounded-2xl bg-[#F6F6F6] p-5 sm:p-7">
      <div className="aspect-[16/10] w-full overflow-hidden rounded-xl border border-[#E8ECF2] bg-white shadow-xs">
        <svg
          viewBox="0 0 480 300"
          fill="none"
          className="h-full w-full"
          aria-label="Road trip car loaded with luggage travelling with companions along coastal mountains"
        >
          <rect width="480" height="300" fill="#EAF2FF" />
          <path
            d="M0 170 Q130 112 260 154 T480 132 L480 300 L0 300 Z"
            fill="#C7DCF8"
          />
          <rect x="0" y="198" width="480" height="102" fill="#101828" />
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
          {/* Road trip hatchback / SUV with luggage */}
          <g transform="translate(114, 134)">
            <rect x="54" y="6" width="84" height="12" rx="4" fill="#F5B800" />
            <path
              d="M14 68 L28 40 L60 18 L178 18 L206 42 L226 48 L232 68 Z"
              fill="#236BFE"
            />
            <path d="M66 24 L112 24 L112 42 L38 42 Z" fill="#FFFFFF" opacity="0.75" />
            <path d="M120 24 L172 24 L190 42 L120 42 Z" fill="#FFFFFF" opacity="0.75" />
            <circle cx="56" cy="72" r="18" fill="#101828" stroke="#FFFFFF" strokeWidth="3" />
            <circle cx="182" cy="72" r="18" fill="#101828" stroke="#FFFFFF" strokeWidth="3" />
          </g>
        </svg>
      </div>
    </div>
  );
}

/* --- Passenger Step Visuals --- */

function PassengerStepOneVisual() {
  return (
    <div className="rounded-2xl bg-[#F6F6F6] p-5 sm:p-7">
      <div className="w-full overflow-hidden rounded-xl border border-[#E8ECF2] bg-white p-4 shadow-xs sm:aspect-[16/10] sm:p-5">
        <div className="mb-3 flex items-center justify-between">
          <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-[#667085]">
            Search Planned Trips
          </span>
          <span className="rounded-full bg-[#E9F7F2] px-2.5 py-0.5 text-[11px] font-medium text-[#16A36A]">
            Concept UI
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
              Starting Point
            </p>
            <p className="text-xs font-semibold text-[#101828]">
              Vadodara Central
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
              Statue of Unity / Kevadia
            </p>
          </div>
        </div>

        <div className="mt-3 flex items-center justify-between rounded-lg border border-[#E8ECF2] px-3 py-2 text-xs">
          <span className="inline-flex items-center gap-1.5 font-medium text-[#101828]">
            <Calendar className="h-3.5 w-3.5 text-[#16A36A]" />
            <span>Preferred Travel Date: Sunday</span>
          </span>
          <span className="font-mono text-[11px] font-medium text-[#16A36A]">
            Explore
          </span>
        </div>
      </div>
    </div>
  );
}

function PassengerStepTwoVisual() {
  const [selectedTrip, setSelectedTrip] = useState<0 | 1>(0);

  const plannedTrips = [
    {
      title: "07:00 AM · SUV Road Trip",
      detail: "3 open seats · Boot luggage space",
      tag: "Direct",
    },
    {
      title: "08:30 AM · Hatchback Trip",
      detail: "2 open seats · Highway pickup point",
      tag: "Flexible",
    },
  ];

  return (
    <div className="rounded-2xl bg-[#F6F6F6] p-5 sm:p-7">
      <div className="w-full overflow-hidden rounded-xl border border-[#E8ECF2] bg-white p-4 shadow-xs sm:aspect-[16/10] sm:p-5">
        <div className="mb-3 flex items-center justify-between">
          <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-[#667085]">
            Planned Trips Matching Date
          </span>
          <span className="rounded-full bg-[#EAF2FF] px-2.5 py-0.5 text-[11px] font-medium text-[#236BFE]">
            Select to compare
          </span>
        </div>

        <div className="space-y-2.5">
          {plannedTrips.map((trip, idx) => {
            const active = selectedTrip === idx;
            return (
              <button
                key={trip.title}
                type="button"
                onClick={() => setSelectedTrip(idx as 0 | 1)}
                className={cn(
                  "flex w-full items-center justify-between gap-3 rounded-lg border px-3.5 py-3 text-left transition-colors",
                  active
                    ? "border-[#101828] bg-[#101828] text-white"
                    : "border-[#E8ECF2] bg-[#F8F9FB] text-[#101828] hover:bg-[#EFEFEF]"
                )}
              >
                <div>
                  <p className="text-xs font-semibold">{trip.title}</p>
                  <p
                    className={cn(
                      "mt-0.5 text-[11px]",
                      active ? "text-[#D5D9EA]" : "text-[#667085]"
                    )}
                  >
                    {trip.detail}
                  </p>
                </div>
                <span
                  className={cn(
                    "shrink-0 rounded-full px-2 py-0.5 text-[10px] font-medium",
                    active
                      ? "bg-white/15 text-[#72C8FF]"
                      : "bg-white text-[#333333]"
                  )}
                >
                  {trip.tag}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function PassengerStepThreeVisual() {
  return (
    <div className="rounded-2xl bg-[#F6F6F6] p-5 sm:p-7">
      <div className="w-full overflow-hidden rounded-xl border border-[#E8ECF2] bg-white p-4 shadow-xs sm:aspect-[16/10] sm:p-5">
        <div className="flex items-center justify-between border-b border-[#E8ECF2] pb-3">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#101828] text-xs font-semibold text-white">
              KP
            </span>
            <div>
              <p className="text-sm font-semibold text-[#101828]">
                Kabir P. · Trip Host
              </p>
              <p className="text-[11px] text-[#667085]">
                Compact SUV · Silver · 2 Seats Available
              </p>
            </div>
          </div>
          <ShieldCheck className="h-4 w-4 text-[#16A36A]" />
        </div>

        <div className="mt-3.5 grid grid-cols-2 gap-2.5 text-xs">
          <div className="rounded-lg bg-[#F8F9FB] p-2.5">
            <p className="text-[10px] uppercase tracking-wide text-[#667085]">
              Route &amp; Pickup
            </p>
            <p className="mt-0.5 font-semibold text-[#101828]">
              Vadodara Ring Rd · Cabin bag OK
            </p>
          </div>
          <div className="rounded-lg bg-[#F8F9FB] p-2.5">
            <p className="text-[10px] uppercase tracking-wide text-[#667085]">
              Estimated Expenses
            </p>
            <p className="mt-0.5 font-semibold text-[#236BFE]">
              Shared trip split (Concept)
            </p>
          </div>
        </div>

        <p className="mt-3 text-[11px] text-[#667085]">
          Review driver details, vehicle specs, route stops, and estimated share
          before requesting.
        </p>
      </div>
    </div>
  );
}

function PassengerStepFourVisual() {
  const [requested, setRequested] = useState(false);

  return (
    <div className="rounded-2xl bg-[#F6F6F6] p-5 sm:p-7">
      <div className="w-full overflow-hidden rounded-xl border border-[#E8ECF2] bg-white p-4 shadow-xs sm:aspect-[16/10] sm:p-5">
        <div className="mb-3 flex items-center justify-between">
          <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-[#667085]">
            Request to Join Trip
          </span>
          <span className="rounded-full bg-[#F6F6F6] px-2.5 py-0.5 text-[11px] font-medium text-[#333333]">
            Host Confirmation
          </span>
        </div>

        <div className="rounded-lg bg-[#F8F9FB] p-3 text-xs text-[#333333]">
          <p className="font-semibold text-[#101828]">
            1 Seat + Small Travel Bag
          </p>
          <p className="mt-1 text-[11px] text-[#667085]">
            Joining at Vadodara Bypass for Sunday trip to Kevadia.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setRequested((prev) => !prev)}
          className={cn(
            "mt-4 inline-flex w-full items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-xs font-semibold transition-colors",
            requested
              ? "bg-[#16A36A] text-white"
              : "bg-[#101828] text-white hover:bg-black"
          )}
        >
          {requested ? (
            <>
              <Check className="h-3.5 w-3.5" />
              <span>Join Request Previewed (Demo)</span>
            </>
          ) : (
            <span>Send Request to Join</span>
          )}
        </button>
      </div>
    </div>
  );
}

function PassengerStepFiveVisual() {
  return (
    <div className="rounded-2xl bg-[#F6F6F6] p-5 sm:p-7">
      <div className="aspect-[16/10] w-full overflow-hidden rounded-xl border border-[#E8ECF2] bg-white shadow-xs">
        <svg
          viewBox="0 0 480 300"
          fill="none"
          className="h-full w-full"
          aria-label="Travel companions loading luggage into an SUV before departing on a shared trip"
        >
          <rect width="480" height="300" fill="#F8F9FB" />
          <path
            d="M0 165 Q160 118 320 154 T480 138 L480 300 L0 300 Z"
            fill="#EAF2FF"
          />
          <rect x="0" y="204" width="480" height="96" fill="#101828" />
          <line
            x1="20"
            y1="252"
            x2="460"
            y2="252"
            stroke="#FFFFFF"
            strokeWidth="3"
            strokeDasharray="16 14"
            opacity="0.7"
          />

          {/* Companions waving/meeting near vehicle */}
          <g transform="translate(88, 128)">
            <circle cx="24" cy="20" r="11" fill="#101828" />
            <path d="M12 34 L36 34 L38 74 L10 74 Z" fill="#236BFE" />
            <circle cx="64" cy="22" r="11" fill="#101828" />
            <path d="M52 36 L76 36 L78 74 L50 74 Z" fill="#16A36A" />
            <rect x="86" y="48" width="22" height="28" rx="4" fill="#F5B800" />
          </g>

          {/* Parked travel car */}
          <g transform="translate(226, 134)">
            <path
              d="M12 68 L26 42 L56 22 L160 22 L184 44 L198 52 L204 68 Z"
              fill="#101828"
            />
            <path d="M62 28 L104 28 L104 44 L36 44 Z" fill="#72C8FF" opacity="0.65" />
            <path d="M112 28 L156 28 L172 44 L112 44 Z" fill="#72C8FF" opacity="0.65" />
            <circle cx="52" cy="70" r="17" fill="#236BFE" stroke="#FFFFFF" strokeWidth="3" />
            <circle cx="158" cy="70" r="17" fill="#236BFE" stroke="#FFFFFF" strokeWidth="3" />
          </g>
        </svg>
      </div>
    </div>
  );
}

const driverTripSteps = [
  {
    number: "01",
    title: "Plan Your Trip",
    description:
      "Enter your starting point, destination and travel schedule.",
    note: "Whether it is a weekend getaway or an intercity family drive, outline when you leave and where you are headed.",
    visual: <DriverStepOneVisual />,
  },
  {
    number: "02",
    title: "Create Your Trip",
    description:
      "Add your vehicle details, available seats and estimated travel expenses.",
    note: "List how many seats are free, luggage room in the boot, and the illustrative expense split for fellow travellers.",
    visual: <DriverStepTwoVisual />,
  },
  {
    number: "03",
    title: "Publish Your Journey",
    description:
      "Make your trip visible to people travelling towards the same destination.",
    note: "Travellers headed along your highway or final town can find your schedule without changing your route.",
    visual: <DriverStepThreeVisual />,
  },
  {
    number: "04",
    title: "Connect With Travellers",
    description:
      "Review passenger requests and confirm suitable travel companions.",
    note: "Check each traveller's profile and bag notes before confirming who shares the road with you.",
    visual: <DriverStepFourVisual />,
  },
  {
    number: "05",
    title: "Travel & Share Expenses",
    description:
      "Meet your passengers and share the planned journey expenses.",
    note: "Start together at the planned stop, enjoy good company on the highway, and split the journey costs.",
    visual: <DriverStepFiveVisual />,
  },
] as const;

const passengerTripSteps = [
  {
    number: "01",
    title: "Explore Your Destination",
    description:
      "Enter your starting point, destination and preferred travel date.",
    note: "Looking for a ride to a weekend destination, festival hometown, or nearby hill corridor? Start with your dates.",
    visual: <PassengerStepOneVisual />,
  },
  {
    number: "02",
    title: "Discover Available Trips",
    description:
      "Explore planned journeys matching your destination and schedule.",
    note: "Browse drivers already planning that road trip and compare departure hours, stops, and open seats.",
    visual: <PassengerStepTwoVisual />,
  },
  {
    number: "03",
    title: "Choose Your Trip",
    description:
      "Review the driver's profile, vehicle, route, available seats and estimated expenses.",
    note: "See what kind of car is travelling, where the stops are, and the estimated expense share up front.",
    visual: <PassengerStepThreeVisual />,
  },
  {
    number: "04",
    title: "Request to Join",
    description:
      "Send your joining request and wait for the driver's confirmation.",
    note: "Mention pickup stop preferences or light luggage when sending your request so everyone aligns early.",
    visual: <PassengerStepFourVisual />,
  },
  {
    number: "05",
    title: "Join & Enjoy the Trip",
    description:
      "Meet your fellow travellers and enjoy the journey while sharing expenses.",
    note: "Pack light, meet at the agreed time, and enjoy the road together while keeping travel expenses reasonable.",
    visual: <PassengerStepFiveVisual />,
  },
] as const;

export function TripHowItWorksSection() {
  const [role, setRole] = useState<TripRole>("driver");
  const [appModalOpen, setAppModalOpen] = useState(false);

  const steps = role === "driver" ? driverTripSteps : passengerTripSteps;

  const handleExploreTripsAction = () => {
    setRole("passenger");
    const el = document.getElementById("trip-how-it-works");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section
      id="trip-how-it-works"
      className="border-t border-[#E8ECF2] bg-white py-16 text-[#101828] sm:py-24"
    >
      <PageContainer>
        {/* Role Switcher: Driver (Offer a Trip) vs Passenger (Explore Trips) */}
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-[#E8ECF2] pb-6">
          <div className="space-y-1">
            <span className="inline-flex items-center gap-1.5 font-mono text-xs font-medium uppercase tracking-wider text-[#236BFE]">
              <MapPin className="h-3.5 w-3.5" />
              <span>Sathi Trips · Conceptual Guide</span>
            </span>
            <p className="text-xs text-[#667085]">
              Planned journey &amp; travel-expense sharing (exact rules, seat
              limits &amp; calculation pending final specification review).
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Trip workflow perspective"
            className="inline-flex rounded-lg bg-[#F6F6F6] p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={role === "driver"}
              onClick={() => setRole("driver")}
              className={cn(
                "rounded-md px-4 py-2 text-xs font-semibold transition-colors sm:text-sm",
                role === "driver"
                  ? "bg-[#101828] text-white"
                  : "text-[#333333] hover:text-[#101828]"
              )}
            >
              Trip Driver (Host)
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={role === "passenger"}
              onClick={() => setRole("passenger")}
              className={cn(
                "rounded-md px-4 py-2 text-xs font-semibold transition-colors sm:text-sm",
                role === "passenger"
                  ? "bg-[#101828] text-white"
                  : "text-[#333333] hover:text-[#101828]"
              )}
            >
              Trip Passenger (Join)
            </button>
          </div>
        </div>

        {/* Hero Block matching selected Trip Role */}
        <ScrollReveal key={`hero-${role}`}>
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="space-y-5 lg:col-span-5">
              <span className="inline-flex items-center rounded-full bg-[#EAF2FF] px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#236BFE]">
                {role === "driver"
                  ? "Sathi Trip · For Drivers"
                  : "Sathi Trip · For Passengers"}
              </span>
              <h2 className="font-display text-3xl font-semibold leading-[1.08] tracking-[-0.03em] text-[#101828] sm:text-4xl lg:text-[46px]">
                {role === "driver"
                  ? "Plan Your Trip. Share the Journey."
                  : "Discover Trips. Travel Together."}
              </h2>
              <p className="text-base leading-relaxed text-[#333333]">
                {role === "driver"
                  ? "Planning a journey? Share your travel plans with people heading in the same direction and split the travel expenses."
                  : "Find people planning journeys to your destination. Join their trip, share expenses and enjoy travelling together."}
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-1">
                {role === "driver" ? (
                  <button
                    type="button"
                    onClick={() => setAppModalOpen(true)}
                    className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-[#101828] px-6 text-sm font-semibold text-white transition-colors hover:bg-black focus:outline-none focus-visible:ring-2 focus-visible:ring-[#101828]"
                  >
                    <span>Create Your Trip</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => setAppModalOpen(true)}
                    className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-[#101828] px-6 text-sm font-semibold text-white transition-colors hover:bg-black focus:outline-none focus-visible:ring-2 focus-visible:ring-[#101828]"
                  >
                    <span>Explore Trips</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                )}
                <Link
                  href="/cost-sharing"
                  className="text-sm font-medium text-[#101828] underline decoration-[#CBCBCB] underline-offset-4 hover:decoration-[#101828]"
                >
                  Illustrative cost sharing
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7">
              {role === "driver" ? (
                <TripDriverHeroVisual />
              ) : (
                <TripPassengerHeroVisual />
              )}
            </div>
          </div>
        </ScrollReveal>

        {/* Intro Heading for 5 Steps */}
        <ScrollReveal className="mt-20 border-t border-[#E8ECF2] pt-16 sm:mt-24 sm:pt-20">
          <div className="max-w-2xl space-y-2">
            <span className="font-mono text-xs font-medium uppercase tracking-wider text-[#236BFE]">
              5 Simple Steps
            </span>
            <h2 className="font-display text-3xl font-semibold tracking-[-0.025em] text-[#101828] sm:text-4xl">
              {role === "driver"
                ? "How posting a planned trip works"
                : "How joining a planned trip works"}
            </h2>
          </div>
        </ScrollReveal>

        {/* Alternating 5 Numbered Editorial Steps */}
        <div className="mt-12 space-y-16 sm:mt-14 lg:space-y-24">
          {steps.map((step, index) => {
            const imageOnLeftDesktop = index % 2 === 0;

            return (
              <ScrollReveal key={`${role}-${step.number}`}>
                <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-14">
                  <div
                    className={cn(
                      "order-1 lg:col-span-6",
                      imageOnLeftDesktop ? "lg:order-1" : "lg:order-2"
                    )}
                  >
                    {step.visual}
                  </div>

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

        {/* Closing Section — Shared for Both Driver & Passenger Trips */}
        <ScrollReveal className="mt-20 sm:mt-24">
          <div className="overflow-hidden rounded-2xl border border-[#E8ECF2] bg-[#F8F9FB]">
            <div className="grid items-center gap-8 lg:grid-cols-12">
              <div className="space-y-4 p-7 sm:p-10 lg:col-span-6">
                <span className="font-mono text-xs font-medium uppercase tracking-wider text-[#236BFE]">
                  Sathi Trips · Pre-Launch Concept
                </span>
                <h2 className="font-display text-3xl font-semibold tracking-[-0.025em] text-[#101828] sm:text-4xl">
                  Every Great Journey Is Better Together.
                </h2>
                <p className="text-base leading-relaxed text-[#333333]">
                  Share the road, share the experience and make every trip
                  memorable.
                </p>
                <p className="text-xs leading-relaxed text-[#667085]">
                  Conceptual workflow copy—final trip cancellation, payment, seat
                  limits, and cost-sharing rules are pending specification
                  verification.
                </p>
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setAppModalOpen(true)}
                    className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-[#236BFE] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#1B5BE0] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#236BFE]"
                  >
                    <span>Create Your Trip</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleExploreTripsAction}
                    className="inline-flex h-12 items-center justify-center rounded-lg border border-[#E8ECF2] bg-white px-6 text-sm font-semibold text-[#101828] transition-colors hover:bg-[#EFEFEF] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#101828]"
                  >
                    Explore Trips
                  </button>
                </div>
              </div>

              <div className="lg:col-span-6">
                <svg
                  viewBox="0 0 560 320"
                  fill="none"
                  className="h-full w-full"
                  aria-label="Scenic highway road-trip SUV cruising across open Indian hills"
                >
                  <rect width="560" height="320" fill="#EAF2FF" />
                  <circle cx="436" cy="74" r="34" fill="#F5B800" opacity="0.32" />
                  <path
                    d="M0 194 Q150 140 310 184 T560 162 L560 320 L0 320 Z"
                    fill="#C7DCF8"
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
                  <g transform="translate(166, 150)">
                    <rect x="44" y="6" width="76" height="10" rx="4" fill="#F5B800" />
                    <path
                      d="M12 62 L24 38 L52 18 L154 18 L178 40 L192 48 L196 62 Z"
                      fill="#236BFE"
                    />
                    <path d="M58 24 L98 24 L98 40 L34 40 Z" fill="#FFFFFF" opacity="0.75" />
                    <path d="M106 24 L148 24 L164 40 L106 40 Z" fill="#FFFFFF" opacity="0.75" />
                    <circle cx="48" cy="64" r="16" fill="#101828" stroke="#FFFFFF" strokeWidth="3" />
                    <circle cx="150" cy="64" r="16" fill="#101828" stroke="#FFFFFF" strokeWidth="3" />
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
