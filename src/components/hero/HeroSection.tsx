"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { ChevronDown, MapPin } from "lucide-react";
import { HeroCTA } from "./HeroCTA";
import { PageContainer } from "@/components/layout/PageContainer";
import { ParallaxContainer } from "@/components/interactions/ParallaxContainer";

const Hero3DScene = dynamic(
  () => import("@/components/3d/Hero3DScene").then((mod) => mod.Hero3DScene),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[380px] w-full items-center justify-center rounded-2xl border border-white/10 bg-[#081121] sm:h-[440px] lg:h-[500px]">
        <div className="space-y-2 text-center">
          <div className="mx-auto h-6 w-6 animate-spin rounded-full border-2 border-[#236BFE] border-t-transparent" />
          <p className="font-mono text-xs text-[#72C8FF]">
            Loading 3D route stage...
          </p>
        </div>
      </div>
    ),
  }
);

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
                className="inline-flex items-center gap-1 font-medium text-[#236BFE] hover:underline"
              >
                <span>See Ahmedabad → Bhavnagar demo</span>
                <ChevronDown className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ParallaxContainer speed={0.03}>
              <Hero3DScene />
            </ParallaxContainer>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
