"use client";

import { useState } from "react";
import { Calculator, Info } from "lucide-react";
import { AnimatedCounter } from "@/components/interactions/AnimatedCounter";

export function CostSharingCalculator() {
  const [routeDistanceKm, setRouteDistanceKm] = useState(100);
  const [passengerDistanceKm, setPassengerDistanceKm] = useState(40);
  const [perKmRate, setPerKmRate] = useState(5);
  const [illustrativeFeePct, setIllustrativeFeePct] = useState(10);

  const clampedPassengerKm = Math.min(passengerDistanceKm, routeDistanceKm);
  const passengerContribution = Math.round(clampedPassengerKm * perKmRate);
  const illustrativePlatformFee = Math.round(
    (passengerContribution * illustrativeFeePct) / 100
  );
  const illustrativeHostShare = Math.max(
    0,
    passengerContribution - illustrativePlatformFee
  );

  return (
    <div className="rounded-2xl border border-[#E8ECF2] bg-white p-6 shadow-sm sm:p-8">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#E8ECF2] pb-5">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#236BFE]/10 px-3 py-1 text-xs font-medium text-[#236BFE]">
            <Calculator className="h-3.5 w-3.5" />
            <span>Educational Demo · Illustrative Example Values</span>
          </div>
          <h3 className="text-xl font-semibold tracking-[-0.02em] text-[#101828] sm:text-2xl">
            Segment Cost-Sharing Calculator
          </h3>
          <p className="text-sm text-[#667085]">
            Formula: Passenger Fare = Passenger&apos;s Travel Distance ×
            Applicable Per-Kilometre Cost
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setRouteDistanceKm(100);
            setPassengerDistanceKm(40);
            setPerKmRate(5);
            setIllustrativeFeePct(10);
          }}
          className="rounded-lg border border-[#E8ECF2] px-3 py-1.5 text-xs font-medium text-[#667085] hover:bg-[#F8F9FB] hover:text-[#101828]"
        >
          Reset to Default Example
        </button>
      </div>

      <div className="mt-6 grid gap-8 lg:grid-cols-12">
        {/* Editable sliders / inputs */}
        <div className="space-y-5 lg:col-span-7">
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <label
                htmlFor="route-distance"
                className="font-medium text-[#101828]"
              >
                Host&apos;s Total Route Distance (Example)
              </label>
              <span className="font-mono font-semibold text-[#101828]">
                {routeDistanceKm} km
              </span>
            </div>
            <input
              id="route-distance"
              type="range"
              min={20}
              max={400}
              step={5}
              value={routeDistanceKm}
              onChange={(e) => {
                const next = Number(e.target.value);
                setRouteDistanceKm(next);
                if (passengerDistanceKm > next) {
                  setPassengerDistanceKm(next);
                }
              }}
              className="h-2 w-full cursor-pointer accent-[#236BFE]"
            />
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <label
                htmlFor="passenger-distance"
                className="font-medium text-[#101828]"
              >
                Passenger&apos;s Segment Distance (Example)
              </label>
              <span className="font-mono font-semibold text-[#236BFE]">
                {clampedPassengerKm} km
              </span>
            </div>
            <input
              id="passenger-distance"
              type="range"
              min={5}
              max={routeDistanceKm}
              step={5}
              value={clampedPassengerKm}
              onChange={(e) => setPassengerDistanceKm(Number(e.target.value))}
              className="h-2 w-full cursor-pointer accent-[#236BFE]"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label
                htmlFor="per-km-rate"
                className="block text-sm font-medium text-[#101828]"
              >
                Illustrative Cost / km (₹)
              </label>
              <input
                id="per-km-rate"
                type="number"
                min={1}
                max={20}
                step={0.5}
                value={perKmRate}
                onChange={(e) => {
                  const val = Number(e.target.value);
                  if (!Number.isNaN(val) && val >= 1 && val <= 25) {
                    setPerKmRate(val);
                  }
                }}
                className="w-full rounded-lg border border-[#E8ECF2] bg-[#F8F9FB] px-3.5 py-2.5 font-mono text-sm text-[#101828] focus:border-[#236BFE] focus:bg-white focus:outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="platform-fee-pct"
                className="block text-sm font-medium text-[#101828]"
              >
                Illustrative Platform Fee (%)
              </label>
              <input
                id="platform-fee-pct"
                type="number"
                min={0}
                max={30}
                step={1}
                value={illustrativeFeePct}
                onChange={(e) => {
                  const val = Number(e.target.value);
                  if (!Number.isNaN(val) && val >= 0 && val <= 30) {
                    setIllustrativeFeePct(val);
                  }
                }}
                className="w-full rounded-lg border border-[#E8ECF2] bg-[#F8F9FB] px-3.5 py-2.5 font-mono text-sm text-[#101828] focus:border-[#236BFE] focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-2 pt-1">
            <button
              type="button"
              onClick={() => {
                setRouteDistanceKm(100);
                setPassengerDistanceKm(40);
                setPerKmRate(5);
              }}
              className="rounded-lg border border-[#E8ECF2] bg-[#F8F9FB] px-3 py-1.5 text-xs font-medium text-[#101828] hover:border-[#236BFE]"
            >
              Brief Example: 100 km / 40 km @ ₹5
            </button>
            <button
              type="button"
              onClick={() => {
                setRouteDistanceKm(174);
                setPassengerDistanceKm(152);
                setPerKmRate(5);
              }}
              className="rounded-lg border border-[#E8ECF2] bg-[#F8F9FB] px-3 py-1.5 text-xs font-medium text-[#101828] hover:border-[#236BFE]"
            >
              Ahmedabad → Sihor (152 / 174 km)
            </button>
            <button
              type="button"
              onClick={() => {
                setRouteDistanceKm(174);
                setPassengerDistanceKm(22);
                setPerKmRate(5);
              }}
              className="rounded-lg border border-[#E8ECF2] bg-[#F8F9FB] px-3 py-1.5 text-xs font-medium text-[#101828] hover:border-[#236BFE]"
            >
              Sihor → Bhavnagar (22 / 174 km)
            </button>
          </div>
        </div>

        {/* Live output summary */}
        <div className="flex flex-col justify-between rounded-xl border border-[#E8ECF2] bg-[#081121] p-6 text-white lg:col-span-5">
          <div className="space-y-4">
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-[#72C8FF]">
                Illustrative Travel Contribution
              </p>
              <p className="mt-1.5 text-4xl font-semibold tracking-[-0.03em] text-white">
                <AnimatedCounter value={passengerContribution} prefix="₹" />
              </p>
              <p className="mt-1 text-xs text-white/70">
                {clampedPassengerKm} km × ₹{perKmRate}/km (Passenger pays only
                for their road segment)
              </p>
            </div>

            <div className="space-y-2.5 border-t border-white/10 pt-4 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-white/70">
                  Illustrative Host Fuel Offset
                </span>
                <span className="font-mono font-semibold text-[#86EFAC]">
                  ₹{illustrativeHostShare}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-white/70">
                  Illustrative Platform Fee ({illustrativeFeePct}%)
                </span>
                <span className="font-mono font-medium text-white/90">
                  ₹{illustrativePlatformFee}
                </span>
              </div>
            </div>
          </div>

          <div className="mt-5 flex items-start gap-2 rounded-lg border border-white/10 bg-white/5 p-3 text-xs leading-relaxed text-white/75">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#72C8FF]" />
            <span>
              Actual per-km rates and platform fee percentages are not finalized
              and are subject to legal review. These figures do not represent
              official pricing.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
