import { UserCheck, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface PassengerJourneyCardProps {
  passengerLabel: string;
  segment: string;
  seatLabel: string;
  status: string;
  active: boolean;
}

export function PassengerJourneyCard({
  passengerLabel,
  segment,
  seatLabel,
  status,
  active,
}: PassengerJourneyCardProps) {
  return (
    <div
      className={cn(
        "rounded-xl border p-3.5 transition-all",
        active
          ? "border-[#72C8FF]/60 bg-[#0E1A30] text-white"
          : "border-white/10 bg-white/[0.03] text-white/75"
      )}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <UserCheck
            className={cn(
              "h-4 w-4",
              active ? "text-[#16A36A]" : "text-white/50"
            )}
          />
          <span className="text-xs font-semibold text-white">
            {passengerLabel}
          </span>
        </div>
        <span className="rounded bg-white/10 px-2 py-0.5 font-mono text-[10px] text-[#72C8FF]">
          {seatLabel}
        </span>
      </div>

      <p className="mt-2 inline-flex items-center gap-1.5 text-xs text-white/90">
        <span>{segment.split("→")[0]?.trim()}</span>
        <ArrowRight className="h-3 w-3 text-[#72C8FF]" />
        <span>{segment.split("→")[1]?.trim()}</span>
      </p>
      <p className="mt-1 text-[11px] text-white/60">{status}</p>
    </div>
  );
}
