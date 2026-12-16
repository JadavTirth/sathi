import Link from "next/link";
import {
  Armchair,
  Route,
  CalendarClock,
  ShieldCheck,
  Navigation,
  ArrowRight,
} from "lucide-react";
import { FeatureCard } from "./FeatureCard";

const driverFeatures = [
  {
    icon: Armchair,
    title: "Share empty seats",
    description:
      "Turn vacant seats on daily commutes, weekly highway drives, or short local trips into shared travel capacity.",
  },
  {
    icon: Navigation,
    title: "Publish routes anywhere in India",
    description:
      "Set origin, destination, and a required departure time—even if you are leaving in 5 minutes.",
  },
  {
    icon: Route,
    title: "Select preferred roads",
    description:
      "When multiple corridors exist (e.g., expressway vs. via Dholera), choose your exact road so passengers match accurately.",
  },
  {
    icon: CalendarClock,
    title: "Schedule recurring rides",
    description:
      "Office commuters can save a weekly schedule once and let the platform publish daily rides automatically.",
  },
  {
    icon: ShieldCheck,
    title: "Instant or Approve-first booking",
    description:
      "Control who joins per ride. Unanswered requests and unpaid accepts expire automatically to keep seat inventory clean.",
  },
];

export function DriverFeatureSection() {
  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-2xl space-y-2">
          <span className="font-mono text-xs font-medium uppercase tracking-wider text-[#236BFE]">
            For Drivers &amp; Vehicle Hosts
          </span>
          <h2 className="text-3xl font-semibold tracking-[-0.025em] text-[#101828] sm:text-4xl">
            Drive your road. Let empty seats share your fuel cost.
          </h2>
          <p className="text-base text-[#667085]">
            No detours off your route—passengers walk to suggested safe stopping
            points along the highway or city road you already take.
          </p>
        </div>

        <Link
          href="/drivers"
          className="inline-flex items-center gap-2 text-sm font-medium text-[#236BFE] hover:underline"
        >
          <span>Explore driver workflow</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {driverFeatures.map((item) => (
          <FeatureCard key={item.title} {...item} />
        ))}
      </div>
    </div>
  );
}
