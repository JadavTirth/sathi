import Link from "next/link";
import { Compass, Layers, Users, ArrowRight } from "lucide-react";
import { brandConfig, buildPageMetadata } from "@/config/brand";
import { roadmapPhases } from "@/data/platform";
import { SectionContainer } from "@/components/layout/SectionContainer";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";

export const metadata = buildPageMetadata(
  "About Us",
  "Vision, mission, mobility-sharing philosophy, and phased build roadmap for India's route-based carpooling ecosystem.",
  "/about"
);

export default function AboutPage() {
  return (
    <>
      <SectionContainer variant="light">
        <Breadcrumbs items={[{ label: "About Us" }]} />
        <div className="max-w-3xl space-y-4">
          <span className="font-mono text-xs font-medium uppercase tracking-wider text-[#236BFE]">
            Vision &amp; Philosophy
          </span>
          <h1 className="text-4xl font-semibold tracking-[-0.03em] text-[#101828] sm:text-5xl">
            People are already travelling on the same roads.
          </h1>
          <p className="text-base leading-relaxed text-[#667085] sm:text-lg">
            {brandConfig.name} exists to connect empty seats in private vehicles
            with fellow travellers heading along the same corridor—across
            Indian cities, highways, towns, and intermediate villages.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          <div className="rounded-2xl border border-[#E8ECF2] bg-white p-6">
            <Compass className="h-5 w-5 text-[#236BFE]" />
            <h2 className="mt-4 text-lg font-semibold text-[#101828]">
              Our Vision
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#667085]">
              Make seat sharing viable on every Indian road—not just corporate
              tech parks in a handful of metro cities.
            </p>
          </div>
          <div className="rounded-2xl border border-[#E8ECF2] bg-white p-6">
            <Layers className="h-5 w-5 text-[#236BFE]" />
            <h2 className="mt-4 text-lg font-semibold text-[#101828]">
              Our Mission
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#667085]">
              Unite intercity drives, daily office commutes, and local trips on
              one route-segment engine backed by verified identities and fair
              fuel cost sharing.
            </p>
          </div>
          <div className="rounded-2xl border border-[#E8ECF2] bg-white p-6">
            <Users className="h-5 w-5 text-[#16A36A]" />
            <h2 className="mt-4 text-lg font-semibold text-[#101828]">
              Mobility Philosophy
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#667085]">
              Hosts never operate as commercial cabs. Passengers walk to safe
              roadside stops along the host&apos;s road, keeping traffic lighter
              and journeys social and affordable.
            </p>
          </div>
        </div>
      </SectionContainer>

      <SectionContainer variant="white">
        <div className="max-w-2xl space-y-2">
          <span className="font-mono text-xs uppercase tracking-wider text-[#236BFE]">
            Execution Plan
          </span>
          <h2 className="text-2xl font-semibold text-[#101828] sm:text-3xl">
            Seven-Phase Product Roadmap
          </h2>
          <p className="text-sm text-[#667085]">
            Built on managed cloud infrastructure so a focused team can launch
            reliably. Specific release dates are not yet finalized.
          </p>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {roadmapPhases.map((item) => (
            <div
              key={item.phase}
              className="rounded-2xl border border-[#E8ECF2] bg-[#F8F9FB] p-5"
            >
              <span className="font-mono text-xs font-semibold text-[#236BFE]">
                PHASE {String(item.phase).padStart(2, "0")}
              </span>
              <h3 className="mt-2 text-sm font-semibold text-[#101828]">
                {item.outcome}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#667085]">
                {item.scope}
              </p>
            </div>
          ))}
        </div>
      </SectionContainer>

      <SectionContainer variant="light">
        <div className="rounded-2xl border border-[#E8ECF2] bg-white p-8">
          <div className="flex flex-wrap items-start justify-between gap-6">
            <div className="max-w-2xl space-y-3">
              <span className="font-mono text-xs uppercase tracking-wider text-[#667085]">
                Team &amp; Entity Status (Configurable)
              </span>
              <h2 className="text-2xl font-semibold text-[#101828]">
                Founding Team &amp; Company Information
              </h2>
              <p className="text-sm leading-relaxed text-[#667085]">
                {brandConfig.workingIdentityNote}. Public founder profiles,
                advisors, and corporate registration details will be published
                here once company incorporation and regulatory review are
                completed.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link
                href="/careers"
                className="inline-flex items-center gap-2 rounded-lg border border-[#E8ECF2] px-4 py-2.5 text-sm font-medium text-[#101828] hover:bg-[#F8F9FB]"
              >
                <span>View Careers</span>
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-lg bg-[#236BFE] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#1B5BE0]"
              >
                <span>Investor &amp; Partner Enquiries</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </SectionContainer>
    </>
  );
}
