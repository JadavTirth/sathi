import { CarFront, Clock, MapPin, ShieldCheck, UserCheck } from "lucide-react";

interface AppPreviewProps {
  mode: "driver" | "passenger";
}

export function AppPreview({ mode }: AppPreviewProps) {
  if (mode === "driver") {
    return (
      <div className="rounded-2xl border border-[#E8ECF2] bg-[#081121] p-6 text-white shadow-xl">
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-wider text-[#72C8FF]">
              Concept UI Preview · Illustrative Host Screen
            </span>
            <h3 className="mt-1 text-base font-semibold">
              Upcoming Route Schedule
            </h3>
          </div>
          <span className="rounded-full bg-[#16A36A]/20 px-2.5 py-1 font-mono text-[11px] text-[#86EFAC]">
            Approve-First
          </span>
        </div>

        <div className="mt-5 space-y-3">
          <div className="rounded-xl border border-white/10 bg-[#0E1A30] p-4">
            <div className="flex items-center justify-between text-xs text-white/70">
              <span>Selected Corridor</span>
              <span className="font-mono text-[#72C8FF]">174 km (demo)</span>
            </div>
            <p className="mt-1.5 text-sm font-semibold">
              Ahmedabad → Dholera → Sihor → Bhavnagar
            </p>
            <div className="mt-3 flex flex-wrap gap-2 text-xs text-white/75">
              <span className="inline-flex items-center gap-1 rounded bg-white/10 px-2 py-1">
                <Clock className="h-3 w-3 text-[#72C8FF]" />
                08:00 AM departure
              </span>
              <span className="inline-flex items-center gap-1 rounded bg-white/10 px-2 py-1">
                <CarFront className="h-3 w-3 text-[#72C8FF]" />
                Vehicle from RC record
              </span>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-white/10 bg-white/[0.04] p-3.5">
              <p className="font-mono text-[11px] text-[#72C8FF]">SEAT 1 · LEG 1-2</p>
              <p className="mt-1 text-sm font-medium">Passenger A</p>
              <p className="text-xs text-white/65">Ahmedabad → Sihor</p>
            </div>
            <div className="rounded-xl border border-[#16A36A]/35 bg-[#16A36A]/10 p-3.5">
              <p className="font-mono text-[11px] text-[#86EFAC]">SEAT 1 · LEG 3</p>
              <p className="mt-1 text-sm font-medium">Passenger B</p>
              <p className="text-xs text-white/65">Sihor → Bhavnagar</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-[#E8ECF2] bg-white p-6 text-[#101828] shadow-sm">
      <div className="flex items-center justify-between border-b border-[#E8ECF2] pb-4">
        <div>
          <span className="font-mono text-[11px] uppercase tracking-wider text-[#236BFE]">
            Concept UI Preview · Illustrative Search Card
          </span>
          <h3 className="mt-1 text-base font-semibold">
            Matching Ride Result
          </h3>
        </div>
        <span className="rounded-full bg-[#16A36A]/10 px-2.5 py-1 font-mono text-[11px] text-[#16A36A]">
          2 seats open
        </span>
      </div>

      <div className="mt-5 space-y-4">
        <div className="flex items-center justify-between rounded-xl border border-[#E8ECF2] bg-[#F8F9FB] p-4">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#081121] text-white">
              <UserCheck className="h-5 w-5 text-[#72C8FF]" />
            </div>
            <div>
              <p className="text-sm font-semibold">Verified Host (Demo)</p>
              <p className="text-xs text-[#667085]">
                Model from RC · Silver Sedan · Plate revealed on confirmation
              </p>
            </div>
          </div>
          <div className="text-right">
            <p className="font-mono text-sm font-semibold text-[#101828]">
              ₹200*
            </p>
            <p className="text-[11px] text-[#667085]">Illustrative example</p>
          </div>
        </div>

        <div className="grid gap-2 text-xs text-[#667085] sm:grid-cols-2">
          <div className="flex items-center gap-2 rounded-lg border border-[#E8ECF2] px-3 py-2.5">
            <MapPin className="h-4 w-4 text-[#236BFE]" />
            <span>Suggested safe stop · Street View</span>
          </div>
          <div className="flex items-center gap-2 rounded-lg border border-[#E8ECF2] px-3 py-2.5">
            <ShieldCheck className="h-4 w-4 text-[#16A36A]" />
            <span>DigiLocker check (planned launch)</span>
          </div>
        </div>
      </div>
    </div>
  );
}
