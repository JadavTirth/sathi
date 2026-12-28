import Link from "next/link";
import { brandConfig, buildPageMetadata } from "@/config/brand";
import { HeroSection } from "@/components/hero/HeroSection";
import { RideSearchWidget } from "@/components/search/RideSearchWidget";
import { ServicesBentoSection } from "@/components/features/ServicesBentoSection";
import { WhySathiEditorialSection } from "@/components/features/WhySathiEditorialSection";
import { SectionContainer } from "@/components/layout/SectionContainer";
import { PageContainer } from "@/components/layout/PageContainer";
import { HomeCtaCard } from "@/components/common/HomeCtaCard";

export const metadata = buildPageMetadata(
  brandConfig.tagline,
  brandConfig.description,
  "/"
);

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

      {/* 5. How It Works (Compact Ticket Strip) */}
      <section
        aria-label="How it works"
        className="bg-[#F8FAFC] py-12 text-[#101828]"
      >
        <PageContainer>
          <div className="relative overflow-hidden rounded-2xl border border-[#EBDFC0] bg-[#FCF6E8] text-[#101828] shadow-[0_12px_32px_-12px_rgba(16,24,40,0.08)]">
            <div className="flex flex-col md:flex-row md:items-stretch">
              <div className="flex flex-1 items-center px-6 py-6 md:px-9 md:py-8">
                <p className="text-lg font-medium leading-relaxed text-[#101828] sm:text-xl md:text-[22px]">
                  Add your{" "}
                  <mark className="rounded-sm bg-[#FDE047] px-1.5 py-0.5 text-[#101828]">
                    route
                  </mark>
                  , meet{" "}
                  <mark className="rounded-sm bg-[#FDE047] px-1.5 py-0.5 text-[#101828]">
                    people
                  </mark>{" "}
                  going your way, and split the{" "}
                  <mark className="rounded-sm bg-[#FDE047] px-1.5 py-0.5 text-[#101828]">
                    cost
                  </mark>
                  .
                </p>
              </div>

              <div className="relative flex items-center border-t border-dashed border-[#101828]/25 bg-[#F5B800] px-6 py-5 text-[#101828] md:w-56 md:shrink-0 md:justify-center md:border-l md:border-t-0 md:px-7 md:py-8">
                {/* Mobile horizontal tear notches */}
                <span
                  aria-hidden="true"
                  className="absolute -left-3 -top-3 h-6 w-6 rounded-full border border-[#EBDFC0] bg-[#F8FAFC] md:hidden"
                />
                <span
                  aria-hidden="true"
                  className="absolute -right-3 -top-3 h-6 w-6 rounded-full border border-[#EBDFC0] bg-[#F8FAFC] md:hidden"
                />

                {/* Desktop vertical tear notches */}
                <span
                  aria-hidden="true"
                  className="absolute -left-3 -top-3 hidden h-6 w-6 rounded-full border border-[#EBDFC0] bg-[#F8FAFC] md:block"
                />
                <span
                  aria-hidden="true"
                  className="absolute -bottom-3 -left-3 hidden h-6 w-6 rounded-full border border-[#EBDFC0] bg-[#F8FAFC] md:block"
                />

                <Link
                  href="/how-it-works"
                  className="text-sm font-semibold text-[#101828] underline decoration-[#101828]/45 underline-offset-4 hover:decoration-[#101828] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#236BFE]"
                >
                  See full guide
                </Link>
              </div>
            </div>
          </div>
        </PageContainer>
      </section>

      {/* 6. Final CTA (+ Global Footer) */}
      <SectionContainer variant="light">
        <HomeCtaCard />
      </SectionContainer>
    </>
  );
}
