export interface CostSharingInput {
  routeDistanceKm: number;
  passengerDistanceKm: number;
  perKmRate: number;
  platformFeePct: number;
}

export interface CostSharingBreakdown {
  clampedPassengerKm: number;
  passengerContribution: number;
  illustrativePlatformFee: number;
  illustrativeHostShare: number;
}

export function calculateCostSharing(
  input: CostSharingInput
): CostSharingBreakdown {
  const safeRouteKm = Math.max(1, input.routeDistanceKm);
  const clampedPassengerKm = Math.max(
    0,
    Math.min(input.passengerDistanceKm, safeRouteKm)
  );
  const safeRate = Math.max(0, Math.min(25, input.perKmRate));
  const safeFeePct = Math.max(0, Math.min(30, input.platformFeePct));

  const passengerContribution = Math.round(clampedPassengerKm * safeRate);
  const illustrativePlatformFee = Math.round(
    (passengerContribution * safeFeePct) / 100
  );
  const illustrativeHostShare = Math.max(
    0,
    passengerContribution - illustrativePlatformFee
  );

  return {
    clampedPassengerKm,
    passengerContribution,
    illustrativePlatformFee,
    illustrativeHostShare,
  };
}
