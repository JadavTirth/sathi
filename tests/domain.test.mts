import test from "node:test";
import assert from "node:assert/strict";
import {
  checkSegmentSeatAvailability,
  getSegmentAvailableSeats,
  type SegmentBooking,
} from "../src/lib/routeMatching.ts";
import { calculateCostSharing } from "../src/lib/costSharing.ts";

// Stop indices: 0=Ahmedabad, 1=Dholera, 2=Sihor, 3=Bhavnagar
const baseBookings: SegmentBooking[] = [
  {
    seatNumber: 1,
    passengerLabel: "Passenger A",
    startStopIndex: 0, // Ahmedabad
    endStopIndex: 2, // Sihor
  },
];

test("allows non-overlapping booking on same seat at handoff stop (Sihor -> Bhavnagar)", () => {
  const result = checkSegmentSeatAvailability(baseBookings, 1, 2, 3);
  assert.equal(result.allowed, true);
  assert.deepEqual(result.conflictingLegs, []);
});

test("rejects overlapping booking on same seat (Dholera -> Bhavnagar overlaps Dholera -> Sihor)", () => {
  const result = checkSegmentSeatAvailability(baseBookings, 1, 1, 3);
  assert.equal(result.allowed, false);
  assert.deepEqual(result.conflictingLegs, [1]);
});

test("rejects invalid reverse or zero-length stop ranges", () => {
  assert.equal(checkSegmentSeatAvailability(baseBookings, 2, 2, 2).allowed, false);
  assert.equal(checkSegmentSeatAvailability(baseBookings, 2, 3, 1).allowed, false);
});

test("computes per-leg open seat counts accurately including sold-out and freed legs", () => {
  const bookings: SegmentBooking[] = [
    ...baseBookings,
    { seatNumber: 2, passengerLabel: "Passenger C", startStopIndex: 0, endStopIndex: 3 },
    { seatNumber: 3, passengerLabel: "Passenger D", startStopIndex: 0, endStopIndex: 2 },
    { seatNumber: 1, passengerLabel: "Passenger B", startStopIndex: 2, endStopIndex: 3 },
  ];

  // Legs 0 (Ahm->Dho) and 1 (Dho->Sih): all 3 seats occupied
  assert.equal(getSegmentAvailableSeats(bookings, 3, 0), 0);
  assert.equal(getSegmentAvailableSeats(bookings, 3, 1), 0);
  // Leg 2 (Sih->Bvn): Seat 1 (B) and Seat 2 (C) occupied, Seat 3 freed at Sihor
  assert.equal(getSegmentAvailableSeats(bookings, 3, 2), 1);
});

test("cost-sharing calculator matches Investor Brief default example (40 km @ ₹5 = ₹200)", () => {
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

test("cost-sharing calculator clamps passenger distance to route distance and bounds rate/fee", () => {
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
