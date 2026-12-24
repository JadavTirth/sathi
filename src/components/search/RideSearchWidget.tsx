"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeftRight,
  Calendar,
  MapPin,
  Search,
  Users,
  CarFront,
  Bike,
  ArrowRight,
  Info,
} from "lucide-react";
import { demoRouteStops } from "@/data/routes";
import {
  getSegmentAvailableSeats,
  type SegmentBooking,
} from "@/lib/routeMatching";
import { calculateCostSharing } from "@/lib/costSharing";

const corridorPlaces = [
  "Ahmedabad",
  "Dholera",
  "Sihor",
  "Bhavnagar",
  "Bagodara",
  "Vallabhipur",
  "Gandhinagar",
  "Vadodara",
  "Surat",
  "Rajkot",
  "Ahmedabad Airport",
];

const demoActiveBookings: SegmentBooking[] = [
  {
    bookingId: "bk-A",
    seatNumber: 1,
    passengerLabel: "Passenger A",
    startStopIndex: 0,
    endStopIndex: 2,
  },
  {
    bookingId: "bk-B",
    seatNumber: 1,
    passengerLabel: "Passenger B",
    startStopIndex: 2,
    endStopIndex: 3,
  },
];

export function RideSearchWidget() {
  const [origin, setOrigin] = useState("Ahmedabad");
  const [destination, setDestination] = useState("Sihor");
  const [date, setDate] = useState("2026-12-26");
  const [passengers, setPassengers] = useState(1);
  const [openField, setOpenField] = useState<"origin" | "destination" | null>(
    null
  );
  const [hasSearched, setHasSearched] = useState(false);

  const originMatches = corridorPlaces.filter((place) =>
    place.toLowerCase().includes(origin.trim().toLowerCase())
  );
  const destMatches = corridorPlaces.filter((place) =>
    place.toLowerCase().includes(destination.trim().toLowerCase())
  );

  const handleSwap = () => {
    setOrigin(destination);
    setDestination(origin);
    setHasSearched(false);
  };

  // Evaluate against actual segment-matching engine on the Gujarat corridor
  const startIndex = demoRouteStops.findIndex(
    (s) => s.name.toLowerCase() === origin.trim().toLowerCase()
  );
  const endIndex = demoRouteStops.findIndex(
    (s) => s.name.toLowerCase() === destination.trim().toLowerCase()
  );

  const isForwardDemoMatch =
    startIndex !== -1 && endIndex !== -1 && startIndex < endIndex;

  let segmentKm = 0;
  let minOpenSeats = 0;
  let etaDisplay = "";

  if (isForwardDemoMatch) {
    segmentKm =
      demoRouteStops[endIndex].kmFromStart -
      demoRouteStops[startIndex].kmFromStart;
    etaDisplay = demoRouteStops[startIndex].etaDisplay;
    const legAvailability: number[] = [];
    for (let leg = startIndex; leg < endIndex; leg++) {
      legAvailability.push(getSegmentAvailableSeats(demoActiveBookings, 3, leg));
    }
    minOpenSeats = Math.min(...legAvailability);
  }

  const costEstimate = calculateCostSharing({
    routeDistanceKm: 174,
    passengerDistanceKm: segmentKm || 40,
    perKmRate: 5,
    platformFeePct: 10,
  });

  const allowsTwoWheeler = segmentKm > 0 && segmentKm <= 50;

  return (
    <div className="relative z-20 -mt-12 mx-auto max-w-[1160px] px-5 sm:px-8">
      <div className="rounded-2xl border border-[#E8ECF2] bg-white p-4 shadow-[0_24px_60px_-20px_rgba(16,24,40,0.18)] sm:p-6">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-[#1B5BE0]">
            Route Search Demo · Matches Real Road Corridors
          </span>
          <span className="text-xs text-[#667085]">
            Try <strong className="font-medium text-[#101828]">Ahmedabad → Sihor</strong> or{" "}
            <strong className="font-medium text-[#101828]">Sihor → Bhavnagar</strong>
          </span>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            setOpenField(null);
            setHasSearched(true);
          }}
          className="grid gap-3 lg:grid-cols-12 lg:items-end"
        >
          {/* Origin Autocomplete */}
          <div className="relative lg:col-span-3">
            <label
              htmlFor="search-origin"
              className="mb-1 block text-xs font-medium text-[#667085]"
            >
              Leaving from
            </label>
            <div className="relative">
              <MapPin className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#236BFE]" />
              <input
                id="search-origin"
                type="text"
                value={origin}
                onFocus={() => setOpenField("origin")}
                onBlur={() => setTimeout(() => setOpenField(null), 150)}
                onChange={(e) => {
                  setOrigin(e.target.value);
                  setOpenField("origin");
                  setHasSearched(false);
                }}
                placeholder="City, town, or village"
                autoComplete="off"
                className="h-11 w-full rounded-xl border border-[#E8ECF2] bg-[#F8F9FB] pl-9 pr-3 text-sm font-medium text-[#101828] focus:border-[#236BFE] focus:bg-white focus:outline-none"
              />
            </div>
            {openField === "origin" && originMatches.length > 0 && (
              <ul
                role="listbox"
                aria-label="Origin suggestions"
                className="absolute left-0 right-0 top-full z-30 mt-1 max-h-48 overflow-y-auto rounded-xl border border-[#E8ECF2] bg-white p-1 shadow-xl"
              >
                {originMatches.map((place) => (
                  <li key={place}>
                    <button
                      type="button"
                      onMouseDown={(e) => {
                        e.preventDefault();
                        setOrigin(place);
                        setOpenField(null);
                      }}
                      className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm text-[#101828] hover:bg-[#F8F9FB]"
                    >
                      <MapPin className="h-3.5 w-3.5 text-[#236BFE]" />
                      <span>{place}</span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Swap Button */}
          <div className="flex justify-center lg:col-span-1">
            <button
              type="button"
              onClick={handleSwap}
              aria-label="Swap origin and destination"
              className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#E8ECF2] bg-[#F8F9FB] text-[#101828] transition-colors hover:border-[#236BFE] hover:bg-white"
            >
              <ArrowLeftRight className="h-4 w-4" />
            </button>
          </div>

          {/* Destination Autocomplete */}
          <div className="relative lg:col-span-3">
            <label
              htmlFor="search-destination"
              className="mb-1 block text-xs font-medium text-[#667085]"
            >
              Going to
            </label>
            <div className="relative">
              <MapPin className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#16A36A]" />
              <input
                id="search-destination"
                type="text"
                value={destination}
                onFocus={() => setOpenField("destination")}
                onBlur={() => setTimeout(() => setOpenField(null), 150)}
                onChange={(e) => {
                  setDestination(e.target.value);
                  setOpenField("destination");
                  setHasSearched(false);
                }}
                placeholder="City, town, or village"
                autoComplete="off"
                className="h-11 w-full rounded-xl border border-[#E8ECF2] bg-[#F8F9FB] pl-9 pr-3 text-sm font-medium text-[#101828] focus:border-[#236BFE] focus:bg-white focus:outline-none"
              />
            </div>
            {openField === "destination" && destMatches.length > 0 && (
              <ul
                role="listbox"
                aria-label="Destination suggestions"
                className="absolute left-0 right-0 top-full z-30 mt-1 max-h-48 overflow-y-auto rounded-xl border border-[#E8ECF2] bg-white p-1 shadow-xl"
              >
                {destMatches.map((place) => (
                  <li key={place}>
                    <button
                      type="button"
                      onMouseDown={(e) => {
                        e.preventDefault();
                        setDestination(place);
                        setOpenField(null);
                      }}
                      className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm text-[#101828] hover:bg-[#F8F9FB]"
                    >
                      <MapPin className="h-3.5 w-3.5 text-[#16A36A]" />
                      <span>{place}</span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Date */}
          <div className="lg:col-span-2">
            <label
              htmlFor="search-date"
              className="mb-1 block text-xs font-medium text-[#667085]"
            >
              Date
            </label>
            <div className="relative">
              <Calendar className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#667085]" />
              <input
                id="search-date"
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="h-11 w-full rounded-xl border border-[#E8ECF2] bg-[#F8F9FB] pl-9 pr-3 text-sm font-medium text-[#101828] focus:border-[#236BFE] focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          {/* Seat Count */}
          <div className="lg:col-span-1">
            <label
              htmlFor="search-seats"
              className="mb-1 block text-xs font-medium text-[#667085]"
            >
              Seats
            </label>
            <div className="relative">
              <Users className="pointer-events-none absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#667085]" />
              <select
                id="search-seats"
                value={passengers}
                onChange={(e) => setPassengers(Number(e.target.value))}
                className="h-11 w-full rounded-xl border border-[#E8ECF2] bg-[#F8F9FB] pl-8 pr-2 text-sm font-medium text-[#101828] focus:border-[#236BFE] focus:bg-white focus:outline-none"
              >
                {[1, 2, 3, 4].map((n) => (
                  <option key={n} value={n}>
                    {n}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Search CTA */}
          <div className="lg:col-span-2">
            <button
              type="submit"
              className="flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#236BFE] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#1B5BE0] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#236BFE]"
            >
              <Search className="h-4 w-4" />
              <span>Search Route</span>
            </button>
          </div>
        </form>

        {/* Live Matching Result Preview */}
        {hasSearched && (
          <div className="mt-4 rounded-xl border border-[#E8ECF2] bg-[#F8F9FB] p-4">
            {isForwardDemoMatch ? (
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded bg-[#117A4F]/10 px-2 py-0.5 font-mono text-[11px] font-semibold text-[#117A4F]">
                      {minOpenSeats >= passengers
                        ? `${minOpenSeats} seats open on segment`
                        : `Only ${minOpenSeats} open (need ${passengers})`}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded bg-white px-2 py-0.5 text-xs font-medium text-[#101828] border border-[#E8ECF2]">
                      {allowsTwoWheeler ? (
                        <>
                          <Bike className="h-3.5 w-3.5 text-[#236BFE]" />
                          Car or Bike (&le;50 km)
                        </>
                      ) : (
                        <>
                          <CarFront className="h-3.5 w-3.5 text-[#236BFE]" />
                          Car Only (&gt;50 km)
                        </>
                      )}
                    </span>
                  </div>
                  <p className="text-sm font-semibold text-[#101828]">
                    Demo Corridor Match: {origin} → {destination} ({segmentKm}{" "}
                    km · Pickup ETA {etaDisplay} on {date})
                  </p>
                  <p className="text-xs text-[#667085]">
                    Illustrative contribution for {passengers} seat(s):{" "}
                    <strong className="text-[#101828]">
                      ₹{costEstimate.passengerContribution * passengers}
                    </strong>{" "}
                    (@ ₹5/km example rate · final pricing pending legal review)
                  </p>
                </div>

                <Link
                  href="#route-demo"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#101828] px-4 py-2 text-xs font-medium text-white hover:bg-[#1D2939]"
                >
                  <span>Inspect Segment Map</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            ) : (
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-start gap-2.5 text-xs text-[#667085]">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#1B5BE0]" />
                  <span>
                    <strong className="text-[#101828]">
                      Preview Demo Notice:
                    </strong>{" "}
                    Live nationwide matching activates when the mobile app
                    launches. Right now, our interactive segment engine
                    demonstrates forward stops along{" "}
                    <strong className="text-[#101828]">
                      Ahmedabad → Dholera → Sihor → Bhavnagar
                    </strong>
                    .
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setOrigin("Ahmedabad");
                    setDestination("Sihor");
                    setPassengers(1);
                    setHasSearched(true);
                  }}
                  className="rounded-lg border border-[#E8ECF2] bg-white px-3.5 py-2 text-xs font-medium text-[#101828] hover:border-[#236BFE]"
                >
                  Load Ahmedabad → Sihor Demo
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
