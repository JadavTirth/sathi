"use client";

import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { HeroCTA } from "./HeroCTA";
import { HeroStageShell } from "./HeroStageShell";
import { PageContainer } from "@/components/layout/PageContainer";
import { ParallaxContainer } from "@/components/interactions/ParallaxContainer";

export function HeroSection() {
  return (
    <section
      data-home-hero="true"
      className="relative overflow-hidden hero-bg pt-24 pb-24 text-white sm:pt-28 sm:pb-28"
    >
      <PageContainer>
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="space-y-7 lg:col-span-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-[#CBD5E1]">
              <MapPin className="h-3.5 w-3.5 text-[#72C8FF]" />
              <span>Share the road. Share the journey. Share the cost.</span>
            </div>

            <h1 className="font-display text-4xl font-semibold leading-[1.06] tracking-[-0.03em] text-white sm:text-5xl lg:text-[54px]">
              Your Journey. Their Destination.{" "}
              <span className="text-[#72C8FF]">One Shared Road.</span>
            </h1>

            <p className="max-w-lg text-base leading-relaxed text-[#CBD5E1] sm:text-lg">
              Connect with people travelling your way. Share empty seats, split
              travel costs across segments, and make every journey more
              meaningful.
            </p>

            <HeroCTA darkSurface />

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/10 pt-5 text-xs text-[#94A3B8]">
              <span>Intercity · Daily commute · Local trips</span>
              <Link
                href="/route-matching"
                className="inline-flex items-center gap-1 font-medium text-[#72C8FF] hover:underline"
              >
                <span>See Ahmedabad → Bhavnagar demo</span>
                <ArrowRight className="h-3.5 w-3.5" />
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
