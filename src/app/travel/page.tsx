import Link from "next/link";
import {
  PlaneLanding,
  Building2,
  MapPin,
  Briefcase,
  CalendarRange,
  Bike,
  Info,
  ArrowRight,
} from "lucide-react";
import { buildPageMetadata } from "@/config/brand";
import { SectionContainer } from "@/components/layout/SectionContainer";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { FeatureCard } from "@/components/features/FeatureCard";
import { InteractiveRouteMap } from "@/components/routes/InteractiveRouteMap";

export const metadata = buildPageMetadata(
  "Airport & Intercity Travel",
  "Discover vehicles already travelling airport-to-city corridors, intercity highways, village stops, and daily commutes.",
  "/travel"
);

const travelUseCases = [
  {
    icon: PlaneLanding,
    title: "Airport to City Corridors",
    badge: "Route-Based",
    description:
      "Discover private vehicles already driving along major airport approach roads toward city neighbourhoods or highway towns—meeting at designated public pickup points.",
  },
  {
    icon: Building2,
    title: "City to City Highways",
    badge: "Car Only (>50 km)",
    description:
      "Connect with hosts driving regular intercity routes between major urban centres without hiring a full one-way cab.",
  },
  {
    icon: MapPin,
    title: "City to Village & Small Towns",
    badge: "Intermediate Stops",
    description:
      "Travellers going partway to towns or highway villages like Dholera or Sihor can book only the stretch a host is already passing.",
  },
  {
    icon: Briefcase,
    title: "Daily Office Commute",
    badge: "Car or Bike",
    description:
      "Same corridor, same morning and evening departure window—ideal for regular office-goers sharing fixed daily routes.",
  },
  {
    icon: CalendarRange,
    title: "Weekly Intercity Travel",
    badge: "Recurring",
    description:
      "Hosts travelling between home towns and work cities once a week can share open seats with fellow weekend commuters.",
  },
  {
    icon: Bike,
    title: "Short Local Trips Across Town",
    badge: "Up to 50 km",
    description:
      "Trips within the initial 50 km threshold support both car and two-wheeler seat sharing on one unified matching engine.",
  },
];

export default function TravelPage() {
  return (
    <>
      <SectionContainer variant="light">
        <Breadcrumbs items={[{ label: "Airport & Intercity Travel" }]} />
        <div className="max-w-3xl space-y-4">
          <span className="font-mono text-xs font-medium uppercase tracking-wider text-[#236BFE]">
            Every Corridor · One Matching Engine
          </span>
          <h1 className="text-4xl font-semibold tracking-[-0.03em] text-[#101828] sm:text-5xl">
            From airport approach roads to village bypasses.
          </h1>
          <p className="text-base leading-relaxed text-[#667085] sm:text-lg">
            One platform handles intercity drives, daily office commutes, and
            local cross-town trips—connecting travellers with cars or bikes
            already on that road.
          </p>
        </div>

        <div className="mt-10 flex items-start gap-3 rounded-2xl border border-[#236BFE]/25 bg-white p-5 text-sm text-[#101828]">
          <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#236BFE]" />
          <p className="leading-relaxed text-[#667085]">
            <strong className="font-medium text-[#101828]">
              Transparency Note on Airport Travel:
            </strong>{" "}
            Airport corridor matching connects private hosts and passengers
            already heading along public approach roads. No formal airport
            authority partnerships or dedicated terminal pickup bays are claimed
            or established at this stage.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {travelUseCases.map((item) => (
            <FeatureCard key={item.title} {...item} />
          ))}
        </div>
      </SectionContainer>

      <SectionContainer variant="navy">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl space-y-2">
            <span className="font-mono text-xs uppercase tracking-wider text-[#72C8FF]">
              Illustrative Highway Corridor
            </span>
            <h2 className="text-2xl font-semibold text-white sm:text-3xl">
              How intermediate towns connect on an intercity trip
            </h2>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#72C8FF] hover:underline"
          >
            <span>Discuss mobility partnerships</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <InteractiveRouteMap />
      </SectionContainer>
    </>
  );
}
