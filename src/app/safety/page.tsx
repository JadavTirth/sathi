import {
  ShieldCheck,
  UserCheck,
  CarFront,
  KeyRound,
  BellRing,
  Eye,
  LocateFixed,
  Flag,
  Lock,
  Info,
} from "lucide-react";
import { buildPageMetadata } from "@/config/brand";
import { safetyVerificationMatrix } from "@/data/platform";
import { SectionContainer } from "@/components/layout/SectionContainer";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { SafetyFeatureCard } from "@/components/safety/SafetyFeatureCard";

export const metadata = buildPageMetadata(
  "Safety & Trust",
  "How DigiLocker identity checks, RC vehicle validation, 24-hour owner permission, minimal data retention, and active-ride tracking protect every shared road trip.",
  "/safety"
);

const safetyPillars = [
  {
    icon: ShieldCheck,
    title: "Identity verification",
    statusTag: "Planned DigiLocker",
    description:
      "Every participant—driver or passenger—is designed to verify identity through government-issued DigiLocker records before booking or hosting.",
  },
  {
    icon: UserCheck,
    title: "Driver verification",
    statusTag: "Planned DigiLocker",
    description:
      "Hosts verify Aadhaar, driving licence, and a live-camera selfie so passengers ride with an identified person.",
  },
  {
    icon: CarFront,
    title: "Vehicle verification",
    statusTag: "RC-Sourced",
    description:
      "Vehicle make and model are read directly from the official Registration Certificate (RC) rather than free-text entry, alongside vehicle colour and photo.",
  },
  {
    icon: KeyRound,
    title: "Owner permission",
    statusTag: "24-Hour Token",
    description:
      "When someone drives a family member's vehicle, they need the owner's 24-hour permission. Passengers see both driver and owner; withdrawing permission cancels and refunds upcoming rides.",
  },
  {
    icon: BellRing,
    title: "Document expiry reminders",
    statusTag: "15-Day Alert",
    description:
      "Insurance, PUC, and driving licence expiry dates are tracked automatically with reminders 15 days prior. Expired documents block new ride listings.",
  },
  {
    icon: Eye,
    title: "Passenger visibility before booking",
    statusTag: "Pre-Booking",
    description:
      "Before paying, passengers view the driver's name, live-camera selfie, RC vehicle model, colour, and photo. Number plate details reveal once the seat is confirmed.",
  },
  {
    icon: LocateFixed,
    title: "Live location during rides",
    statusTag: "Active Trip Only",
    description:
      "Live location tracking runs strictly while a ride is active—between start and drop-off milestones—to respect user privacy and battery scope.",
  },
  {
    icon: Flag,
    title: "Reporting and ratings",
    statusTag: "Post-Ride",
    description:
      "Structured ride steps (met, started, dropped, completed), in-app chat logs, mutual ratings, and an in-app report button reinforce community accountability.",
  },
  {
    icon: Lock,
    title: "Privacy and personal data handling",
    statusTag: "Data Minimization",
    description:
      "We never store full Aadhaar numbers—only minimum necessary fields: name, date of birth, gender, last four digits, and a one-way hash to prevent duplicate accounts.",
  },
];

export default function SafetyPage() {
  return (
    <>
      <SectionContainer variant="light">
        <Breadcrumbs items={[{ label: "Safety & Trust" }]} />
        <div className="max-w-3xl space-y-4">
          <span className="font-mono text-xs font-medium uppercase tracking-wider text-[#117A4F]">
            Trust &amp; Verification Architecture
          </span>
          <h1 className="text-4xl font-semibold tracking-[-0.03em] text-[#101828] sm:text-5xl">
            Nobody shares a road with an unverified stranger.
          </h1>
          <p className="text-base leading-relaxed text-[#667085] sm:text-lg">
            Safety is engineered into vehicle records, ride lifecycle states,
            and minimal identity retention from day one.
          </p>
        </div>

        <div className="mt-8 flex items-start gap-3 rounded-2xl border border-[#236BFE]/25 bg-white p-5 text-sm">
          <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#236BFE]" />
          <p className="leading-relaxed text-[#667085]">
            <strong className="font-medium text-[#101828]">
              Pre-Launch Integration Notice:
            </strong>{" "}
            Live DigiLocker verification requires formal company registration
            and aggregator onboarding. The architecture below describes our
            production specification and is not live on this preview website. No
            Aadhaar numbers or personal identity records are collected or
            displayed here.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {safetyPillars.map((pillar) => (
            <SafetyFeatureCard key={pillar.title} {...pillar} />
          ))}
        </div>
      </SectionContainer>

      <SectionContainer variant="white">
        <div className="max-w-2xl space-y-2">
          <span className="font-mono text-xs uppercase tracking-wider text-[#1B5BE0]">
            Role Verification Matrix
          </span>
          <h2 className="text-2xl font-semibold text-[#101828] sm:text-3xl">
            Planned DigiLocker Verification by Participant Role
          </h2>
        </div>

        <div className="mt-6 overflow-x-auto rounded-2xl border border-[#E8ECF2]">
          <table className="w-full min-w-[640px] border-collapse text-left text-sm">
            <thead className="bg-[#F8F9FB] text-xs uppercase tracking-wider text-[#667085]">
              <tr>
                <th className="px-6 py-4 font-semibold">Participant</th>
                <th className="px-6 py-4 font-semibold">
                  Planned DigiLocker Records
                </th>
                <th className="px-6 py-4 font-semibold">Privacy &amp; Controls</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E8ECF2] bg-white">
              {safetyVerificationMatrix.map((row) => (
                <tr key={row.role}>
                  <td className="px-6 py-4 font-medium text-[#101828]">
                    {row.role}
                  </td>
                  <td className="px-6 py-4 text-[#1B5BE0] font-medium">
                    {row.documents}
                  </td>
                  <td className="px-6 py-4 text-[#667085]">{row.notes}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SectionContainer>
    </>
  );
}
