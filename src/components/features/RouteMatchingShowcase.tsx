"use client";

import { useState } from "react";
import { Route, Clock, MapPin, CheckCircle2 } from "lucide-react";
import { demoAlternativeRoads } from "@/data/routes";
import { InteractiveRouteMap } from "@/components/routes/InteractiveRouteMap";
import { cn } from "@/lib/utils";

export function RouteMatchingShowcase() {
  const [selectedRoadId, setSelectedRoadId] = useState(
    demoAlternativeRoads[0].id
  );
  const selectedRoad =
    demoAlternativeRoads.find((r) => r.id === selectedRoadId) ||
    demoAlternativeRoads[0];

  return (
    <div className="space-y-10">
      <div className="rounded-2xl border border-[#E8ECF2] bg-white p-6 shadow-sm sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#E8ECF2] pb-5">
          <div>
            <span className="rounded-full bg-[#236BFE]/10 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-[#1B5BE0]">
              Interactive Demo · Alternative Road Selection
            </span>
            <h2 className="mt-2 text-2xl font-semibold tracking-[-0.02em] text-[#101828]">
              Hosts pick the exact road. Passengers match only that corridor.
            </h2>
            <p className="mt-1 text-sm text-[#667085]">
              If two highways connect Ahmedabad and Bhavnagar, passengers in
              Dholera only see vehicles actually passing through Dholera.
            </p>
          </div>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {demoAlternativeRoads.map((road) => {
            const active = road.id === selectedRoad.id;
            return (
              <button
                key={road.id}
                type="button"
                onClick={() => setSelectedRoadId(road.id)}
                className={cn(
                  "rounded-xl border p-5 text-left transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#236BFE]",
                  active
                    ? "border-[#236BFE] bg-[#236BFE]/5"
                    : "border-[#E8ECF2] bg-[#F8F9FB] hover:border-[#CFD7E3]"
                )}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 text-sm font-semibold text-[#101828]">
                    <Route className="h-4 w-4 text-[#236BFE]" />
                    {road.name}
                  </span>
                  <span className="rounded bg-white px-2 py-0.5 font-mono text-xs text-[#667085] border border-[#E8ECF2]">
                    {road.totalDistanceKm} km (demo)
                  </span>
                </div>
                <p className="mt-2 text-sm font-medium text-[#1B5BE0]">
                  {road.corridor}
                </p>
                <p className="mt-1.5 text-xs text-[#667085]">{road.highlight}</p>
                <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-[#101828]">
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5 text-[#667085]" />
                    {road.estimatedDuration}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[#117A4F]">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    {road.activeDemoCars} illustrative trip(s)
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        <div className="mt-6 rounded-xl border border-[#E8ECF2] bg-[#F8F9FB] p-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#667085]">
            Selected Road Intermediate Points ({selectedRoad.name})
          </p>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            {selectedRoad.stops.map((stop, idx) => (
              <div key={stop} className="inline-flex items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#E8ECF2] bg-white px-3 py-1.5 text-xs font-medium text-[#101828]">
                  <MapPin className="h-3.5 w-3.5 text-[#236BFE]" />
                  {stop}
                </span>
                {idx < selectedRoad.stops.length - 1 && (
                  <span className="text-[#98A2B3]">→</span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      <InteractiveRouteMap
        corridorOverrideLabel={
          selectedRoad.id === "via-bagodara"
            ? "Selected road above: Via Bagodara & Vallabhipur (isolates matches to Bagodara & Vallabhipur stops). Segment-resale simulator below uses the Via Dholera & Sihor reference trip."
            : undefined
        }
      />
    </div>
  );
}
