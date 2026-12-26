"use client";

import type { MouseEvent } from "react";
import Link from "next/link";
import { brandConfig } from "@/config/brand";
import { footerColumns } from "@/config/navigation";
import { BrandLogo } from "@/components/common/BrandLogo";

export function Footer() {
  const { tagline, name } = brandConfig;

  const handleWaitlistClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (typeof document === "undefined") return;
    const emailInput = document.querySelector<HTMLInputElement>(
      'input[aria-label="Email for launch updates"]'
    );
    if (emailInput) {
      event.preventDefault();
      emailInput.scrollIntoView({ behavior: "smooth", block: "center" });
      window.setTimeout(() => emailInput.focus({ preventScroll: true }), 250);
    }
  };

  return (
    <footer
      className="relative overflow-hidden text-white"
      style={{
        backgroundImage:
          "radial-gradient(68% 58% at 50% 100%, rgba(232,118,58,0.30), transparent 72%), linear-gradient(180deg, #0B1330 0%, #241A45 55%, #3B2457 100%)",
      }}
    >
      {/* Top dashed road line with yellow milestone at one end */}
      <div className="relative h-6 w-full" aria-hidden="true">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
          <div className="relative pt-3">
            <div className="w-full border-t border-dashed border-[#D5D9EA]/35" />
            <div className="absolute right-0 top-0.5 flex flex-col items-center">
              <span className="h-2.5 w-4 rounded-t-full bg-[#F5B800]" />
              <span className="h-2.5 w-4 rounded-b-[2px] bg-[#F4F4EE]" />
            </div>
          </div>
        </div>
      </div>

      {/* Main content area + faint horizon skyline below links */}
      <div className="relative mx-auto max-w-[1240px] px-5 pt-10 sm:px-8 sm:pt-12">
        <div className="relative pb-20 sm:pb-24">
          <div className="relative z-10 grid gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left column */}
            <div className="space-y-4 lg:col-span-5">
              <BrandLogo tone="light" />
              <p className="text-base font-medium text-white">{tagline}</p>
              <p className="max-w-sm text-sm leading-relaxed text-[#D5D9EA]">
                Share empty seats, split fuel expenses, and connect across
                Indian highways and towns.
              </p>
              <div className="pt-1">
                <Link
                  href="/#waitlist"
                  onClick={handleWaitlistClick}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-[#F5B800] px-5 py-2.5 text-sm font-semibold text-[#0B1330] transition-colors hover:bg-[#FFD038] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B800]"
                >
                  Join Waitlist
                </Link>
              </div>
            </div>

            {/* Right three columns */}
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-3 lg:col-span-7">
              {footerColumns.map((column) => (
                <div key={column.heading} className="space-y-3">
                  <h2 className="text-xs font-semibold uppercase tracking-wider text-white">
                    {column.heading}
                  </h2>
                  <ul className="space-y-1 sm:space-y-2">
                    {column.links.map((link) => (
                      <li key={link.href}>
                        <Link
                          href={link.href}
                          className="inline-flex min-h-[44px] w-full items-center text-sm text-[#D5D9EA] transition-colors hover:text-white hover:underline hover:decoration-[#F5B800] hover:decoration-2 hover:underline-offset-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B800] sm:min-h-0 sm:w-auto sm:py-1"
                        >
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Faint bottom skyline (buildings, windmills, hill & temple) placed in open bottom horizon */}
          <svg
            viewBox="0 0 1200 120"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-20 w-full select-none text-white/[0.08] sm:h-24"
          >
            {/* Left city buildings */}
            <rect x="24" y="56" width="28" height="64" fill="currentColor" />
            <rect x="60" y="34" width="34" height="86" fill="currentColor" />
            <rect x="102" y="48" width="26" height="72" fill="currentColor" />
            <rect x="136" y="26" width="38" height="94" fill="currentColor" />
            <rect x="182" y="62" width="30" height="58" fill="currentColor" />

            {/* Mid-corridor windmills */}
            <g stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" fill="none">
              <line x1="420" y1="54" x2="420" y2="120" />
              <line x1="420" y1="54" x2="404" y2="38" />
              <line x1="420" y1="54" x2="438" y2="44" />
              <line x1="420" y1="54" x2="416" y2="75" />

              <line x1="490" y1="44" x2="490" y2="120" />
              <line x1="490" y1="44" x2="472" y2="28" />
              <line x1="490" y1="44" x2="510" y2="34" />
              <line x1="490" y1="44" x2="486" y2="66" />

              <line x1="556" y1="58" x2="556" y2="120" />
              <line x1="556" y1="58" x2="542" y2="44" />
              <line x1="556" y1="58" x2="572" y2="48" />
              <line x1="556" y1="58" x2="552" y2="76" />
            </g>

            {/* Hills + hilltop temple silhouette */}
            <path
              d="M740 120 Q825 56 905 94 Q975 44 1060 88 Q1125 60 1190 120 Z"
              fill="currentColor"
            />
            <rect x="960" y="34" width="22" height="18" fill="currentColor" />
            <polygon points="956,34 971,12 986,34" fill="currentColor" />
          </svg>
        </div>

        {/* Clean bottom copyright bar (never behind skyline SVG) */}
        <div className="relative z-10 border-t border-white/15 py-6">
          <p className="text-xs text-[#D5D9EA]">
            © {process.env.NEXT_PUBLIC_COPYRIGHT_YEAR || "2026"} {name}.
            Pre-launch platform concept. Not a commercial taxi aggregator.
          </p>
        </div>
      </div>
    </footer>
  );
}
