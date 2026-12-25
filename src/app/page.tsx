import Link from "next/link";
import { ArrowRight, CarFront, Search, Users } from "lucide-react";
import { brandConfig, buildPageMetadata } from "@/config/brand";
import { HeroSection } from "@/components/hero/HeroSection";
import { RideSearchWidget } from "@/components/search/RideSearchWidget";
import { ServicesBentoSection } from "@/components/features/ServicesBentoSection";
import { WhySathiEditorialSection } from "@/components/features/WhySathiEditorialSection";
import { SectionContainer } from "@/components/layout/SectionContainer";
import { GsapScrollBand } from "@/components/animations/GsapScrollBand";
import { FinalCtaBanner } from "@/components/common/FinalCtaBanner";

export const metadata = buildPageMetadata(
  brandConfig.tagline,
  brandConfig.description,
  "/"
);

const howItWorksSteps = [
  {
    step: "01",
    icon: Search,
    title: "Discover your journey",
    description:
      "Search your route or post empty seats with flexible intermediate stops.",
  },
  {
    step: "02",
    icon: Users,
    title: "Connect with travellers",
    description:
      "Match with verified drivers and passengers already heading your way.",
  },
  {
    step: "03",
    icon: CarFront,
    title: "Travel smarter together",
    description:
      "Share the road segment by segment and split travel costs fairly.",
  },
];

export default function HomePage() {
  return (
    <>
      {/* 1. Navbar (global) + 2. Hero & Search */}
      <HeroSection />
      <RideSearchWidget />

      {/* 3. Services Bento Grid */}
      <ServicesBentoSection />

      {/* 4. Why Sathi? Editorial Brand Moment */}
      <WhySathiEditorialSection />

      {/* 5. How It Works */}
      <SectionContainer variant="navy">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-xl space-y-2">
            <span className="font-mono text-xs font-medium uppercase tracking-wider text-[#72C8FF]">
              How It Works
            </span>
            <h2 className="font-display text-3xl font-semibold tracking-[-0.025em] text-white sm:text-4xl">
              Three simple steps to share the road.
            </h2>
          </div>
          <Link
            href="/how-it-works"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#72C8FF] hover:underline"
          >
            <span>See full guide</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <GsapScrollBand className="grid gap-6 md:grid-cols-3">
          {howItWorksSteps.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                data-gsap-item
                className="rounded-2xl border border-white/10 bg-[#0E1A30] p-7"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#236BFE]/15 text-[#72C8FF]">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="font-mono text-xs font-semibold text-white/45">
                    STEP {item.step}
                  </span>
                </div>
                <h3 className="mt-6 text-xl font-semibold tracking-[-0.015em] text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/70">
                  {item.description}
                </p>
              </div>
            );
          })}
        </GsapScrollBand>
      </SectionContainer>

      {/* 6. Final CTA (+ Global Footer) */}
      <SectionContainer variant="light">
        <FinalCtaBanner />
      </SectionContainer>
    </>
  );
}
