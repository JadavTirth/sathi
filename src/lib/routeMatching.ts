export interface SegmentBooking {
  seatNumber: number;
  passengerLabel: string;
  startStopIndex: number;
  endStopIndex: number;
}

export interface SegmentCheckResult {
  allowed: boolean;
  reason: string;
  conflictingLegs: number[];
}

/**
 * Checks whether a requested [startStopIndex, endStopIndex) range overlaps
 * any existing booking on the same seat. Touching endpoints (e.g. A exits at
 * Sihor [0,2) and B boards at Sihor [2,3)) are non-overlapping and allowed.
 */
export function checkSegmentSeatAvailability(
  existingBookings: SegmentBooking[],
  seatNumber: number,
  startStopIndex: number,
  endStopIndex: number
): SegmentCheckResult {
  if (startStopIndex >= endStopIndex || startStopIndex < 0) {
    return {
      allowed: false,
      reason: "Invalid stop range: destination must come after pickup.",
      conflictingLegs: [],
    };
  }

  const sameSeat = existingBookings.filter((b) => b.seatNumber === seatNumber);
  const conflictingLegs: number[] = [];

  for (const booking of sameSeat) {
    const overlaps =
      startStopIndex < booking.endStopIndex &&
      endStopIndex > booking.startStopIndex;
    if (overlaps) {
      const overlapStart = Math.max(startStopIndex, booking.startStopIndex);
      const overlapEnd = Math.min(endStopIndex, booking.endStopIndex);
      for (let leg = overlapStart; leg < overlapEnd; leg++) {
        if (!conflictingLegs.includes(leg)) {
          conflictingLegs.push(leg);
        }
      }
    }
  }

  if (conflictingLegs.length > 0) {
    return {
      allowed: false,
      reason: `Seat ${seatNumber} is already booked on overlapping leg(s).`,
      conflictingLegs,
    };
  }

  return {
    allowed: true,
    reason: `Seat ${seatNumber} is available across all requested segments.`,
    conflictingLegs: [],
  };
}

export function getSegmentAvailableSeats(
  existingBookings: SegmentBooking[],
  totalSeats: number,
  legIndex: number
): number {
  const occupiedOnLeg = new Set(
    existingBookings
      .filter((b) => legIndex >= b.startStopIndex && legIndex < b.endStopIndex)
      .map((b) => b.seatNumber)
  );
  return Math.max(0, totalSeats - occupiedOnLeg.size);
}
