import type {
  AlternativeRoadOption,
  RouteSegmentData,
  RouteStopData,
} from "@/types";

/**
 * Primary illustrative corridor requested for the segment-based booking demo:
 * Ahmedabad → Dholera → Sihor → Bhavnagar.
 * All distances, ETAs, and seat occupancy below are illustrative demonstration values.
 */
export const demoRouteStops: RouteStopData[] = [
  {
    id: "ahmedabad",
    name: "Ahmedabad",
    role: "Origin",
    kmFromStart: 0,
    etaOffsetMinutes: 0,
    etaDisplay: "08:00 AM",
    pickupNote: "Driver departs from Sarkhej Highway Junction (common route point)",
    coordinates: { x: 10, y: 24 },
    events: [
      "Driver starts journey with 3 empty seats",
      "Passenger A joins for Ahmedabad → Sihor",
      "Seat 1 occupied; Seats 2 & 3 remain open",
    ],
  },
  {
    id: "dholera",
    name: "Dholera",
    role: "Intermediate Stop",
    kmFromStart: 95,
    etaOffsetMinutes: 85,
    etaDisplay: "09:25 AM",
    pickupNote: "Safe highway stopping point near Dholera SIR approach",
    coordinates: { x: 38, y: 44 },
    events: [
      "Passenger A continues onboard (Seat 1)",
      "2 seats remain available for Dholera → Sihor or Bhavnagar",
      "Local commuters or village travellers can join without route detour",
    ],
  },
  {
    id: "sihor",
    name: "Sihor",
    role: "Segment Handoff",
    kmFromStart: 152,
    etaOffsetMinutes: 145,
    etaDisplay: "10:25 AM",
    pickupNote: "Suggested roadside pickup & drop-off point on Sihor bypass",
    coordinates: { x: 68, y: 66 },
    events: [
      "Passenger A leaves at Sihor (Seat 1 becomes free)",
      "Passenger B immediately joins Seat 1 for Sihor → Bhavnagar",
      "Seat 1 earns on two segments of the same trip",
    ],
  },
  {
    id: "bhavnagar",
    name: "Bhavnagar",
    role: "Destination",
    kmFromStart: 174,
    etaOffsetMinutes: 175,
    etaDisplay: "10:55 AM",
    pickupNote: "Final destination drop-off in Bhavnagar",
    coordinates: { x: 90, y: 76 },
    events: [
      "Passenger B completes Sihor → Bhavnagar segment",
      "Ride marked completed; both parties can rate the experience",
      "Host recovers eligible fuel cost across overlapping segments",
    ],
  },
];

export const demoRouteSegments: RouteSegmentData[] = [
  {
    id: "seg-ahm-dho",
    fromStopId: "ahmedabad",
    toStopId: "dholera",
    fromName: "Ahmedabad",
    toName: "Dholera",
    distanceKm: 95,
    durationMinutes: 85,
    totalSeats: 3,
    occupiedSeats: 1,
    availableSeats: 2,
    passengers: [
      {
        seatNumber: 1,
        label: "Passenger A",
        boardedAt: "Ahmedabad",
        alightsAt: "Sihor",
        status: "boarding",
      },
    ],
  },
  {
    id: "seg-dho-sih",
    fromStopId: "dholera",
    toStopId: "sihor",
    fromName: "Dholera",
    toName: "Sihor",
    distanceKm: 57,
    durationMinutes: 60,
    totalSeats: 3,
    occupiedSeats: 1,
    availableSeats: 2,
    passengers: [
      {
        seatNumber: 1,
        label: "Passenger A",
        boardedAt: "Ahmedabad",
        alightsAt: "Sihor",
        status: "riding",
      },
    ],
  },
  {
    id: "seg-sih-bvn",
    fromStopId: "sihor",
    toStopId: "bhavnagar",
    fromName: "Sihor",
    toName: "Bhavnagar",
    distanceKm: 22,
    durationMinutes: 30,
    totalSeats: 3,
    occupiedSeats: 1,
    availableSeats: 2,
    passengers: [
      {
        seatNumber: 1,
        label: "Passenger B",
        boardedAt: "Sihor",
        alightsAt: "Bhavnagar",
        status: "boarding",
      },
    ],
  },
];

export const demoAlternativeRoads: AlternativeRoadOption[] = [
  {
    id: "via-dholera",
    name: "Via Dholera & Sihor Highway",
    corridor: "Ahmedabad → Dholera → Sihor → Bhavnagar",
    totalDistanceKm: 174,
    estimatedDuration: "2h 55m (illustrative)",
    stops: ["Ahmedabad", "Dholera", "Sihor", "Bhavnagar"],
    activeDemoCars: 2,
    highlight:
      "Connects intermediate towns and villages along the coastal corridor.",
  },
  {
    id: "via-bagodara",
    name: "Via Bagodara & Vallabhipur",
    corridor: "Ahmedabad → Bagodara → Vallabhipur → Bhavnagar",
    totalDistanceKm: 186,
    estimatedDuration: "3h 15m (illustrative)",
    stops: ["Ahmedabad", "Bagodara", "Vallabhipur", "Bhavnagar"],
    activeDemoCars: 1,
    highlight:
      "Passengers searching via Bagodara only see hosts travelling on this specific road.",
  },
];
