"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Calendar,
  Check,
  Clock,
  Footprints,
  ShieldCheck,
  UserCheck,
  Zap,
} from "lucide-react";
import { PageContainer } from "@/components/layout/PageContainer";
import { AppDownloadModal } from "@/components/common/AppDownloadModal";
import { ScrollReveal } from "@/components/interactions/ScrollReveal";
import { cn } from "@/lib/utils";

function PassengerHeroVisual() {
  return (
    <div className="overflow-hidden rounded-2xl bg-[#F6F6F6] p-4 sm:p-6">
      <div className="overflow-hidden rounded-xl border border-[#E8ECF2] bg-white">
        <svg
          viewBox="0 0 640 380"
          fill="none"
          className="h-auto w-full"
          aria-label="Illustration of a commuter along a hill highway matching with an oncoming local bike ride"
        >
          <rect width="640" height="380" fill="#EAF2FF" />
          {/* Morning hills horizon */}
          <path
            d="M0 226 Q135 162 280 208 Q420 148 640 198 L640 380 L0 380 Z"
            fill="#C9DDFB"
          />
          <path
            d="M0 264 Q190 228 400 258 T640 242 L640 380 L0 380 Z"
            fill="#0B1330"
          />
          <path
            d="M0 322 Q240 296 640 318"
            stroke="#FFFFFF"
            strokeWidth="3.5"
            strokeDasharray="18 16"
            opacity="0.7"
          />

          {/* Passenger waiting at roadside pickup landmark */}
          <g transform="translate(154, 152)">
            <circle cx="28" cy="18" r="14" fill="#101828" />
            <path d="M12 36 L44 36 L48 84 L8 84 Z" fill="#16A36A" />
            <path
              d="M16 84 L12 128 M40 84 L46 128"
              stroke="#101828"
              strokeWidth="11"
              strokeLinecap="round"
            />
            {/* Glowing pickup location pin above landmark */}
            <circle cx="28" cy="-22" r="18" fill="#16A36A" opacity="0.18" />
            <circle cx="28" cy="-22" r="7" fill="#16A36A" />
          </g>

          {/* Oncoming bike rider approaching along the same corridor */}
          <g transform="translate(320, 174)">
            <circle cx="34" cy="106" r="26" fill="#101828" stroke="#FFFFFF" strokeWidth="3" />
            <circle cx="152" cy="106" r="26" fill="#101828" stroke="#FFFFFF" strokeWidth="3" />
            <path
              d="M34 106 L80 74 L124 72 L152 106"
              stroke="#FFFFFF"
              strokeWidth="6"
              strokeLinecap="round"
            />
            <path d="M74 68 C88 52, 118 52, 128 68 Z" fill="#236BFE" />
            <circle cx="96" cy="22" r="12" fill="#236BFE" />
            <path d="M84 36 L108 38 L112 70 L80 70 Z" fill="#FFFFFF" />
          </g>
        </svg>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#E8ECF2] bg-white px-4 py-3 text-xs">
          <div className="flex items-center gap-2 text-[#101828]">
            <Footprints className="h-3.5 w-3.5 text-[#16A36A]" />
            <span className="font-medium">
              250 m walk to pickup · 14 km local bike ride (Example)
            </span>
          </div>
          <span className="rounded-full bg-[#EAF2FF] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#236BFE]">
            Proposed · Up to 50 km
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
        <div className="mb-3 flex items-center justify-between">
          <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-[#667085]">
            Search Local Bike Rides
          </span>
          <span className="rounded-full bg-[#F6F6F6] px-2.5 py-0.5 text-[11px] font-medium text-[#101828]">
            Up to 50 km routes
          </span>
        </div>

        <div className="relative space-y-2">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-5 left-[17px] top-5 z-10 w-px bg-[#101828]"
          />
          <div className="relative rounded-lg bg-[#F6F6F6] px-3 py-2.5 pl-9">
            <span
              aria-hidden="true"
              className="absolute left-3.5 top-1/2 h-2 w-2 -translate-y-1/2 rounded-full bg-[#101828]"
            />
            <p className="text-[10px] uppercase tracking-wide text-[#667085]">
              Pickup
            </p>
            <p className="text-xs font-semibold text-[#101828]">
              Waghawadi Road, Bhavnagar
            </p>
          </div>
          <div className="relative rounded-lg bg-[#F6F6F6] px-3 py-2.5 pl-9">
            <span
              aria-hidden="true"
              className="absolute left-3.5 top-1/2 h-2 w-2 -translate-y-1/2 bg-[#101828]"
            />
            <p className="text-[10px] uppercase tracking-wide text-[#667085]">
              Destination
            </p>
            <p className="text-xs font-semibold text-[#101828]">
              Chitra GIDC Junction (11 km)
            </p>
          </div>
        </div>

        <div className="mt-3 flex items-center justify-between rounded-lg border border-[#E8ECF2] px-3 py-2 text-xs">
          <span className="inline-flex items-center gap-1.5 font-medium text-[#101828]">
            <Calendar className="h-3.5 w-3.5 text-[#236BFE]" />
            <span>Morning Commute · Selected Date</span>
          </span>
          <span className="font-mono text-[11px] font-medium text-[#236BFE]">
            Search
          </span>
        </div>
      </div>
    </div>
  );
}

function StepTwoVisual() {
  const [selectedRiderIdx, setSelectedRiderIdx] = useState<0 | 1>(0);

  const riders = [
    {
      time: "08:40 AM",
      pickup: "Pickup: Victoria Park Gate · 250 m walk",
      meta: "Direct route · 1 seat open",
    },
    {
      time: "09:05 AM",
      pickup: "Pickup: Panwadi Chowk · 400 m walk",
      meta: "Same road · 1 seat open",
    },
  ];

  return (
    <div className="rounded-2xl bg-[#F6F6F6] p-5 sm:p-7">
      <div className="w-full overflow-hidden rounded-xl border border-[#E8ECF2] bg-white p-4 shadow-xs sm:aspect-[16/10] sm:p-5">
        <div className="mb-3 flex items-center justify-between">
          <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-[#667085]">
            Riders Heading Your Way
          </span>
          <span className="rounded-full bg-[#EAF2FF] px-2.5 py-0.5 text-[11px] font-medium text-[#236BFE]">
            Compare Stops
          </span>
        </div>

        <div className="space-y-2.5">
          {riders.map((option, idx) => {
            const active = selectedRiderIdx === idx;
            return (
              <button
                key={option.time}
                type="button"
                onClick={() => setSelectedRiderIdx(idx as 0 | 1)}
                className={cn(
                  "flex w-full items-center justify-between gap-3 rounded-lg border px-3.5 py-3 text-left transition-colors",
                  active
                    ? "border-[#101828] bg-[#101828] text-white"
                    : "border-[#E8ECF2] bg-[#F8F9FB] text-[#101828] hover:bg-[#EFEFEF]"
                )}
              >
                <div className="space-y-0.5">
                  <p className="inline-flex items-center gap-1.5 text-xs font-semibold">
                    <Clock className="h-3.5 w-3.5 text-[#72C8FF]" />
                    <span>{option.time}</span>
                  </p>
                  <p
                    className={cn(
                      "text-[11px]",
                      active ? "text-[#D5D9EA]" : "text-[#667085]"
                    )}
                  >
                    {option.pickup}
                  </p>
                </div>
                <span
                  className={cn(
                    "shrink-0 rounded-full px-2 py-0.5 text-[10px] font-medium",
                    active
                      ? "bg-white/15 text-white"
                      : "bg-white text-[#333333]"
                  )}
                >
                  {option.meta}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function StepThreeVisual() {
  return (
    <div className="rounded-2xl bg-[#F6F6F6] p-5 sm:p-7">
      <div className="w-full overflow-hidden rounded-xl border border-[#E8ECF2] bg-white p-4 shadow-xs sm:aspect-[16/10] sm:p-5">
        {/* Verified rider photo & bike details */}
        <div className="flex items-center justify-between border-b border-[#E8ECF2] pb-3">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#101828] text-xs font-semibold text-white">
              VS
            </span>
            <div>
              <p className="text-sm font-semibold text-[#101828]">
                Vikram S. · Verified Rider
              </p>
              <p className="text-[11px] text-[#667085]">
                Commuter Motorcycle · Blue (RC Checked)
              </p>
            </div>
          </div>
          <ShieldCheck className="h-4 w-4 text-[#16A36A]" />
        </div>

        {/* Mandatory transparency details: pickup point, walking distance, fare */}
        <div className="mt-3.5 grid grid-cols-2 gap-2.5 text-xs">
          <div className="rounded-lg bg-[#F8F9FB] p-2.5">
            <p className="text-[10px] uppercase tracking-wide text-[#667085]">
              Pickup &amp; Walk
            </p>
            <p className="mt-0.5 font-semibold text-[#101828]">
              Victoria Gate · 250 m walk
            </p>
          </div>
          <div className="rounded-lg bg-[#F8F9FB] p-2.5">
            <p className="text-[10px] uppercase tracking-wide text-[#667085]">
              Shared Expense
            </p>
            <p className="mt-0.5 font-semibold text-[#236BFE]">
              Distance split (Preview)
            </p>
          </div>
        </div>

        <p className="mt-3 text-[11px] text-[#667085]">
          Rider photo, vehicle colour/model, walking distance, and fare share
          are visible before booking.
        </p>
      </div>
    </div>
  );
}

function StepFourVisual() {
  const [bookingMode, setBookingMode] = useState<"instant" | "approval">(
    "instant"
  );
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="rounded-2xl bg-[#F6F6F6] p-5 sm:p-7">
      <div className="w-full overflow-hidden rounded-xl border border-[#E8ECF2] bg-white p-4 shadow-xs sm:aspect-[16/10] sm:p-5">
        <div className="mb-3 flex items-center justify-between">
          <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-[#667085]">
            Booking Mode · Demo
          </span>
          <span className="rounded-full bg-[#F6F6F6] px-2.5 py-0.5 text-[11px] font-medium text-[#333333]">
            1 Pillion Seat
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={() => {
              setBookingMode("instant");
              setSubmitted(false);
            }}
            className={cn(
              "rounded-lg border p-2.5 text-left text-xs transition-colors",
              bookingMode === "instant"
                ? "border-[#236BFE] bg-[#EAF2FF]/70 text-[#101828]"
                : "border-[#E8ECF2] bg-[#F8F9FB] text-[#333333]"
            )}
          >
            <p className="inline-flex items-center gap-1.5 font-semibold">
              <Zap className="h-3.5 w-3.5 text-[#236BFE]" />
              <span>Instant Book</span>
            </p>
            <p className="mt-0.5 text-[11px] text-[#667085]">
              Seat confirmed right away
            </p>
          </button>

          <button
            type="button"
            onClick={() => {
              setBookingMode("approval");
              setSubmitted(false);
            }}
            className={cn(
              "rounded-lg border p-2.5 text-left text-xs transition-colors",
              bookingMode === "approval"
                ? "border-[#101828] bg-[#101828] text-white"
                : "border-[#E8ECF2] bg-[#F8F9FB] text-[#333333]"
            )}
          >
            <p className="inline-flex items-center gap-1.5 font-semibold">
              <UserCheck className="h-3.5 w-3.5 text-[#72C8FF]" />
              <span>Approval-Based</span>
            </p>
            <p
              className={cn(
                "mt-0.5 text-[11px]",
                bookingMode === "approval" ? "text-[#D5D9EA]" : "text-[#667085]"
              )}
            >
              Rider confirms request
            </p>
          </button>
        </div>

        <button
          type="button"
          onClick={() => setSubmitted((prev) => !prev)}
          className={cn(
            "mt-3.5 inline-flex w-full items-center justify-center gap-1.5 rounded-lg px-4 py-2.5 text-xs font-semibold transition-colors",
            submitted
              ? "bg-[#16A36A] text-white"
              : "bg-[#101828] text-white hover:bg-black"
          )}
        >
          {submitted ? (
            <>
              <Check className="h-3.5 w-3.5" />
              <span>
                {bookingMode === "instant"
                  ? "Instant Seat Previewed (Demo)"
                  : "Request Sent to Rider (Demo)"}
              </span>
            </>
          ) : (
            <span>
              {bookingMode === "instant"
                ? "Try Instant Booking"
                : "Send Booking Request"}
            </span>
          )}
        </button>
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
          aria-label="Illustration of passenger meeting rider at agreed stop and travelling along the corridor"
        >
          <rect width="480" height="300" fill="#F8F9FB" />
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

          {/* Pickup stop shelter */}
          <rect x="52" y="128" width="66" height="68" rx="8" fill="#EAF2FF" />
          <circle cx="85" cy="146" r="8" fill="#236BFE" />
          <rect x="64" y="164" width="42" height="6" rx="3" fill="#101828" />

          {/* Destination pin */}
          <circle cx="408" cy="148" r="14" fill="#16A36A" opacity="0.18" />
          <circle cx="408" cy="148" r="6" fill="#16A36A" />

          {/* Rider + pillion moving toward destination */}
          <g transform="translate(202, 118)">
            <circle cx="28" cy="86" r="21" fill="#101828" stroke="#FFFFFF" strokeWidth="3" />
            <circle cx="110" cy="86" r="21" fill="#101828" stroke="#FFFFFF" strokeWidth="3" />
            <path
              d="M28 86 L62 60 L92 60 L110 86"
              stroke="#FFFFFF"
              strokeWidth="5"
              strokeLinecap="round"
            />
            <path d="M56 54 C68 42, 92 42, 100 54 Z" fill="#16A36A" />
            {/* Driver */}
            <circle cx="78" cy="18" r="10" fill="#236BFE" />
            <path d="M68 30 L88 32 L90 58 L64 58 Z" fill="#101828" />
            {/* Passenger */}
            <circle cx="52" cy="20" r="9.5" fill="#16A36A" />
            <path d="M43 32 L61 32 L63 56 L41 56 Z" fill="#333333" />
          </g>
        </svg>
      </div>
    </div>
  );
}

const passengerSteps = [
  {
    number: "01",
    title: "Enter Your Destination",
    description:
      "Add your pickup location, destination and travel date to discover available bike rides.",
    note: "Proposed for local journeys up to 50 km across town—daily office commutes, campus runs, or transit connections.",
    visual: <StepOneVisual />,
  },
  {
    number: "02",
    title: "Explore Available Rides",
    description:
      "Find riders travelling along your route and compare departure times and pickup locations.",
    note: "See only riders already passing along your road so pickup walks stay brief and predictable.",
    visual: <StepTwoVisual />,
  },
  {
    number: "03",
    title: "Choose Your Rider",
    description:
      "Check the rider's verified profile, bike details, pickup point and shared travel cost.",
    note: "You inspect the rider's photo, vehicle information, exact pickup location, walking distance, and fare share up front.",
    visual: <StepThreeVisual />,
  },
  {
    number: "04",
    title: "Book Your Seat",
    description:
      "Choose an instant booking or send a request and wait for the rider's approval.",
    note: "Instant booking confirms immediately where enabled, while approval-based rides let the host confirm your timing first.",
    visual: <StepFourVisual />,
  },
  {
    number: "05",
    title: "Meet & Enjoy the Ride",
    description:
      "Reach your agreed pickup point, meet your rider and enjoy travelling together.",
    note: "Meet at the pinned roadside spot, put your helmet on, and hop off cleanly when you arrive.",
    visual: <StepFiveVisual />,
  },
] as const;

const whyRideBenefits = [
  {
    index: "01",
    title: "Affordable Journeys",
    detail: "Share travel expenses instead of travelling alone.",
  },
  {
    index: "02",
    title: "Verified Riders",
    detail: "View rider and vehicle details before booking.",
  },
  {
    index: "03",
    title: "Convenient Pickup",
    detail: "Get a suggested pickup point along the route.",
  },
  {
    index: "04",
    title: "Same Direction",
    detail: "Find rides already heading towards your destination.",
  },
] as const;

export function BikePassengerHowItWorksSection() {
  const [appModalOpen, setAppModalOpen] = useState(false);

  return (
    <section
      id="bike-passenger-how-it-works"
      className="border-t border-[#E8ECF2] bg-white py-16 text-[#101828] sm:py-24"
    >
      <PageContainer>
        {/* Hero Block */}
        <ScrollReveal>
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="space-y-5 lg:col-span-5">
              <span className="inline-flex items-center rounded-full bg-[#EAF2FF] px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#236BFE]">
                Upcoming Bike Rides · Up to 50 km
              </span>
              <h2 className="font-display text-3xl font-semibold leading-[1.08] tracking-[-0.03em] text-[#101828] sm:text-4xl lg:text-[46px]">
                Find Your Ride. Share Your Journey.
              </h2>
              <p className="text-base leading-relaxed text-[#333333]">
                Heading somewhere? Find a rider travelling your way, book an
                available seat and share the journey expenses.
              </p>
              <p className="text-xs leading-relaxed text-[#667085]">
                Proposed for short trips up to 50 km following our initial
                car-first launch; bike booking is not live yet.
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-1">
                <button
                  type="button"
                  onClick={() => setAppModalOpen(true)}
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-[#101828] px-6 text-sm font-semibold text-white transition-colors hover:bg-black focus:outline-none focus-visible:ring-2 focus-visible:ring-[#101828]"
                >
                  <span>Find a Bike Ride</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
                <Link
                  href="/cost-sharing"
                  className="text-sm font-medium text-[#101828] underline decoration-[#CBCBCB] underline-offset-4 hover:decoration-[#101828]"
                >
                  Cost-sharing guide
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7">
              <PassengerHeroVisual />
            </div>
          </div>
        </ScrollReveal>

        {/* 01. Intro Guide */}
        <ScrollReveal className="mt-20 border-t border-[#E8ECF2] pt-16 sm:mt-24 sm:pt-20">
          <div className="max-w-2xl space-y-3">
            <h2 className="font-display text-3xl font-semibold tracking-[-0.025em] text-[#101828] sm:text-4xl">
              A Simple Guide to Bike Rides
            </h2>
            <p className="text-base leading-relaxed text-[#333333] sm:text-lg">
              Your next journey is just a few simple steps away.
            </p>
          </div>
        </ScrollReveal>

        {/* 02. Five Numbered Steps (Alternating desktop, visual above text on mobile) */}
        <div className="mt-14 space-y-16 sm:mt-16 lg:space-y-24">
          {passengerSteps.map((step, index) => {
            const imageOnLeftDesktop = index % 2 === 0;

            return (
              <ScrollReveal key={step.number}>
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

        {/* 03. Why Ride with Sathi? (Editorial Index Layout — Zero Cards) */}
        <ScrollReveal className="mt-20 border-t border-[#E8ECF2] pt-16 sm:mt-24 sm:pt-20">
          <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="space-y-6 lg:col-span-5">
              <div className="space-y-2">
                <span className="font-mono text-xs font-medium uppercase tracking-wider text-[#236BFE]">
                  Why Ride With Sathi?
                </span>
                <h2 className="font-display text-3xl font-semibold tracking-[-0.025em] text-[#101828] sm:text-4xl">
                  A Better Way to Reach Your Destination.
                </h2>
              </div>

              <div className="overflow-hidden rounded-2xl bg-[#F6F6F6] p-4">
                <svg
                  viewBox="0 0 420 260"
                  fill="none"
                  className="h-auto w-full rounded-xl bg-white"
                  aria-label="Minimal corridor diagram showing convenient roadside pickup along the rider's route"
                >
                  <rect width="420" height="260" fill="#F8F9FB" />
                  <path
                    d="M36 194 C132 190, 178 96, 268 94 C324 92, 356 122, 384 118"
                    stroke="#101828"
                    strokeWidth="22"
                    strokeLinecap="round"
                  />
                  <path
                    d="M36 194 C132 190, 178 96, 268 94 C324 92, 356 122, 384 118"
                    stroke="#FFFFFF"
                    strokeWidth="2.5"
                    strokeDasharray="10 10"
                    strokeLinecap="round"
                  />
                  <circle cx="54" cy="194" r="10" fill="#236BFE" stroke="#FFFFFF" strokeWidth="3" />
                  <circle cx="222" cy="116" r="10" fill="#F5B800" stroke="#FFFFFF" strokeWidth="3" />
                  <circle cx="372" cy="118" r="10" fill="#16A36A" stroke="#FFFFFF" strokeWidth="3" />
                  <rect x="148" y="42" width="148" height="32" rx="16" fill="#FFFFFF" stroke="#E8ECF2" />
                  <circle cx="168" cy="58" r="5" fill="#16A36A" />
                  <rect x="182" y="54" width="96" height="8" rx="4" fill="#101828" />
                </svg>
              </div>
            </div>

            {/* Clean borderless typographic rows separated by thin horizontal hairlines */}
            <div className="divide-y divide-[#E8ECF2] border-y border-[#E8ECF2] lg:col-span-7">
              {whyRideBenefits.map((item) => (
                <div
                  key={item.index}
                  className="grid items-baseline gap-2 py-6 sm:grid-cols-12 sm:gap-6"
                >
                  <span className="font-mono text-xs font-semibold text-[#236BFE] sm:col-span-2">
                    {item.index}
                  </span>
                  <h3 className="font-display text-xl font-semibold tracking-[-0.015em] text-[#101828] sm:col-span-4">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#667085] sm:col-span-6">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>

        {/* 04. Final CTA */}
        <ScrollReveal className="mt-20 sm:mt-24">
          <div className="overflow-hidden rounded-2xl border border-[#E8ECF2] bg-[#F8F9FB]">
            <div className="grid items-center gap-8 lg:grid-cols-12">
              <div className="space-y-4 p-7 sm:p-10 lg:col-span-6">
                <span className="font-mono text-xs font-medium uppercase tracking-wider text-[#236BFE]">
                  Pre-Launch · Join Early Access
                </span>
                <h2 className="font-display text-3xl font-semibold tracking-[-0.025em] text-[#101828] sm:text-4xl">
                  Your Destination Is Closer Together.
                </h2>
                <p className="text-base leading-relaxed text-[#333333]">
                  Find a ride going your way and make your next journey more
                  affordable.
                </p>
                <p className="text-xs leading-relaxed text-[#667085]">
                  Local bike rides (up to 50 km) roll out following our car-first
                  launch. Reserve your spot in our early-access updates.
                </p>
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => setAppModalOpen(true)}
                    className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-[#236BFE] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#1B5BE0] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#236BFE]"
                  >
                    <span>Find Your Bike Ride</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="lg:col-span-6">
                <svg
                  viewBox="0 0 560 320"
                  fill="none"
                  className="h-full w-full"
                  aria-label="Open road illustration at golden hour for bike commuting"
                >
                  <rect width="560" height="320" fill="#EAF2FF" />
                  <circle cx="430" cy="78" r="34" fill="#F5B800" opacity="0.34" />
                  <path
                    d="M0 198 Q155 168 310 196 T560 178 L560 320 L0 320 Z"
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
                    <path d="M50 50 C60 40, 82 40, 88 50 Z" fill="#16A36A" />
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
