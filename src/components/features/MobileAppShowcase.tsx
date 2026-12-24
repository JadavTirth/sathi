"use client";

import { useState } from "react";
import {
  MapPin,
  Search,
  CarFront,
  ShieldCheck,
  CreditCard,
  Split,
  Clock,
  CheckCircle2,
  CalendarClock,
} from "lucide-react";
import { brandConfig } from "@/config/brand";
import { cn } from "@/lib/utils";

type ScreenId =
  | "passenger-home"
  | "driver-home"
  | "search-results"
  | "ride-details"
  | "booking"
  | "segment-availability";

interface AppScreenMeta {
  id: ScreenId;
  label: string;
  tag: string;
  summary: string;
}

const appScreens: AppScreenMeta[] = [
  {
    id: "passenger-home",
    label: "Passenger Home",
    tag: "Search & Trip Types",
    summary:
      "Search any origin to destination across India—with optional arrival time and support for car or bike on trips up to 50 km.",
  },
  {
    id: "driver-home",
    label: "Driver Home",
    tag: "Host & Schedule",
    summary:
      "Post a ride with mandatory departure time, pick your preferred highway, save weekly commute schedules, and choose Instant or Approve-first booking.",
  },
  {
    id: "search-results",
    label: "Search Results",
    tag: "See Before You Book",
    summary:
      "Inspect verified driver live-camera selfie, RC-sourced car model and colour, pickup ETA at your stop, and segment fuel contribution.",
  },
  {
    id: "ride-details",
    label: "Ride Details",
    tag: "Safe Pickup & Identity",
    summary:
      "View suggested safe roadside stopping points in Street View—no host detours—plus 24-hour owner permission transparency for borrowed cars.",
  },
  {
    id: "booking",
    label: "Booking",
    tag: "Atomic Seat Lock",
    summary:
      "Server-verified UPI and card checkout via planned Razorpay integration locks every spanned segment inside a single database transaction.",
  },
  {
    id: "segment-availability",
    label: "Segment Availability",
    tag: "Multi-Leg Reuse",
    summary:
      "Track free seats per road stretch so Passenger A rides Ahmedabad → Sihor and Passenger B books Seat 1 for Sihor → Bhavnagar.",
  },
];

export function MobileAppShowcase() {
  const [activeScreen, setActiveScreen] = useState<ScreenId>("segment-availability");
  const current = appScreens.find((s) => s.id === activeScreen) || appScreens[0];

  return (
    <div className="grid items-center gap-12 lg:grid-cols-12">
      {/* Left: Screen selector list */}
      <div className="space-y-6 lg:col-span-6">
        <div className="space-y-3">
          <span className="font-mono text-xs font-medium uppercase tracking-wider text-[#1B5BE0]">
            Mobile Application Preview · Flutter Concept
          </span>
          <h2 className="font-display text-3xl font-semibold tracking-[-0.025em] text-[#101828] sm:text-4xl">
            Every workflow unified in one lightweight mobile app.
          </h2>
          <p className="text-base leading-relaxed text-[#667085]">
            Explore the 6 core screens planned across our 7-phase Flutter build
            for Android and iOS. Store builds launch after company registration
            and live verification onboarding.
          </p>
        </div>

        <div className="grid gap-2.5 sm:grid-cols-2" role="tablist" aria-label="Mobile app screens">
          {appScreens.map((screen) => {
            const selected = screen.id === activeScreen;
            return (
              <button
                key={screen.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveScreen(screen.id)}
                className={cn(
                  "rounded-xl border p-3.5 text-left transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#236BFE]",
                  selected
                    ? "border-[#236BFE] bg-[#101828] text-white shadow-md"
                    : "border-[#E8ECF2] bg-white text-[#101828] hover:border-[#CFD7E3]"
                )}
              >
                <span
                  className={cn(
                    "block font-mono text-[10px] uppercase tracking-wider",
                    selected ? "text-[#72C8FF]" : "text-[#1B5BE0]"
                  )}
                >
                  {screen.tag}
                </span>
                <span className="mt-1 block text-sm font-semibold">
                  {screen.label}
                </span>
              </button>
            );
          })}
        </div>

        <div className="rounded-xl border border-[#E8ECF2] bg-white p-4 text-sm text-[#667085]">
          <strong className="font-semibold text-[#101828]">
            {current.label}:
          </strong>{" "}
          {current.summary}
        </div>
      </div>

      {/* Right: Hardware-accelerated 3D CSS smartphone mockup */}
      <div className="flex justify-center lg:col-span-6">
        <div
          className="group relative w-full max-w-[330px]"
          style={{ perspective: "1200px" }}
        >
          <div className="phone-tilt-3d relative rounded-[42px] border-[8px] border-[#101828] bg-[#081121] p-4 text-white shadow-[0_32px_70px_-20px_rgba(8,17,33,0.45)] transition-transform duration-500 ease-out">
            {/* Dynamic Island / Speaker notch */}
            <div className="mx-auto mb-4 flex h-5 w-24 items-center justify-center rounded-full bg-black">
              <span className="h-1.5 w-1.5 rounded-full bg-[#236BFE]" />
            </div>

            {/* Phone Screen Content */}
            <div className="min-h-[430px] space-y-4 rounded-[28px] border border-white/10 bg-[#0E1A30] p-4">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <span className="font-display text-sm font-semibold text-white">
                  {brandConfig.name}
                </span>
                <span className="rounded-full bg-[#236BFE]/20 px-2 py-0.5 font-mono text-[10px] text-[#72C8FF]">
                  Concept UI
                </span>
              </div>

              {activeScreen === "passenger-home" && (
                <div className="space-y-3">
                  <p className="text-xs font-medium text-white/75">
                    Find an overlapping seat
                  </p>
                  <div className="space-y-2 rounded-xl border border-white/10 bg-[#081121] p-3 text-xs">
                    <div className="flex items-center gap-2 text-white">
                      <MapPin className="h-3.5 w-3.5 text-[#236BFE]" />
                      <span>From: Ahmedabad</span>
                    </div>
                    <div className="border-t border-white/10 pt-2 flex items-center gap-2 text-white">
                      <MapPin className="h-3.5 w-3.5 text-[#16A36A]" />
                      <span>To: Sihor (Highway Stop)</span>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-[11px]">
                    <div className="rounded-lg border border-white/10 bg-white/5 p-2.5">
                      <span className="block text-white/60">Departure</span>
                      <span className="font-semibold">Time optional</span>
                    </div>
                    <div className="rounded-lg border border-white/10 bg-white/5 p-2.5">
                      <span className="block text-white/60">Short Trips</span>
                      <span className="font-semibold">Car or Bike</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-center gap-2 rounded-xl bg-[#236BFE] py-2.5 text-xs font-semibold">
                    <Search className="h-3.5 w-3.5" />
                    <span>Explore Matching Cars</span>
                  </div>
                </div>
              )}

              {activeScreen === "driver-home" && (
                <div className="space-y-3">
                  <p className="text-xs font-medium text-white/75">
                    Host a route &amp; share seats
                  </p>
                  <div className="space-y-2 rounded-xl border border-white/10 bg-[#081121] p-3 text-xs">
                    <p className="font-semibold">Ahmedabad → Bhavnagar</p>
                    <p className="text-white/65">Road: Via Dholera &amp; Sihor</p>
                    <div className="flex items-center justify-between pt-1 text-[11px] text-[#72C8FF]">
                      <span>08:00 AM (Mandatory)</span>
                      <span>3 empty seats</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 p-3 text-xs">
                    <span className="inline-flex items-center gap-1.5">
                      <CalendarClock className="h-3.5 w-3.5 text-[#72C8FF]" />
                      Weekly Commute
                    </span>
                    <span className="rounded bg-[#16A36A]/20 px-2 py-0.5 text-[10px] text-[#86EFAC]">
                      Mon–Fri
                    </span>
                  </div>
                  <div className="rounded-xl border border-white/10 bg-white/5 p-3 text-xs">
                    <span className="block text-white/60">Booking Mode</span>
                    <span className="mt-0.5 block font-semibold">
                      Approve-First (Auto-Expiry)
                    </span>
                  </div>
                </div>
              )}

              {activeScreen === "search-results" && (
                <div className="space-y-3">
                  <p className="text-xs font-medium text-white/75">
                    Cars passing Ahmedabad → Sihor
                  </p>
                  <div className="space-y-2.5 rounded-xl border border-[#236BFE]/50 bg-[#081121] p-3.5 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold">Host (Live Selfie)</span>
                      <span className="font-mono font-semibold text-[#86EFAC]">
                        ₹200*
                      </span>
                    </div>
                    <p className="text-white/70">
                      Sedan (from RC) · Silver · 2 open seats
                    </p>
                    <div className="flex items-center justify-between border-t border-white/10 pt-2 text-[11px] text-[#72C8FF]">
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3 w-3" /> ETA 10:25 AM
                      </span>
                      <span>Example rate</span>
                    </div>
                  </div>
                  <p className="text-[11px] text-white/60">
                    Number plate unlocks only after seat confirmation.
                  </p>
                </div>
              )}

              {activeScreen === "ride-details" && (
                <div className="space-y-3">
                  <p className="text-xs font-medium text-white/75">
                    Pickup &amp; Trust Details
                  </p>
                  <div className="rounded-xl border border-white/10 bg-[#081121] p-3 text-xs space-y-2">
                    <div className="flex items-center gap-2 text-[#72C8FF]">
                      <MapPin className="h-3.5 w-3.5" />
                      <span>Suggested Safe Stop (Street View)</span>
                    </div>
                    <p className="text-white/70">
                      Sarkhej Highway Junction — passenger walks to road; host
                      stays on route.
                    </p>
                  </div>
                  <div className="rounded-xl border border-[#16A36A]/35 bg-[#16A36A]/10 p-3 text-xs space-y-1">
                    <div className="flex items-center gap-1.5 text-[#86EFAC] font-semibold">
                      <ShieldCheck className="h-3.5 w-3.5" />
                      <span>DigiLocker Check (Planned)</span>
                    </div>
                    <p className="text-white/75">
                      RC vehicle match + 24h owner permission check for
                      borrowed cars.
                    </p>
                  </div>
                </div>
              )}

              {activeScreen === "booking" && (
                <div className="space-y-3">
                  <p className="text-xs font-medium text-white/75">
                    Segment Reservation &amp; Checkout
                  </p>
                  <div className="rounded-xl border border-white/10 bg-[#081121] p-3.5 text-xs space-y-2">
                    <div className="flex justify-between">
                      <span className="text-white/65">Segment</span>
                      <span className="font-semibold">Sihor → Bhavnagar</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-white/65">Seat</span>
                      <span className="font-mono text-[#72C8FF]">Seat 1 (Leg 3)</span>
                    </div>
                    <div className="flex justify-between border-t border-white/10 pt-2">
                      <span className="text-white/65">Illustrative Total</span>
                      <span className="font-mono font-semibold text-[#86EFAC]">
                        ₹110*
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 p-3 text-xs">
                    <CreditCard className="h-4 w-4 text-[#72C8FF]" />
                    <span>Planned Razorpay UPI &amp; Cards (Server Lock)</span>
                  </div>
                  <div className="flex items-center justify-center gap-1.5 rounded-xl bg-[#117A4F] py-2.5 text-xs font-semibold">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    <span>Concept Flow Preview</span>
                  </div>
                </div>
              )}

              {activeScreen === "segment-availability" && (
                <div className="space-y-3">
                  <p className="text-xs font-medium text-white/75">
                    Seat 1 Multi-Segment Occupancy
                  </p>
                  <div className="rounded-xl border border-white/10 bg-[#081121] p-3 space-y-2.5 text-xs">
                    <div className="flex items-center gap-2 text-[#72C8FF]">
                      <Split className="h-3.5 w-3.5" />
                      <span className="font-mono text-[10px] uppercase">
                        Ahmedabad → Dholera → Sihor → Bhavnagar
                      </span>
                    </div>
                    <div className="rounded-lg border border-[#236BFE] bg-[#236BFE]/20 p-2.5">
                      <span className="font-semibold">Leg 1–2: Passenger A</span>
                      <span className="block text-[11px] text-white/70">
                        Ahmedabad → Sihor (exits at Sihor)
                      </span>
                    </div>
                    <div className="rounded-lg border border-[#16A36A] bg-[#16A36A]/20 p-2.5">
                      <span className="font-semibold">Leg 3: Passenger B</span>
                      <span className="block text-[11px] text-white/70">
                        Sihor → Bhavnagar (boards same Seat 1)
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-[11px]">
                    <span className="inline-flex items-center gap-1 text-white/75">
                      <CarFront className="h-3.5 w-3.5 text-[#72C8FF]" />
                      Seats 2 &amp; 3
                    </span>
                    <span className="font-mono text-[#86EFAC]">2 open</span>
                  </div>
                </div>
              )}
            </div>

            {/* Home bar */}
            <div className="mx-auto mt-3 h-1 w-24 rounded-full bg-white/25" />
          </div>
        </div>
      </div>
    </div>
  );
}
