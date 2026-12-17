"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { Box } from "lucide-react";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { heroRouteMarkers } from "@/data/routes";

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

function LightweightHeroStage({ onEnable3D }: { onEnable3D: () => void }) {
  const [activeId, setActiveId] = useState<string | null>(null);
  const activeMarker = heroRouteMarkers.find((m) => m.id === activeId);

  return (
    <div className="relative flex h-[380px] w-full flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#081121] p-4 shadow-[0_24px_60px_-20px_rgba(8,17,33,0.7)] navy-grid-bg sm:h-[440px] lg:h-[500px]">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div
          className="flex flex-wrap items-center gap-1"
          role="group"
          aria-label="Interactive route stops"
        >
          {heroRouteMarkers.map((marker, idx) => {
            const active = activeId === marker.id;
            return (
              <div key={marker.id} className="inline-flex items-center gap-1">
                <button
                  type="button"
                  onClick={() =>
                    setActiveId((prev) => (prev === marker.id ? null : marker.id))
                  }
                  className={`rounded-md border px-2 py-1 text-[11px] font-medium transition-colors ${
                    active
                      ? "border-[#72C8FF] bg-[#236BFE] text-white"
                      : "border-white/15 glass-navy text-white/90"
                  }`}
                >
                  {marker.label}
                </button>
                {idx < heroRouteMarkers.length - 1 && (
                  <span className="text-[10px] text-white/40" aria-hidden="true">
                    →
                  </span>
                )}
              </div>
            );
          })}
        </div>

        <button
          type="button"
          onClick={onEnable3D}
          className="inline-flex items-center gap-1.5 rounded-md border border-[#72C8FF]/40 bg-[#236BFE]/20 px-2.5 py-1 text-[11px] font-medium text-[#72C8FF] hover:bg-[#236BFE]/35"
        >
          <Box className="h-3.5 w-3.5" />
          <span>Load 3D View</span>
        </button>
      </div>

      {/* Crisp lightweight SVG road + vehicle + elevated route arc */}
      <svg
        viewBox="0 0 600 220"
        className="my-auto w-full"
        role="img"
        aria-label="Route corridor diagram from Ahmedabad through Dholera and Sihor to Bhavnagar"
      >
        <path
          d="M 70 72 Q 300 20 530 72"
          fill="none"
          stroke="#236BFE"
          strokeWidth="3"
          strokeDasharray="6 6"
        />
        {[
          { x: 70, y: 72, id: "ahmedabad", color: "#236BFE" },
          { x: 225, y: 42, id: "dholera", color: "#72C8FF" },
          { x: 375, y: 42, id: "sihor", color: "#16A36A" },
          { x: 530, y: 72, id: "bhavnagar", color: "#72C8FF" },
        ].map((pin) => {
          const isSelected = activeId === pin.id;
          return (
            <g key={pin.id}>
              <line
                x1={pin.x}
                y1={pin.y}
                x2={pin.x}
                y2={145}
                stroke={pin.color}
                strokeOpacity={isSelected ? 0.9 : 0.4}
                strokeWidth="1.5"
              />
              <circle
                cx={pin.x}
                cy={pin.y}
                r={isSelected ? 9 : 6.5}
                fill={pin.color}
              />
            </g>
          );
        })}

        {/* Road & sleek vehicle silhouette */}
        <line x1="20" y1="168" x2="580" y2="168" stroke="#236BFE" strokeWidth="2" />
        <path
          d="M 190 154 L 205 134 Q 245 112 295 112 L 345 114 Q 380 120 405 136 L 420 154 Z"
          fill="#DCE6F5"
        />
        <path
          d="M 225 134 Q 252 118 295 118 L 340 120 Q 368 124 385 134 Z"
          fill="#0A1628"
        />
        <circle cx="235" cy="156" r="14" fill="#111827" stroke="#CBD5E1" strokeWidth="3" />
        <circle cx="375" cy="156" r="14" fill="#111827" stroke="#CBD5E1" strokeWidth="3" />
      </svg>

      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/10 glass-navy px-3.5 py-2 text-xs text-white/85">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-[#16A36A]" />
          <span className="font-medium">
            {activeMarker
              ? `${activeMarker.label} — ${activeMarker.sublabel}`
              : "Illustrative Corridor: Ahmedabad → Dholera → Sihor → Bhavnagar"}
          </span>
        </div>
      </div>
    </div>
  );
}

export function HeroStageShell() {
  const isDesktop = useMediaQuery("(min-width: 768px)");
  const [force3DOnMobile, setForce3DOnMobile] = useState(false);

  if (isDesktop || force3DOnMobile) {
    return <Hero3DScene />;
  }

  return <LightweightHeroStage onEnable3D={() => setForce3DOnMobile(true)} />;
}
