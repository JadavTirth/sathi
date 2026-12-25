"use client";

import { useEffect, useState } from "react";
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
  Loader2,
  Route,
  Clock,
} from "lucide-react";
import { demoRouteStops } from "@/data/routes";
import {
  getSegmentAvailableSeats,
  type SegmentBooking,
} from "@/lib/routeMatching";
import { calculateCostSharing } from "@/lib/costSharing";
import type { PlaceSuggestion } from "@/app/api/maps/autocomplete/route";

interface LiveRouteResult {
  configured: boolean;
  originName: string;
  destinationName: string;
  distanceMeters: number;
  distanceKm: number;
  distanceText: string;
  durationText: string;
}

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

function usePlaceAutocomplete(
  query: string,
  isOpen: boolean
): { suggestions: PlaceSuggestion[]; isLoading: boolean } {
  const [suggestions, setSuggestions] = useState<PlaceSuggestion[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const trimmed = query.trim();
    if (!isOpen || trimmed.length < 2) {
      return;
    }

    const controller = new AbortController();
    const timer = window.setTimeout(async () => {
      setIsLoading(true);
      try {
        const res = await fetch(
          `/api/maps/autocomplete?q=${encodeURIComponent(trimmed)}`,
          { signal: controller.signal }
        );
        if (!res.ok) {
          setSuggestions([]);
          return;
        }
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
        if (!controller.signal.aborted) {
          setSuggestions([]);
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }, 220);

    return () => {
      window.clearTimeout(timer);
      controller.abort();
      setIsLoading(false);
    };
  }, [query, isOpen]);

  return {
    suggestions: isOpen && query.trim().length >= 2 ? suggestions : [],
    isLoading: isOpen && query.trim().length >= 2 ? isLoading : false,
  };
}

function normalizeCityName(value: string): string {
  return value.split(",")[0].trim().toLowerCase();
}

export function RideSearchWidget() {
  const [origin, setOrigin] = useState("Ahmedabad");
  const [originPlaceId, setOriginPlaceId] = useState<string | undefined>();
  const [destination, setDestination] = useState("Sihor");
  const [destinationPlaceId, setDestinationPlaceId] = useState<string | undefined>();
  const [date, setDate] = useState("2026-12-26");
  const [passengers, setPassengers] = useState(1);
  const [openField, setOpenField] = useState<"origin" | "destination" | null>(
    null
  );
  const [hasSearched, setHasSearched] = useState(false);
  const [isSearchingRoute, setIsSearchingRoute] = useState(false);
  const [routeError, setRouteError] = useState<string | null>(null);
  const [liveRoute, setLiveRoute] = useState<LiveRouteResult | null>(null);

  const originAutocomplete = usePlaceAutocomplete(origin, openField === "origin");
  const destAutocomplete = usePlaceAutocomplete(
    destination,
    openField === "destination"
  );

  const localOriginMatches = corridorPlaces.filter((place) =>
    place.toLowerCase().includes(origin.trim().toLowerCase())
  );
  const localDestMatches = corridorPlaces.filter((place) =>
    place.toLowerCase().includes(destination.trim().toLowerCase())
  );

  const handleSwap = () => {
    setOrigin(destination);
    setDestination(origin);
    setOriginPlaceId(destinationPlaceId);
    setDestinationPlaceId(originPlaceId);
    setHasSearched(false);
    setRouteError(null);
    setLiveRoute(null);
  };

  const runRouteSearch = async (
    nextOrigin: string,
    nextDestination: string,
    nextOriginId?: string,
    nextDestinationId?: string
  ) => {
    const cleanOrigin = nextOrigin.trim();
    const cleanDestination = nextDestination.trim();

    setOpenField(null);
    setHasSearched(true);
    setRouteError(null);

    if (cleanOrigin.length < 2 || cleanDestination.length < 2) {
      setLiveRoute(null);
      setRouteError("Please enter both origin and destination places.");
      return;
    }

    if (cleanOrigin.toLowerCase() === cleanDestination.toLowerCase()) {
      setLiveRoute(null);
      setRouteError("Origin and destination cannot be the same location.");
      return;
    }

    setIsSearchingRoute(true);
    try {
      const response = await fetch("/api/maps/distance", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          origin: cleanOrigin,
          destination: cleanDestination,
          originPlaceId: nextOriginId,
          destinationPlaceId: nextDestinationId,
        }),
      });
      const data = (await response.json()) as Partial<LiveRouteResult> & {
        error?: string;
      };

      if (!response.ok) {
        setLiveRoute(null);
        setRouteError(data.error || "Unable to compute route distance.");
        return;
      }

      if (data.configured && typeof data.distanceKm === "number") {
        setLiveRoute({
          configured: true,
          originName: data.originName || cleanOrigin,
          destinationName: data.destinationName || cleanDestination,
          distanceMeters: data.distanceMeters || 0,
          distanceKm: data.distanceKm,
          distanceText: data.distanceText || `${data.distanceKm} km`,
          durationText: data.durationText || "",
        });
      } else {
        setLiveRoute(null);
      }
    } catch {
      setLiveRoute(null);
      setRouteError("Network error while looking up Google Maps route.");
    } finally {
      setIsSearchingRoute(false);
    }
  };

  // Evaluate against actual segment-matching engine on the Gujarat corridor
  const originCity = normalizeCityName(liveRoute?.originName || origin);
  const destCity = normalizeCityName(liveRoute?.destinationName || destination);

  const startIndex = demoRouteStops.findIndex(
    (s) => s.name.toLowerCase() === originCity
  );
  const endIndex = demoRouteStops.findIndex(
    (s) => s.name.toLowerCase() === destCity
  );

  const isForwardDemoMatch =
    startIndex !== -1 && endIndex !== -1 && startIndex < endIndex;

  let demoSegmentKm = 0;
  let minOpenSeats = 0;
  let etaDisplay = "";

  if (isForwardDemoMatch) {
    demoSegmentKm =
      demoRouteStops[endIndex].kmFromStart -
      demoRouteStops[startIndex].kmFromStart;
    etaDisplay = demoRouteStops[startIndex].etaDisplay;
    const legAvailability: number[] = [];
    for (let leg = startIndex; leg < endIndex; leg++) {
      legAvailability.push(getSegmentAvailableSeats(demoActiveBookings, 3, leg));
    }
    minOpenSeats = Math.min(...legAvailability);
  }

  const effectiveDistanceKm = liveRoute?.distanceKm ?? demoSegmentKm;
  const costEstimate = calculateCostSharing({
    routeDistanceKm: Math.max(effectiveDistanceKm || 40, 40),
    passengerDistanceKm: effectiveDistanceKm || 40,
    perKmRate: 5,
    platformFeePct: 10,
  });

  const allowsTwoWheeler =
    effectiveDistanceKm > 0 && effectiveDistanceKm <= 50;

  return (
    <div className="relative z-20 -mt-12 mx-auto max-w-[1160px] px-5 sm:px-8">
      <div className="rounded-2xl border border-[#E8ECF2] bg-white p-4 shadow-[0_24px_60px_-20px_rgba(16,24,40,0.18)] sm:p-6">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-[#1B5BE0]">
            Google Maps Place &amp; Distance Lookup · Demo Seat Matching
          </span>
          <div className="flex flex-wrap items-center gap-1.5 text-xs text-[#667085]">
            <span>Try</span>
            <button
              type="button"
              onClick={() => {
                setOrigin("Ahmedabad");
                setDestination("Sihor");
                setOriginPlaceId(undefined);
                setDestinationPlaceId(undefined);
                void runRouteSearch("Ahmedabad", "Sihor");
              }}
              className="font-medium text-[#101828] underline-offset-2 hover:text-[#236BFE] hover:underline"
            >
              Ahmedabad → Sihor
            </button>
            <span>or</span>
            <button
              type="button"
              onClick={() => {
                setOrigin("Sihor");
                setDestination("Bhavnagar");
                setOriginPlaceId(undefined);
                setDestinationPlaceId(undefined);
                void runRouteSearch("Sihor", "Bhavnagar");
              }}
              className="font-medium text-[#101828] underline-offset-2 hover:text-[#236BFE] hover:underline"
            >
              Sihor → Bhavnagar
            </button>
          </div>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            void runRouteSearch(
              origin,
              destination,
              originPlaceId,
              destinationPlaceId
            );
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
                onBlur={() => setTimeout(() => setOpenField(null), 160)}
                onChange={(e) => {
                  setOrigin(e.target.value);
                  setOriginPlaceId(undefined);
                  setOpenField("origin");
                  setHasSearched(false);
                  setRouteError(null);
                  setLiveRoute(null);
                }}
                placeholder="City, town, or village"
                autoComplete="off"
                className="h-11 w-full rounded-xl border border-[#E8ECF2] bg-[#F8F9FB] pl-9 pr-3 text-sm font-medium text-[#101828] focus:border-[#236BFE] focus:bg-white focus:outline-none"
              />
            </div>
            {openField === "origin" &&
              (originAutocomplete.isLoading ||
                originAutocomplete.suggestions.length > 0 ||
                localOriginMatches.length > 0) && (
                <ul
                  role="listbox"
                  aria-label="Origin suggestions"
                  className="absolute left-0 right-0 top-full z-30 mt-1 max-h-60 overflow-y-auto rounded-xl border border-[#E8ECF2] bg-white p-1 shadow-xl"
                >
                  {originAutocomplete.isLoading && (
                    <li className="flex items-center gap-2 px-3 py-2 text-xs text-[#667085]">
                      <Loader2 className="h-3.5 w-3.5 animate-spin text-[#236BFE]" />
                      <span>Searching Google Maps places…</span>
                    </li>
                  )}
                  {originAutocomplete.suggestions.length > 0
                    ? originAutocomplete.suggestions.map((place) => (
                        <li key={place.placeId}>
                          <button
                            type="button"
                            onMouseDown={(e) => {
                              e.preventDefault();
                              setOrigin(place.fullName);
                              setOriginPlaceId(place.placeId);
                              setOpenField(null);
                            }}
                            className="flex w-full items-start gap-2 rounded-lg px-3 py-2 text-left text-sm text-[#101828] hover:bg-[#F8F9FB]"
                          >
                            <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#236BFE]" />
                            <span className="min-w-0">
                              <span className="block truncate font-medium">
                                {place.mainText}
                              </span>
                              {place.secondaryText && (
                                <span className="block truncate text-xs text-[#667085]">
                                  {place.secondaryText}
                                </span>
                              )}
                            </span>
                          </button>
                        </li>
                      ))
                    : localOriginMatches.map((place) => (
                        <li key={place}>
                          <button
                            type="button"
                            onMouseDown={(e) => {
                              e.preventDefault();
                              setOrigin(place);
                              setOriginPlaceId(undefined);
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
                onBlur={() => setTimeout(() => setOpenField(null), 160)}
                onChange={(e) => {
                  setDestination(e.target.value);
                  setDestinationPlaceId(undefined);
                  setOpenField("destination");
                  setHasSearched(false);
                  setRouteError(null);
                  setLiveRoute(null);
                }}
                placeholder="City, town, or village"
                autoComplete="off"
                className="h-11 w-full rounded-xl border border-[#E8ECF2] bg-[#F8F9FB] pl-9 pr-3 text-sm font-medium text-[#101828] focus:border-[#236BFE] focus:bg-white focus:outline-none"
              />
            </div>
            {openField === "destination" &&
              (destAutocomplete.isLoading ||
                destAutocomplete.suggestions.length > 0 ||
                localDestMatches.length > 0) && (
                <ul
                  role="listbox"
                  aria-label="Destination suggestions"
                  className="absolute left-0 right-0 top-full z-30 mt-1 max-h-60 overflow-y-auto rounded-xl border border-[#E8ECF2] bg-white p-1 shadow-xl"
                >
                  {destAutocomplete.isLoading && (
                    <li className="flex items-center gap-2 px-3 py-2 text-xs text-[#667085]">
                      <Loader2 className="h-3.5 w-3.5 animate-spin text-[#16A36A]" />
                      <span>Searching Google Maps places…</span>
                    </li>
                  )}
                  {destAutocomplete.suggestions.length > 0
                    ? destAutocomplete.suggestions.map((place) => (
                        <li key={place.placeId}>
                          <button
                            type="button"
                            onMouseDown={(e) => {
                              e.preventDefault();
                              setDestination(place.fullName);
                              setDestinationPlaceId(place.placeId);
                              setOpenField(null);
                            }}
                            className="flex w-full items-start gap-2 rounded-lg px-3 py-2 text-left text-sm text-[#101828] hover:bg-[#F8F9FB]"
                          >
                            <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#16A36A]" />
                            <span className="min-w-0">
                              <span className="block truncate font-medium">
                                {place.mainText}
                              </span>
                              {place.secondaryText && (
                                <span className="block truncate text-xs text-[#667085]">
                                  {place.secondaryText}
                                </span>
                              )}
                            </span>
                          </button>
                        </li>
                      ))
                    : localDestMatches.map((place) => (
                        <li key={place}>
                          <button
                            type="button"
                            onMouseDown={(e) => {
                              e.preventDefault();
                              setDestination(place);
                              setDestinationPlaceId(undefined);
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
              disabled={isSearchingRoute}
              className="flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#236BFE] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#1B5BE0] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#236BFE] disabled:opacity-70"
            >
              {isSearchingRoute ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Finding…</span>
                </>
              ) : (
                <>
                  <Search className="h-4 w-4" />
                  <span>Search Route</span>
                </>
              )}
            </button>
          </div>
        </form>

        {/* Live Google Maps Distance + Segment Preview Result */}
        {hasSearched && (
          <div
            aria-live="polite"
            className="mt-4 rounded-xl border border-[#E8ECF2] bg-[#F8F9FB] p-4"
          >
            {isSearchingRoute ? (
              <div className="flex items-center gap-2.5 text-sm text-[#475467]">
                <Loader2 className="h-4 w-4 animate-spin text-[#236BFE]" />
                <span>
                  Resolving place names and road distance via Google Maps…
                </span>
              </div>
            ) : routeError ? (
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-start gap-2.5 text-xs text-[#667085]">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#B42318]" />
                  <span className="text-[#101828]">{routeError}</span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setOrigin("Ahmedabad");
                    setDestination("Sihor");
                    setOriginPlaceId(undefined);
                    setDestinationPlaceId(undefined);
                    void runRouteSearch("Ahmedabad", "Sihor");
                  }}
                  className="rounded-lg border border-[#E8ECF2] bg-white px-3.5 py-2 text-xs font-medium text-[#101828] hover:border-[#236BFE]"
                >
                  Load Ahmedabad → Sihor Demo
                </button>
              </div>
            ) : liveRoute || isForwardDemoMatch ? (
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    {liveRoute && (
                      <span className="inline-flex items-center gap-1 rounded bg-[#236BFE]/10 px-2 py-0.5 font-mono text-[11px] font-semibold text-[#1B5BE0]">
                        <Route className="h-3 w-3" />
                        {liveRoute.distanceKm} km road distance ({liveRoute.distanceText})
                      </span>
                    )}
                    {liveRoute?.durationText && (
                      <span className="inline-flex items-center gap-1 rounded border border-[#E8ECF2] bg-white px-2 py-0.5 text-xs font-medium text-[#475467]">
                        <Clock className="h-3 w-3 text-[#667085]" />
                        Est. {liveRoute.durationText}
                      </span>
                    )}
                    {isForwardDemoMatch && (
                      <span className="rounded bg-[#117A4F]/10 px-2 py-0.5 font-mono text-[11px] font-semibold text-[#117A4F]">
                        {minOpenSeats >= passengers
                          ? `${minOpenSeats} seats open (demo segment)`
                          : `Only ${minOpenSeats} open in demo (need ${passengers})`}
                      </span>
                    )}
                    <span className="inline-flex items-center gap-1 rounded border border-[#E8ECF2] bg-white px-2 py-0.5 text-xs font-medium text-[#101828]">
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
                    {liveRoute
                      ? `${liveRoute.originName} → ${liveRoute.destinationName}`
                      : `Demo Corridor Match: ${origin} → ${destination}`}
                    {isForwardDemoMatch
                      ? ` · Demo Pickup ETA ${etaDisplay} on ${date}`
                      : ` · Travel date ${date}`}
                  </p>

                  <p className="text-xs text-[#667085]">
                    Illustrative contribution for {passengers} seat(s) over{" "}
                    <strong className="text-[#101828]">
                      {effectiveDistanceKm} km
                    </strong>
                    :{" "}
                    <strong className="text-[#101828]">
                      ₹{costEstimate.passengerContribution * passengers}
                    </strong>{" "}
                    (@ ₹5/km example rate · final pricing pending legal review)
                    {!isForwardDemoMatch &&
                      " · Live ride listings launch with the mobile app."}
                  </p>
                </div>

                <Link
                  href="/route-matching"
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
                    setOriginPlaceId(undefined);
                    setDestinationPlaceId(undefined);
                    void runRouteSearch("Ahmedabad", "Sihor");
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
