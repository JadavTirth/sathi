"use client";

import Link from "next/link";
import { ChevronDown, MapPin } from "lucide-react";
import { HeroCTA } from "./HeroCTA";
import { HeroStageShell } from "./HeroStageShell";
import { PageContainer } from "@/components/layout/PageContainer";
import { ParallaxContainer } from "@/components/interactions/ParallaxContainer";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-[#F8F9FB] pt-12 pb-16 editorial-grid-bg sm:pt-16 sm:pb-24">
      <PageContainer>
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="space-y-7 lg:col-span-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#E8ECF2] bg-white px-3.5 py-1.5 text-xs font-medium text-[#667085]">
              <MapPin className="h-3.5 w-3.5 text-[#236BFE]" />
              <span>Route-based Indian mobility &amp; fuel cost sharing</span>
            </div>

            <h1 className="text-4xl font-semibold leading-[1.08] tracking-[-0.03em] text-[#101828] sm:text-5xl lg:text-[54px]">
              Your Journey. Their Destination.{" "}
              <span className="text-[#236BFE]">One Shared Road.</span>
            </h1>

            <p className="max-w-lg text-base leading-relaxed text-[#667085] sm:text-lg">
              Connect with people travelling your way. Share empty seats, split
              travel costs and make every journey more meaningful.
            </p>

            <HeroCTA />

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[#E8ECF2] pt-5 text-xs text-[#667085]">
              <span>Intercity · Daily commute · Local trips</span>
              <Link
                href="#route-demo"
                className="inline-flex items-center gap-1 font-medium text-[#1B5BE0] hover:underline"
              >
                <span>See Ahmedabad → Bhavnagar demo</span>
                <ChevronDown className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ParallaxContainer speed={0.03}>
              <HeroStageShell />
            </ParallaxContainer>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
