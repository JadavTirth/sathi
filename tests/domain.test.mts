import test from "node:test";
import assert from "node:assert/strict";
import {
  attemptConcurrentSegmentBookings,
  cancelDriverRide,
  cancelPassengerBooking,
  checkSegmentSeatAvailability,
  getRouteSegmentSummary,
  getSegmentAvailableSeats,
  modifyRideRouteStops,
  type RideBookingState,
  type SegmentBooking,
} from "../src/lib/routeMatching.ts";
import { calculateCostSharing } from "../src/lib/costSharing.ts";

// Stop indices: 0=Ahmedabad, 1=Dholera, 2=Sihor, 3=Bhavnagar
const stops = ["Ahmedabad", "Dholera", "Sihor", "Bhavnagar"];

const baseBookings: SegmentBooking[] = [
  {
    bookingId: "bk-A",
    seatNumber: 1,
    passengerLabel: "Passenger A",
    startStopIndex: 0, // Ahmedabad
    endStopIndex: 2, // Sihor
  },
];

const initialRideState: RideBookingState = {
  status: "active",
  totalSeats: 3,
  stopNames: stops,
  bookings: baseBookings,
};

test("1. Sequential seat reuse: Passenger B books Seat 1 at Sihor -> Bhavnagar", () => {
  const result = checkSegmentSeatAvailability(baseBookings, 1, 2, 3);
  assert.equal(result.allowed, true);
  assert.deepEqual(result.conflictingLegs, []);
});

test("2. Overlapping bookings: Dholera -> Bhavnagar on Seat 1 is rejected", () => {
  const result = checkSegmentSeatAvailability(baseBookings, 1, 1, 3);
  assert.equal(result.allowed, false);
  assert.deepEqual(result.conflictingLegs, [1]);
});

test("3. Full segments: 3/3 occupied returns 0 open on legs 0 & 1, opens at Sihor", () => {
  const bookings: SegmentBooking[] = [
    ...baseBookings,
    { bookingId: "bk-C", seatNumber: 2, passengerLabel: "Passenger C", startStopIndex: 0, endStopIndex: 3 },
    { bookingId: "bk-D", seatNumber: 3, passengerLabel: "Passenger D", startStopIndex: 0, endStopIndex: 2 },
    { bookingId: "bk-B", seatNumber: 1, passengerLabel: "Passenger B", startStopIndex: 2, endStopIndex: 3 },
  ];

  assert.equal(getSegmentAvailableSeats(bookings, 3, 0), 0);
  assert.equal(getSegmentAvailableSeats(bookings, 3, 1), 0);
  assert.equal(getSegmentAvailableSeats(bookings, 3, 2), 1);
});

test("4 & 5. Invalid pickup/drop locations and same pickup & destination rejected", () => {
  assert.equal(checkSegmentSeatAvailability(baseBookings, 2, 2, 2).allowed, false);
  assert.equal(checkSegmentSeatAvailability(baseBookings, 2, 3, 1).allowed, false);
  assert.equal(checkSegmentSeatAvailability(baseBookings, 2, -1, 2).allowed, false);
  assert.equal(checkSegmentSeatAvailability(baseBookings, 2, 0, 5, 3).allowed, false);
});

test("6. Simultaneous booking attempts: atomic lock accepts first and rejects second on same seat", () => {
  const { nextState, results } = attemptConcurrentSegmentBookings(initialRideState, [
    { bookingId: "req-1", seatNumber: 2, passengerLabel: "User 1", startStopIndex: 0, endStopIndex: 2 },
    { bookingId: "req-2", seatNumber: 2, passengerLabel: "User 2", startStopIndex: 1, endStopIndex: 3 },
  ]);

  assert.equal(results[0].accepted, true);
  assert.equal(results[1].accepted, false);
  assert.equal(nextState.bookings.length, 2);
});

test("7. Passenger cancellation frees only their booked segments", () => {
  const afterBoth = attemptConcurrentSegmentBookings(initialRideState, [
    { bookingId: "bk-B", seatNumber: 1, passengerLabel: "Passenger B", startStopIndex: 2, endStopIndex: 3 },
  ]).nextState;

  const afterCancelA = cancelPassengerBooking(afterBoth, "bk-A");
  // Ahmedabad->Dholera and Dholera->Sihor now have all 3 seats open; Sihor->Bhavnagar still has Seat 1 (B)
  assert.equal(getSegmentAvailableSeats(afterCancelA.bookings, 3, 0), 3);
  assert.equal(getSegmentAvailableSeats(afterCancelA.bookings, 3, 1), 3);
  assert.equal(getSegmentAvailableSeats(afterCancelA.bookings, 3, 2), 2);
});

test("8. Driver cancellation cancels all active bookings and lists refunds", () => {
  const { nextState, refundedBookings } = cancelDriverRide(initialRideState);
  assert.equal(nextState.status, "cancelled_by_driver");
  assert.equal(nextState.bookings.length, 0);
  assert.equal(refundedBookings.length, 1);
  assert.equal(refundedBookings[0].passengerLabel, "Passenger A");
});

test("9. Route modification flags bookings whose intermediate stop was removed", () => {
  const { impactedBookings, unaffectedBookings } = modifyRideRouteStops(
    {
      ...initialRideState,
      bookings: [
        ...baseBookings, // Ahmedabad -> Sihor
        { bookingId: "bk-E", seatNumber: 2, passengerLabel: "Passenger E", startStopIndex: 0, endStopIndex: 3 }, // Ahmedabad -> Bhavnagar
      ],
    },
    ["Ahmedabad", "Bagodara", "Vallabhipur", "Bhavnagar"]
  );

  assert.equal(impactedBookings.length, 1);
  assert.equal(impactedBookings[0].passengerLabel, "Passenger A");
  assert.equal(unaffectedBookings.length, 1);
  assert.equal(unaffectedBookings[0].passengerLabel, "Passenger E");
});

test("10 & 11. Intermediate joining (Dholera -> Bhavnagar) updates per-segment availability", () => {
  const { nextState, results } = attemptConcurrentSegmentBookings(initialRideState, [
    { bookingId: "bk-mid", seatNumber: 2, passengerLabel: "Intermediate Rider", startStopIndex: 1, endStopIndex: 3 },
  ]);
  assert.equal(results[0].accepted, true);

  const summary = getRouteSegmentSummary(nextState);
  assert.deepEqual(
    summary.map((s) => s.availableSeats),
    [2, 1, 2]
  );
});

test("Cost-sharing calculator matches Investor Brief default example (40 km @ ₹5 = ₹200)", () => {
  const res = calculateCostSharing({
    routeDistanceKm: 100,
    passengerDistanceKm: 40,
    perKmRate: 5,
    platformFeePct: 10,
  });
  assert.equal(res.clampedPassengerKm, 40);
  assert.equal(res.passengerContribution, 200);
  assert.equal(res.illustrativePlatformFee, 20);
  assert.equal(res.illustrativeHostShare, 180);
});

test("Cost-sharing calculator clamps passenger distance and bounds rate/fee", () => {
  const res = calculateCostSharing({
    routeDistanceKm: 80,
    passengerDistanceKm: 150,
    perKmRate: 99,
    platformFeePct: 80,
  });
  assert.equal(res.clampedPassengerKm, 80);
  assert.equal(res.passengerContribution, 80 * 25);
  assert.equal(res.illustrativePlatformFee, Math.round((80 * 25 * 30) / 100));
});
