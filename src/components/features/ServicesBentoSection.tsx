"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useState, type MouseEvent, type ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { SectionContainer } from "@/components/layout/SectionContainer";
import { ScrollReveal } from "@/components/interactions/ScrollReveal";
import { GsapScrollBand } from "@/components/animations/GsapScrollBand";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import type { ServiceVisualVariant } from "./Service3DVisual";

const Service3DVisual = dynamic(
  () => import("./Service3DVisual").then((m) => m.Service3DVisual),
  {
    ssr: false,
    loading: () => (
      <div
        className="h-full w-full rounded-2xl bg-white/35"
        aria-hidden="true"
      />
    ),
  }
);

interface ServiceLinkChip {
  label: string;
  href: string;
}

interface BentoCardProps {
  eyebrow: string;
  title: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
  chips: ServiceLinkChip[];
  variant: ServiceVisualVariant;
  bgClassName: string;
  layout?: "vertical" | "horizontal";
  className?: string;
}

function BentoCardShell({
  children,
  bgClassName,
  className = "",
  onHoverStateChange,
}: {
  children: (state: { hovered: boolean; x: number; y: number }) => ReactNode;
  bgClassName: string;
  className?: string;
  onHoverStateChange?: (hovered: boolean) => void;
}) {
  const prefersReducedMotion = useReducedMotion();
  const [hoverState, setHoverState] = useState({
    hovered: false,
    x: 0,
    y: 0,
  });

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const nx = ((event.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 2;
    const ny = ((event.clientY - rect.top) / Math.max(1, rect.height) - 0.5) * 2;
    setHoverState({ hovered: true, x: nx, y: ny });
  };

  const handleMouseEnter = () => {
    onHoverStateChange?.(true);
    setHoverState((prev) => ({ ...prev, hovered: true }));
  };

  const handleMouseLeave = () => {
    onHoverStateChange?.(false);
    setHoverState({ hovered: false, x: 0, y: 0 });
  };

  const tiltStyle =
    !prefersReducedMotion && hoverState.hovered
      ? {
          transform: `perspective(1100px) rotateX(${(-hoverState.y * 2.2).toFixed(2)}deg) rotateY(${(hoverState.x * 2.6).toFixed(2)}deg)`,
        }
      : {
          transform: "perspective(1100px) rotateX(0deg) rotateY(0deg)",
        };

  return (
    <div
      data-gsap-item
      onMouseEnter={handleMouseEnter}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={tiltStyle}
      className={`group relative overflow-hidden rounded-[22px] border border-[#E8ECF2] transition-[transform,border-color,box-shadow] duration-200 ease-out hover:border-[#236BFE]/35 hover:shadow-[0_24px_48px_-20px_rgba(16,24,40,0.14)] ${bgClassName} ${className}`}
    >
      {children(hoverState)}
    </div>
  );
}

function BentoServiceCard({
  eyebrow,
  title,
  description,
  ctaLabel,
  ctaHref,
  chips,
  variant,
  bgClassName,
  layout = "horizontal",
  className = "",
}: BentoCardProps) {
  if (layout === "vertical") {
    return (
      <BentoCardShell
        bgClassName={bgClassName}
        className={`flex h-full flex-col justify-between p-7 sm:p-8 ${className}`}
      >
        {(hoverState) => (
          <>
            <div className="space-y-4">
              <div className="space-y-2">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#1B5BE0]">
                  {eyebrow}
                </span>
                <h3 className="font-display text-2xl font-semibold tracking-[-0.02em] text-[#101828] sm:text-[28px]">
                  {title}
                </h3>
                <p className="max-w-sm text-sm leading-relaxed text-[#475467] sm:text-base">
                  {description}
                </p>
              </div>

              <div className="flex flex-wrap gap-2 pt-1">
                {chips.map((chip) => (
                  <Link
                    key={chip.label}
                    href={chip.href}
                    className="rounded-lg border border-[#101828]/10 bg-white/80 px-3 py-1.5 text-xs font-medium text-[#101828] transition-colors hover:border-[#236BFE] hover:bg-white hover:text-[#1B5BE0] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#236BFE]"
                  >
                    {chip.label}
                  </Link>
                ))}
              </div>
            </div>

            <div className="my-4 h-[220px] w-full sm:h-[260px] lg:h-[300px]">
              <Service3DVisual
                variant={variant}
                hovered={hoverState.hovered}
                pointerX={hoverState.x}
                pointerY={hoverState.y}
              />
            </div>

            <div className="pt-2">
              <Link
                href={ctaHref}
                className="group/cta inline-flex items-center gap-2 text-sm font-semibold text-[#101828] transition-colors hover:text-[#236BFE] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#236BFE]"
              >
                <span>{ctaLabel}</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover/cta:translate-x-1" />
              </Link>
            </div>
          </>
        )}
      </BentoCardShell>
    );
  }

  return (
    <BentoCardShell
      bgClassName={bgClassName}
      className={`flex flex-1 flex-col justify-center p-6 sm:p-7 ${className}`}
    >
      {(hoverState) => (
        <div className="grid items-center gap-4 sm:grid-cols-12">
          <div className="flex flex-col justify-between space-y-4 sm:col-span-6">
            <div className="space-y-2">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#1B5BE0]">
                {eyebrow}
              </span>
              <h3 className="font-display text-xl font-semibold tracking-[-0.02em] text-[#101828] sm:text-2xl">
                {title}
              </h3>
              <p className="text-sm leading-relaxed text-[#475467]">
                {description}
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {chips.map((chip) => (
                <Link
                  key={chip.label}
                  href={chip.href}
                  className="rounded-lg border border-[#101828]/10 bg-white/80 px-3 py-1.5 text-xs font-medium text-[#101828] transition-colors hover:border-[#236BFE] hover:bg-white hover:text-[#1B5BE0] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#236BFE]"
                >
                  {chip.label}
                </Link>
              ))}
            </div>

            <div>
              <Link
                href={ctaHref}
                className="group/cta inline-flex items-center gap-2 text-sm font-semibold text-[#101828] transition-colors hover:text-[#236BFE] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#236BFE]"
              >
                <span>{ctaLabel}</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover/cta:translate-x-1" />
              </Link>
            </div>
          </div>

          <div className="h-[190px] w-full sm:col-span-6 sm:h-[215px]">
            <Service3DVisual
              variant={variant}
              hovered={hoverState.hovered}
              pointerX={hoverState.x}
              pointerY={hoverState.y}
            />
          </div>
        </div>
      )}
    </BentoCardShell>
  );
}

export function ServicesBentoSection() {
  return (
    <SectionContainer variant="light" className="bg-[#F8F9FB] pt-16 sm:pt-20">
      <ScrollReveal>
        <div className="max-w-2xl space-y-2.5">
          <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#236BFE]">
            Explore Sathi
          </span>
          <h2 className="font-display text-3xl font-semibold tracking-[-0.025em] text-[#101828] sm:text-4xl">
            One Platform. Every Journey.
          </h2>
          <p className="text-base leading-relaxed text-[#667085]">
            Discover smarter ways to move, share and explore.
          </p>
        </div>
      </ScrollReveal>

      <GsapScrollBand className="mt-10 grid gap-5 sm:gap-6 lg:grid-cols-12">
        {/* Card 1: Share Rides (tall primary Bento card on left, first on mobile) */}
        <div className="lg:col-span-6">
          <BentoServiceCard
            eyebrow="01 · SHARE RIDES"
            title="Car & Bike Rides"
            description="Find a ride or offer your empty seats."
            ctaLabel="Explore rides"
            ctaHref="/passengers"
            chips={[
              { label: "Find Car", href: "/passengers" },
              { label: "Offer Car", href: "/drivers" },
              { label: "Find Bike", href: "/travel" },
              { label: "Offer Bike", href: "/drivers" },
            ]}
            variant="share"
            bgClassName="bg-[#EAF2FF]"
            layout="vertical"
          />
        </div>

        {/* Right asymmetric Bento stack */}
        <div className="flex flex-col gap-5 sm:gap-6 lg:col-span-6">
          {/* Card 2: Taxi */}
          <BentoServiceCard
            eyebrow="02 · TAXI"
            title="Personal Taxi"
            description="Your own private journey."
            ctaLabel="Explore taxi"
            ctaHref="/travel"
            chips={[
              { label: "Personal Taxi", href: "/travel" },
              { label: "Shared Taxi", href: "/route-matching" },
            ]}
            variant="taxi"
            bgClassName="bg-[#F1F0FF]"
            layout="horizontal"
          />

          {/* Card 3: Trips & Sharing */}
          <BentoServiceCard
            eyebrow="03 · DISCOVER"
            title="Trips & Sharing"
            description="Shared taxi and travel adventures."
            ctaLabel="Explore trips"
            ctaHref="/travel"
            chips={[
              { label: "Explore Trips", href: "/travel" },
              { label: "Offer a Trip", href: "/drivers" },
            ]}
            variant="trips"
            bgClassName="bg-[#E9F7F2]"
            layout="horizontal"
          />
        </div>
      </GsapScrollBand>
    </SectionContainer>
  );
}
