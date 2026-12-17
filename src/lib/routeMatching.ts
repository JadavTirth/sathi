export interface SegmentBooking {
  bookingId?: string;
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

export interface RideBookingState {
  status: "active" | "cancelled_by_driver";
  totalSeats: number;
  stopNames: string[];
  bookings: SegmentBooking[];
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
  endStopIndex: number,
  maxStopIndex = 3
): SegmentCheckResult {
  if (startStopIndex === endStopIndex) {
    return {
      allowed: false,
      reason: "Pickup and destination cannot be the same stop.",
      conflictingLegs: [],
    };
  }

  if (
    startStopIndex < 0 ||
    endStopIndex > maxStopIndex ||
    startStopIndex > endStopIndex
  ) {
    return {
      allowed: false,
      reason: "Invalid pickup or drop-off stop range for this route.",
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

export function getRouteSegmentSummary(
  state: RideBookingState
): Array<{ legIndex: number; from: string; to: string; availableSeats: number }> {
  if (state.status === "cancelled_by_driver") {
    return [];
  }

  const legs: Array<{
    legIndex: number;
    from: string;
    to: string;
    availableSeats: number;
  }> = [];

  for (let i = 0; i < state.stopNames.length - 1; i++) {
    legs.push({
      legIndex: i,
      from: state.stopNames[i],
      to: state.stopNames[i + 1],
      availableSeats: getSegmentAvailableSeats(
        state.bookings,
        state.totalSeats,
        i
      ),
    });
  }
  return legs;
}

/**
 * Simulates atomic transaction locking when simultaneous requests target seats.
 * Requests are serialized atomically: only non-overlapping bookings succeed.
 */
export function attemptConcurrentSegmentBookings(
  initialState: RideBookingState,
  requests: Array<{
    bookingId: string;
    seatNumber: number;
    passengerLabel: string;
    startStopIndex: number;
    endStopIndex: number;
  }>
): {
  nextState: RideBookingState;
  results: Array<{ bookingId: string; accepted: boolean; reason: string }>;
} {
  if (initialState.status === "cancelled_by_driver") {
    return {
      nextState: initialState,
      results: requests.map((r) => ({
        bookingId: r.bookingId,
        accepted: false,
        reason: "Ride was cancelled by driver.",
      })),
    };
  }

  const maxStopIndex = initialState.stopNames.length - 1;
  const committed = [...initialState.bookings];
  const results: Array<{
    bookingId: string;
    accepted: boolean;
    reason: string;
  }> = [];

  for (const req of requests) {
    if (req.seatNumber < 1 || req.seatNumber > initialState.totalSeats) {
      results.push({
        bookingId: req.bookingId,
        accepted: false,
        reason: `Seat ${req.seatNumber} does not exist on this vehicle.`,
      });
      continue;
    }

    const check = checkSegmentSeatAvailability(
      committed,
      req.seatNumber,
      req.startStopIndex,
      req.endStopIndex,
      maxStopIndex
    );

    if (check.allowed) {
      committed.push({
        bookingId: req.bookingId,
        seatNumber: req.seatNumber,
        passengerLabel: req.passengerLabel,
        startStopIndex: req.startStopIndex,
        endStopIndex: req.endStopIndex,
      });
      results.push({
        bookingId: req.bookingId,
        accepted: true,
        reason: check.reason,
      });
    } else {
      results.push({
        bookingId: req.bookingId,
        accepted: false,
        reason: check.reason,
      });
    }
  }

  return {
    nextState: { ...initialState, bookings: committed },
    results,
  };
}

export function cancelPassengerBooking(
  state: RideBookingState,
  bookingId: string
): RideBookingState {
  return {
    ...state,
    bookings: state.bookings.filter((b) => b.bookingId !== bookingId),
  };
}

export function cancelDriverRide(state: RideBookingState): {
  nextState: RideBookingState;
  refundedBookings: SegmentBooking[];
} {
  return {
    nextState: {
      ...state,
      status: "cancelled_by_driver",
      bookings: [],
    },
    refundedBookings: [...state.bookings],
  };
}

/**
 * Evaluates route stop modifications (e.g., removing an intermediate stop)
 * and identifies bookings whose pickup or drop stop is no longer on the route.
 */
export function modifyRideRouteStops(
  state: RideBookingState,
  newStopNames: string[]
): {
  impactedBookings: SegmentBooking[];
  unaffectedBookings: SegmentBooking[];
} {
  const impactedBookings: SegmentBooking[] = [];
  const unaffectedBookings: SegmentBooking[] = [];

  for (const booking of state.bookings) {
    const pickupName = state.stopNames[booking.startStopIndex];
    const dropName = state.stopNames[booking.endStopIndex];
    const newPickupIdx = newStopNames.indexOf(pickupName);
    const newDropIdx = newStopNames.indexOf(dropName);

    if (newPickupIdx === -1 || newDropIdx === -1 || newPickupIdx >= newDropIdx) {
      impactedBookings.push(booking);
    } else {
      unaffectedBookings.push({
        ...booking,
        startStopIndex: newPickupIdx,
        endStopIndex: newDropIdx,
      });
    }
  }

  return { impactedBookings, unaffectedBookings };
}
