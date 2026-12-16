"use client";

import { ArrowRight, CarFront } from "lucide-react";
import { MagneticButton } from "@/components/interactions/MagneticButton";

export function HeroCTA() {
  return (
    <div className="flex flex-wrap items-center gap-3.5">
      <MagneticButton href="/passengers" variant="primary" size="lg">
        <span>Find a Ride</span>
        <ArrowRight className="h-4 w-4" />
      </MagneticButton>
      <MagneticButton href="/drivers" variant="secondary" size="lg">
        <CarFront className="h-4 w-4 text-[#236BFE]" />
        <span>Share Your Ride</span>
      </MagneticButton>
    </div>
  );
}
