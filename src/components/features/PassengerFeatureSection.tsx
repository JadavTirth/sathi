import Link from "next/link";
import {
  Search,
  GitFork,
  MapPin,
  Clock,
  TicketCheck,
  Navigation,
  ArrowRight,
} from "lucide-react";
import { FeatureCard } from "./FeatureCard";

const passengerFeatures = [
  {
    icon: Search,
    title: "Search from and to locations",
    description:
      "Enter pickup, drop-off, and date—with optional preferred time to see every car passing your stop or filter by arrival window.",
  },
  {
    icon: GitFork,
    title: "Find matching routes",
    description:
      "Discover private cars or bikes (on short rides up to 50 km) already travelling through cities, towns, and villages on your corridor.",
  },
  {
    icon: MapPin,
    title: "Select pickup and drop-off points",
    description:
      "Join or leave anywhere along the host's route at suggested safe stopping points previewed with Street View.",
  },
  {
    icon: Clock,
    title: "See estimated pickup time",
    description:
      "Route ETAs are calculated for every intermediate stop so you know when the host reaches your road.",
  },
  {
    icon: TicketCheck,
    title: "Book seats by segment",
    description:
      "Review driver selfie, RC-verified car model, and colour before booking only the stretch you travel.",
  },
  {
    icon: Navigation,
    title: "Track active rides",
    description:
      "Follow live location during the active journey, coordinate via in-app chat, and rate after completion.",
  },
];

export function PassengerFeatureSection() {
  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-2xl space-y-2">
          <span className="font-mono text-xs font-medium uppercase tracking-wider text-[#1B5BE0]">
            For Passengers
          </span>
          <h2 className="text-3xl font-semibold tracking-[-0.025em] text-[#101828] sm:text-4xl">
            Travel city to village without paying for an empty whole-trip cab.
          </h2>
          <p className="text-base text-[#667085]">
            Pay only for the kilometres you ride along the host&apos;s chosen
            road.
          </p>
        </div>

        <Link
          href="/passengers"
          className="inline-flex items-center gap-2 text-sm font-medium text-[#1B5BE0] hover:underline"
        >
          <span>Explore passenger journey</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {passengerFeatures.map((item) => (
          <FeatureCard key={item.title} {...item} />
        ))}
      </div>
    </div>
  );
}
