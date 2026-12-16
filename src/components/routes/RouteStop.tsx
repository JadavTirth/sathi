import { MapPin, Clock } from "lucide-react";
import type { RouteStopData } from "@/types";
import { cn } from "@/lib/utils";

interface RouteStopProps {
  stop: RouteStopData;
  index: number;
  active: boolean;
  passed: boolean;
  onSelect: () => void;
}

export function RouteStop({
  stop,
  index,
  active,
  passed,
  onSelect,
}: RouteStopProps) {
  return (
    <button
      type="button"
      onClick={onSelect}
      className={cn(
        "group flex w-full items-start gap-3.5 rounded-xl border p-3.5 text-left transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#236BFE]",
        active
          ? "border-[#236BFE] bg-[#236BFE]/12 text-white shadow-sm"
          : passed
            ? "border-white/15 bg-white/[0.04] text-white/90 hover:border-white/30"
            : "border-white/10 bg-transparent text-white/75 hover:border-white/25 hover:bg-white/[0.03]"
      )}
    >
      <span
        className={cn(
          "mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full font-mono text-xs font-semibold transition-colors",
          active
            ? "bg-[#236BFE] text-white"
            : passed
              ? "bg-[#16A36A] text-white"
              : "bg-white/10 text-white/80"
        )}
      >
        {index + 1}
      </span>

      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between gap-2">
          <span className="text-sm font-semibold tracking-tight text-white">
            {stop.name}
          </span>
          <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[#72C8FF]">
            <Clock className="h-3 w-3" />
            {stop.etaDisplay}
          </span>
        </div>

        <div className="mt-1 flex items-center gap-2 text-xs text-white/65">
          <span className="inline-flex items-center gap-1">
            <MapPin className="h-3 w-3 text-[#72C8FF]" />
            {stop.role}
          </span>
          <span>·</span>
          <span className="font-mono">{stop.kmFromStart} km</span>
        </div>
      </div>
    </button>
  );
}
