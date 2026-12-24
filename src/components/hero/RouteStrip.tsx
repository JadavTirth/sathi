"use client";

import { useState } from "react";

interface HighwayStop {
  id: string;
  name: string;
  km: number;
  pct: number;
  note: string;
}

interface HighwayStretch {
  id: string;
  fromId: string;
  toId: string;
  fromName: string;
  toName: string;
  distanceKm: number;
  widthPct: number;
  openSeats: number;
  totalSeats: number;
  seatOnePassenger: string;
}

const TOTAL_KM = 174;

const highwayStops: HighwayStop[] = [
  {
    id: "ahmedabad",
    name: "Ahmedabad",
    km: 0,
    pct: 0,
    note: "Start · Passenger A boards Seat 1",
  },
  {
    id: "dholera",
    name: "Dholera",
    km: 95,
    pct: (95 / TOTAL_KM) * 100,
    note: "Intermediate stop · Seats 2 & 3 open",
  },
  {
    id: "sihor",
    name: "Sihor",
    km: 152,
    pct: (152 / TOTAL_KM) * 100,
    note: "Handoff · Passenger A exits, Passenger B boards Seat 1",
  },
  {
    id: "bhavnagar",
    name: "Bhavnagar",
    km: 174,
    pct: 100,
    note: "Destination · Passenger B completes trip",
  },
];

const highwayStretches: HighwayStretch[] = [
  {
    id: "ahm-dho",
    fromId: "ahmedabad",
    toId: "dholera",
    fromName: "Ahmedabad",
    toName: "Dholera",
    distanceKm: 95,
    widthPct: (95 / TOTAL_KM) * 100,
    openSeats: 2,
    totalSeats: 3,
    seatOnePassenger: "Passenger A (Ahmedabad to Sihor)",
  },
  {
    id: "dho-sih",
    fromId: "dholera",
    toId: "sihor",
    fromName: "Dholera",
    toName: "Sihor",
    distanceKm: 57,
    widthPct: ((152 - 95) / TOTAL_KM) * 100,
    openSeats: 2,
    totalSeats: 3,
    seatOnePassenger: "Passenger A (Ahmedabad to Sihor)",
  },
  {
    id: "sih-bvn",
    fromId: "sihor",
    toId: "bhavnagar",
    fromName: "Sihor",
    toName: "Bhavnagar",
    distanceKm: 22,
    widthPct: ((174 - 152) / TOTAL_KM) * 100,
    openSeats: 2,
    totalSeats: 3,
    seatOnePassenger: "Passenger B (Sihor to Bhavnagar)",
  },
];

function HighwayMilestone({
  stop,
  selected,
  onClick,
}: {
  stop: HighwayStop;
  selected: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      className={`group flex flex-col items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#72C8FF] rounded-lg transition-transform duration-150 ${
        selected ? "-translate-y-0.5" : "hover:-translate-y-0.5"
      }`}
    >
      {/* Classic Indian highway milestone: yellow rounded top, white body */}
      <span
        className={`flex w-11 flex-col overflow-hidden rounded-t-full rounded-b-md border transition-colors duration-150 ${
          selected ? "border-[#236BFE]" : "border-[#CBD5E1]"
        }`}
      >
        <span className="block h-3.5 w-full bg-[#FACC15]" aria-hidden="true" />
        <span className="block w-full bg-white py-1 text-center font-mono text-[10px] font-semibold leading-none text-[#101828]">
          {stop.km}
        </span>
      </span>

      <span
        className={`mt-1.5 text-xs font-semibold leading-tight transition-colors duration-150 ${
          selected ? "text-[#72C8FF]" : "text-white"
        }`}
      >
        {stop.name}
      </span>
      <span className="font-mono text-[10px] text-[#94A3B8]">{stop.km} km</span>
    </button>
  );
}

export function RouteStrip() {
  const [selectedStretchId, setSelectedStretchId] = useState<string>(
    highwayStretches[0].id
  );
  const [selectedStopId, setSelectedStopId] = useState<string | null>(null);

  const activeStretch =
    highwayStretches.find((s) => s.id === selectedStretchId) ||
    highwayStretches[0];
  const activeStop = highwayStops.find((s) => s.id === selectedStopId) || null;

  const handleSelectStop = (stop: HighwayStop) => {
    setSelectedStopId((prev) => (prev === stop.id ? null : stop.id));
    const matchingStretch =
      highwayStretches.find((s) => s.fromId === stop.id) ||
      highwayStretches[highwayStretches.length - 1];
    setSelectedStretchId(matchingStretch.id);
  };

  const handleSelectStretch = (stretch: HighwayStretch) => {
    setSelectedStretchId(stretch.id);
    setSelectedStopId(null);
  };

  return (
    <div
      className="flex min-h-[400px] w-full flex-col justify-between rounded-2xl border border-white/15 bg-[#0E1A30] p-5 text-white sm:min-h-[460px] sm:p-6 lg:min-h-[520px]"
      aria-label="Route strip demonstration"
    >
      {/* Top header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3.5">
        <div>
          <p className="font-display text-sm font-semibold text-white sm:text-base">
            Ahmedabad → Dholera → Sihor → Bhavnagar
          </p>
          <p className="text-xs text-[#CBD5E1]">
            Tap a highway stretch or milestone to inspect open seats
          </p>
        </div>
        <span className="rounded-md border border-white/15 bg-[#081121] px-2.5 py-1 font-mono text-[11px] font-medium text-[#72C8FF]">
          Demo data
        </span>
      </div>

      {/* DESKTOP / TABLET HORIZONTAL ROUTE STRIP (md and up) */}
      <div className="hidden md:flex md:flex-1 md:flex-col md:justify-center md:py-4">
        {/* Milestones positioned proportionally by distance */}
        <div className="relative mb-3 h-20">
          {highwayStops.map((stop, idx) => {
            const alignment =
              idx === 0
                ? "left-0 translate-x-0"
                : idx === 1
                  ? "-translate-x-1/2"
                  : idx === 2
                    ? "-translate-x-[72%]"
                    : "right-0 translate-x-0";

            return (
              <div
                key={stop.id}
                className={`absolute top-0 ${alignment}`}
                style={
                  idx === 0 || idx === 3 ? undefined : { left: `${stop.pct}%` }
                }
              >
                <HighwayMilestone
                  stop={stop}
                  selected={selectedStopId === stop.id}
                  onClick={() => handleSelectStop(stop)}
                />
              </div>
            );
          })}
        </div>

        {/* Road line divided proportionally into 3 interactive stretches */}
        <div
          className="relative flex items-center rounded-lg border border-white/10 bg-[#081121] p-1"
          role="group"
          aria-label="Road stretches"
        >
          {highwayStretches.map((stretch, idx) => {
            const active = stretch.id === activeStretch.id;
            return (
              <button
                key={stretch.id}
                type="button"
                onClick={() => handleSelectStretch(stretch)}
                aria-pressed={active}
                style={{ width: `${stretch.widthPct}%` }}
                className={`relative flex h-9 items-center justify-center rounded-md px-1 text-[11px] font-medium transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#72C8FF] ${
                  active
                    ? "bg-[#1B5BE0] text-white"
                    : "bg-transparent text-[#CBD5E1] hover:bg-white/10"
                } ${idx < highwayStretches.length - 1 ? "border-r border-[#081121]" : ""}`}
              >
                <span className="truncate">
                  {stretch.distanceKm} km
                </span>
              </button>
            );
          })}
        </div>

        {/* 3 Seat rows aligned below the road */}
        <div className="mt-5 space-y-2.5">
          {/* Seat 1: Passenger A (0->152 km) + Passenger B (152->174 km) */}
          <div className="space-y-1">
            <div className="flex items-center justify-between text-xs">
              <span className="font-mono font-semibold text-white">Seat 1</span>
              <span className="text-[11px] text-[#CBD5E1]">
                Reused on non-overlapping stretches
              </span>
            </div>
            <div className="flex gap-1.5 text-[11px] font-medium">
              <div
                style={{ width: `${(152 / TOTAL_KM) * 100}%` }}
                className={`rounded-lg border px-3 py-2 transition-colors duration-150 ${
                  activeStretch.id === "ahm-dho" ||
                  activeStretch.id === "dho-sih"
                    ? "border-[#72C8FF] bg-[#1B5BE0] text-white"
                    : "border-white/15 bg-[#081121] text-[#CBD5E1]"
                }`}
              >
                Passenger A (Ahmedabad to Sihor)
              </div>
              <div
                style={{ width: `${(22 / TOTAL_KM) * 100}%` }}
                title="Passenger B (Sihor to Bhavnagar)"
                className={`flex items-center justify-center rounded-lg border px-1.5 py-2 text-center transition-colors duration-150 ${
                  activeStretch.id === "sih-bvn"
                    ? "border-[#86EFAC] bg-[#117A4F] text-white"
                    : "border-white/15 bg-[#081121] text-[#CBD5E1]"
                }`}
              >
                <span className="truncate">Pass. B</span>
              </div>
            </div>
            <p className="text-[11px] text-[#94A3B8]">
              Seat 1: Passenger A (Ahmedabad to Sihor), then Passenger B (Sihor
              to Bhavnagar)
            </p>
          </div>

          {/* Seat 2: open */}
          <div className="flex items-center justify-between rounded-lg border border-[#16A36A]/40 bg-[#081121] px-3 py-2 text-xs">
            <span className="font-mono font-semibold text-white">Seat 2</span>
            <span className="font-medium text-[#86EFAC]">open</span>
          </div>

          {/* Seat 3: open */}
          <div className="flex items-center justify-between rounded-lg border border-[#16A36A]/40 bg-[#081121] px-3 py-2 text-xs">
            <span className="font-mono font-semibold text-white">Seat 3</span>
            <span className="font-medium text-[#86EFAC]">open</span>
          </div>
        </div>
      </div>

      {/* MOBILE VERTICAL ROUTE STRIP (below md — zero horizontal scroll) */}
      <div className="space-y-4 py-4 md:hidden">
        <div className="space-y-2" role="group" aria-label="Vertical highway route">
          {highwayStops.map((stop, idx) => {
            const nextStretch = highwayStretches[idx];
            const stopSelected = selectedStopId === stop.id;
            const stretchSelected = nextStretch?.id === activeStretch.id;

            return (
              <div key={stop.id} className="space-y-2">
                <button
                  type="button"
                  onClick={() => handleSelectStop(stop)}
                  aria-pressed={stopSelected}
                  className={`flex w-full items-center gap-3 rounded-xl border p-2.5 text-left transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#72C8FF] ${
                    stopSelected
                      ? "border-[#72C8FF] bg-[#081121]"
                      : "border-white/10 bg-[#081121]/70"
                  }`}
                >
                  <span className="flex w-10 shrink-0 flex-col overflow-hidden rounded-t-full rounded-b-md border border-[#CBD5E1]">
                    <span
                      className="block h-3 w-full bg-[#FACC15]"
                      aria-hidden="true"
                    />
                    <span className="block w-full bg-white py-1 text-center font-mono text-[10px] font-semibold leading-none text-[#101828]">
                      {stop.km}
                    </span>
                  </span>
                  <div className="min-w-0 flex-1">
                    <span className="block text-sm font-semibold text-white">
                      {stop.name}{" "}
                      <span className="font-mono text-xs font-normal text-[#94A3B8]">
                        ({stop.km} km)
                      </span>
                    </span>
                    <span className="block text-xs text-[#CBD5E1]">
                      {stop.note}
                    </span>
                  </div>
                </button>

                {nextStretch && (
                  <div className="pl-5">
                    <button
                      type="button"
                      onClick={() => handleSelectStretch(nextStretch)}
                      aria-pressed={stretchSelected}
                      className={`flex w-full items-center justify-between rounded-lg border-l-4 px-3 py-2 text-left text-xs transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#72C8FF] ${
                        stretchSelected
                          ? "border-[#72C8FF] bg-[#1B5BE0] text-white"
                          : "border-[#236BFE]/60 bg-[#081121] text-[#CBD5E1]"
                      }`}
                    >
                      <span className="font-medium">
                        {nextStretch.fromName} → {nextStretch.toName} (
                        {nextStretch.distanceKm} km)
                      </span>
                      <span className="font-mono text-[11px]">
                        {nextStretch.openSeats} of {nextStretch.totalSeats} open
                      </span>
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Mobile 3 seat rows */}
        <div className="space-y-2 border-t border-white/10 pt-3">
          <div className="rounded-lg border border-white/15 bg-[#081121] p-3 text-xs">
            <span className="block font-mono font-semibold text-white">
              Seat 1
            </span>
            <span className="mt-1 block text-[#CBD5E1]">
              Passenger A (Ahmedabad to Sihor), then Passenger B (Sihor to
              Bhavnagar)
            </span>
          </div>
          <div className="flex items-center justify-between rounded-lg border border-[#16A36A]/40 bg-[#081121] px-3 py-2 text-xs">
            <span className="font-mono font-semibold text-white">Seat 2</span>
            <span className="font-medium text-[#86EFAC]">open</span>
          </div>
          <div className="flex items-center justify-between rounded-lg border border-[#16A36A]/40 bg-[#081121] px-3 py-2 text-xs">
            <span className="font-mono font-semibold text-white">Seat 3</span>
            <span className="font-medium text-[#86EFAC]">open</span>
          </div>
        </div>
      </div>

      {/* Bottom status bar showing open seats on selected stretch */}
      <div
        role="status"
        className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/15 bg-[#081121] px-4 py-2.5 text-xs"
      >
        <div className="text-white">
          <span className="font-semibold">
            {activeStop
              ? `${activeStop.name} (${activeStop.km} km): `
              : `${activeStretch.fromName} → ${activeStretch.toName} (${activeStretch.distanceKm} km): `}
          </span>
          <span className="text-[#CBD5E1]">
            {activeStop
              ? activeStop.note
              : `Seat 1: ${activeStretch.seatOnePassenger}`}
          </span>
        </div>
        <span className="font-mono font-semibold text-[#86EFAC]">
          {activeStretch.openSeats} of {activeStretch.totalSeats} seats open
        </span>
      </div>
    </div>
  );
}
