import { buildPageMetadata } from "@/config/brand";
import { SectionContainer } from "@/components/layout/SectionContainer";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { RouteMatchingShowcase } from "@/components/features/RouteMatchingShowcase";
import { TripHowItWorksSection } from "@/components/features/TripHowItWorksSection";
import { Database, Lock, MapPinned } from "lucide-react";

export const metadata = buildPageMetadata(
  "Smart Route Matching",
  "How route overlap, alternative highway selection, segment ETAs, and atomic seat locking work together.",
  "/route-matching"
);

const engineHighlights = [
  {
    icon: MapPinned,
    title: "Route Fetched Once per Ride",
    description:
      "When a host posts a ride, route geometry and stop ETAs are computed once. Every passenger search thereafter executes directly inside our spatial Postgres + PostGIS database.",
  },
  {
    icon: Lock,
    title: "Atomic Segment Seat Locking",
    description:
      "Each booking verifies every overlapping road segment inside a single database transaction so two passengers can never double-book the same stretch.",
  },
  {
    icon: Database,
    title: "City-to-Village Resolution",
    description:
      "Intermediate towns and roadside junctions are matched along the host's chosen polyline, unlocking rides for places underserved by city-only carpool apps.",
  },
];

export default function RouteMatchingPage() {
  return (
    <>
      <SectionContainer variant="light">
        <Breadcrumbs items={[{ label: "Smart Route Matching" }]} />
        <div className="max-w-3xl space-y-4">
          <span className="font-mono text-xs font-medium uppercase tracking-wider text-[#236BFE]">
            Core Matching Engine · Interactive Demo
          </span>
          <h1 className="text-4xl font-semibold tracking-[-0.03em] text-[#101828] sm:text-5xl">
            Segment-level route matching across every road in India.
          </h1>
          <p className="text-base leading-relaxed text-[#667085] sm:text-lg">
            Explore how alternative roads, intermediate pickups, per-stop ETAs,
            and segment seat availability combine into one matching engine. All
            routes and timings below are illustrative demos.
          </p>
        </div>

        <div className="mt-12">
          <RouteMatchingShowcase />
        </div>
      </SectionContainer>

      <TripHowItWorksSection />

      <SectionContainer variant="white">
        <div className="grid gap-6 md:grid-cols-3">
          {engineHighlights.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-2xl border border-[#E8ECF2] bg-[#F8F9FB] p-6"
              >
                <Icon className="h-5 w-5 text-[#236BFE]" />
                <h2 className="mt-4 text-lg font-semibold text-[#101828]">
                  {item.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#667085]">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </SectionContainer>
    </>
  );
}
