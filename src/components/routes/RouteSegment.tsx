import { ArrowRight } from "lucide-react";
import type { RouteSegmentData } from "@/types";
import { cn } from "@/lib/utils";

interface RouteSegmentProps {
  segment: RouteSegmentData;
  highlighted: boolean;
  onSelect: () => void;
}

export function RouteSegment({
  segment,
  highlighted,
  onSelect,
}: RouteSegmentProps) {
  return (
    <button
      type="button"
      onClick={onSelect}
      className={cn(
        "w-full rounded-xl border p-3.5 text-left transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#236BFE]",
        highlighted
          ? "border-[#72C8FF] bg-[#0E1A30] text-white"
          : "border-white/10 bg-white/[0.03] text-white/80 hover:border-white/25"
      )}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-white">
          <span>{segment.fromName}</span>
          <ArrowRight className="h-3.5 w-3.5 text-[#72C8FF]" />
          <span>{segment.toName}</span>
        </span>
        <span className="font-mono text-[11px] text-[#86EFAC]">
          {segment.availableSeats} open / {segment.totalSeats}
        </span>
      </div>

      <div className="mt-2 flex items-center justify-between text-[11px] text-white/60">
        <span>
          {segment.distanceKm} km · ~{segment.durationMinutes} min (demo)
        </span>
        <span className="text-[#72C8FF]">
          {segment.passengers
            .map((p) => `Seat ${p.seatNumber}: ${p.label}`)
            .join(", ")}
        </span>
      </div>
    </button>
  );
}
