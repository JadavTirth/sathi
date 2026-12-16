import Link from "next/link";
import { Briefcase, Compass, ArrowRight } from "lucide-react";
import { brandConfig, buildPageMetadata } from "@/config/brand";
import { openPositions } from "@/data/platform";
import { SectionContainer } from "@/components/layout/SectionContainer";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";

export const metadata = buildPageMetadata(
  "Careers",
  "Engineering, product, safety, and operations culture—plus open roles as the platform scales.",
  "/careers"
);

const cultureValues = [
  {
    title: "Built for All of India",
    description:
      "We solve for highways, regional towns, and villages—not only high-density metro tech corridors.",
  },
  {
    title: "Pragmatic Managed Architecture",
    description:
      "Small, focused engineering teams shipping clean spatial matching, mobile reliability, and strong verification.",
  },
  {
    title: "Trust & Privacy First",
    description:
      "Minimal data retention, verifiable vehicle provenance, and honest product communication at every step.",
  },
];

export default function CareersPage() {
  return (
    <>
      <SectionContainer variant="light">
        <Breadcrumbs items={[{ label: "Careers" }]} />
        <div className="max-w-3xl space-y-4">
          <span className="font-mono text-xs font-medium uppercase tracking-wider text-[#236BFE]">
            Careers at {brandConfig.name}
          </span>
          <h1 className="text-4xl font-semibold tracking-[-0.03em] text-[#101828] sm:text-5xl">
            Build shared mobility infrastructure for Indian roads.
          </h1>
          <p className="text-base leading-relaxed text-[#667085] sm:text-lg">
            As our phased roadmap advances toward public launch, open roles in
            mobile engineering, spatial databases, and trust operations will be
            listed here.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {cultureValues.map((value) => (
            <div
              key={value.title}
              className="rounded-2xl border border-[#E8ECF2] bg-white p-6"
            >
              <Compass className="h-5 w-5 text-[#236BFE]" />
              <h2 className="mt-4 text-base font-semibold text-[#101828]">
                {value.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#667085]">
                {value.description}
              </p>
            </div>
          ))}
        </div>
      </SectionContainer>

      <SectionContainer variant="white">
        <div className="flex items-center justify-between gap-4 border-b border-[#E8ECF2] pb-5">
          <div>
            <h2 className="text-2xl font-semibold text-[#101828]">
              Open Positions
            </h2>
            <p className="mt-1 text-sm text-[#667085]">
              Current active openings across engineering, design, and operations.
            </p>
          </div>
          <span className="rounded-full border border-[#E8ECF2] bg-[#F8F9FB] px-3 py-1 font-mono text-xs text-[#667085]">
            {openPositions.length} Active
          </span>
        </div>

        {openPositions.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-dashed border-[#CFD7E3] bg-[#F8F9FB] p-10 text-center">
            <Briefcase className="mx-auto h-8 w-8 text-[#667085]" />
            <h3 className="mt-4 text-lg font-semibold text-[#101828]">
              No active positions open right now
            </h3>
            <p className="mx-auto mt-2 max-w-md text-sm text-[#667085]">
              We are currently preparing core incorporation and phased product
              milestones. If you would like to express interest for future
              openings, reach out via our contact page.
            </p>
            <div className="mt-6">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-lg bg-[#101828] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#1D2939]"
              >
                <span>Send General Interest</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        ) : (
          <div className="mt-8 grid gap-4">
            {openPositions.map((role) => (
              <div
                key={role.id}
                className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#E8ECF2] bg-white p-6"
              >
                <div className="space-y-1">
                  <h3 className="text-lg font-semibold text-[#101828]">
                    {role.title}
                  </h3>
                  <p className="text-xs text-[#667085]">
                    {role.department} · {role.location} · {role.type}
                  </p>
                  <p className="pt-1 text-sm text-[#667085]">{role.summary}</p>
                </div>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#236BFE] px-4 py-2 text-sm font-medium text-white hover:bg-[#1B5BE0]"
                >
                  <span>Apply</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            ))}
          </div>
        )}
      </SectionContainer>
    </>
  );
}
