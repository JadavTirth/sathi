import { cn } from "@/lib/utils";

interface SeatAvailabilityIndicatorProps {
  totalSeats: number;
  occupiedSeats: number;
  seatDetails?: Array<{
    seatNumber: number;
    occupant?: string;
    segmentLabel?: string;
  }>;
  tone?: "light" | "dark";
}

export function SeatAvailabilityIndicator({
  totalSeats,
  occupiedSeats,
  seatDetails = [],
  tone = "light",
}: SeatAvailabilityIndicatorProps) {
  const available = Math.max(0, totalSeats - occupiedSeats);

  return (
    <div className="space-y-2.5">
      <div className="flex items-center justify-between text-xs">
        <span
          className={cn(
            "font-medium",
            tone === "dark" ? "text-white/80" : "text-[#667085]"
          )}
        >
          Segment Seat Availability
        </span>
        <span className="font-mono font-medium text-[#16A36A]">
          {available} of {totalSeats} open
        </span>
      </div>

      <div className="grid grid-cols-3 gap-2">
        {Array.from({ length: totalSeats }, (_, idx) => {
          const seatNumber = idx + 1;
          const occupant = seatDetails.find((s) => s.seatNumber === seatNumber);
          const isOccupied = Boolean(occupant) || idx < occupiedSeats;

          return (
            <div
              key={seatNumber}
              className={cn(
                "rounded-lg border px-2.5 py-2 text-xs transition-colors",
                isOccupied
                  ? tone === "dark"
                    ? "border-[#236BFE]/60 bg-[#236BFE]/20 text-white"
                    : "border-[#236BFE]/35 bg-[#236BFE]/8 text-[#101828]"
                  : tone === "dark"
                    ? "border-[#16A36A]/40 bg-[#16A36A]/10 text-[#86EFAC]"
                    : "border-[#16A36A]/30 bg-[#16A36A]/8 text-[#16A36A]"
              )}
            >
              <div className="flex items-center justify-between font-mono text-[11px]">
                <span>Seat {seatNumber}</span>
                <span>{isOccupied ? "Booked" : "Open"}</span>
              </div>
              {occupant?.occupant && (
                <p
                  className={cn(
                    "mt-0.5 truncate text-[11px] font-medium",
                    tone === "dark" ? "text-[#72C8FF]" : "text-[#236BFE]"
                  )}
                >
                  {occupant.occupant}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
