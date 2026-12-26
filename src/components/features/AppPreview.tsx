import Image from "next/image";
import { MapPin, ShieldCheck, UserCheck } from "lucide-react";

interface AppPreviewProps {
  mode: "driver" | "passenger";
}

export function AppPreview({ mode }: AppPreviewProps) {
  if (mode === "driver") {
    return (
      <div className="overflow-hidden rounded-2xl border border-[#E8ECF2] bg-white shadow-sm">
        <Image
          src="/sathi-driver-card.svg"
          alt="Your next trip example card: Today at 8:00 AM across 174 km (Ahmedabad, Dholera 95 km, Sihor 152 km, Bhavnagar 174 km), with Passenger A from Ahmedabad to Sihor and Passenger B from Sihor to Bhavnagar sharing Seat 1"
          width={820}
          height={760}
          unoptimized
          priority
          className="block h-auto w-full"
        />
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
