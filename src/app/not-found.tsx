import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { SectionContainer } from "@/components/layout/SectionContainer";

export default function NotFound() {
  return (
    <SectionContainer variant="light">
      <div className="mx-auto max-w-lg rounded-2xl border border-[#E8ECF2] bg-white p-8 text-center">
        <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#236BFE]">
          404 · Route Not Found
        </span>
        <h1 className="mt-3 text-3xl font-semibold tracking-[-0.02em] text-[#101828]">
          This road doesn&apos;t exist yet.
        </h1>
        <p className="mt-2 text-sm text-[#667085]">
          Return to the homepage or explore the interactive route-matching demo.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-lg bg-[#236BFE] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#1B5BE0]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Home</span>
          </Link>
          <Link
            href="/route-matching"
            className="inline-flex items-center gap-2 rounded-lg border border-[#E8ECF2] px-4 py-2.5 text-sm font-medium text-[#101828] hover:bg-[#F8F9FB]"
          >
            <span>Route Matching Demo</span>
          </Link>
        </div>
      </div>
    </SectionContainer>
  );
}
