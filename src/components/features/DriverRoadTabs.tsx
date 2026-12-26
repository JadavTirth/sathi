"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { useInViewVisibility } from "@/hooks/useInViewVisibility";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

export interface DriverRoadTabItem {
  shortLabel: string;
  title: string;
  description: string;
}

interface DriverRoadTabsProps {
  items: readonly DriverRoadTabItem[];
}

const AUTO_STEP_MS = 3000;

export function DriverRoadTabs({ items }: DriverRoadTabsProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const { ref: visibilityRef, isVisible } = useInViewVisibility<HTMLDivElement>();
  const reducedMotion = useReducedMotion();
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const activeItem = items[activeIndex] ?? items[0];
  const carLeftPercent = ((activeIndex + 0.5) / items.length) * 100;

  useEffect(() => {
    if (reducedMotion || !isVisible || items.length <= 1) return;

    const timer = window.setTimeout(() => {
      setActiveIndex((prev) => (prev + 1) % items.length);
    }, AUTO_STEP_MS);

    return () => window.clearTimeout(timer);
  }, [activeIndex, items.length, isVisible, reducedMotion]);

  const selectIndex = (nextIndex: number, moveFocus = false) => {
    const bounded = (nextIndex + items.length) % items.length;
    setActiveIndex(bounded);
    if (moveFocus) {
      tabRefs.current[bounded]?.focus();
    }
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      selectIndex(index + 1, true);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      selectIndex(index - 1, true);
    } else if (event.key === "Home") {
      event.preventDefault();
      selectIndex(0, true);
    } else if (event.key === "End") {
      event.preventDefault();
      selectIndex(items.length - 1, true);
    }
  };

  return (
    <div ref={visibilityRef} className="space-y-5">
      {/* Scrollable container on mobile; fits cleanly across desktop */}
      <div
        className="w-full overflow-x-auto pb-1 [overscroll-behavior-x:contain] [scrollbar-width:thin]"
        data-lenis-prevent-horizontal
      >
        <div
          role="tablist"
          aria-label="Driver features along the route"
          className="min-w-[620px] md:min-w-0"
        >
          {/* Dark Road Strip with Dashed Centre Line & Moving Car */}
          <div className="relative h-14 overflow-hidden rounded-xl bg-[#101828] shadow-xs">
            {/* Dashed white centre line */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-4 top-1/2 -translate-y-1/2 border-t-2 border-dashed border-white/55"
            />

            {/* Clickable milestone markers anchored to road alignment */}
            <div className="relative z-10 grid h-full grid-cols-6 items-center">
              {items.map((item, index) => {
                const isActive = index === activeIndex;
                return (
                  <div key={item.shortLabel} className="flex justify-center">
                    <span
                      aria-hidden="true"
                      className={cn(
                        "h-2 w-2 rounded-full transition-colors",
                        isActive ? "bg-[#F5B800]" : "bg-white/35"
                      )}
                    />
                  </div>
                );
              })}
            </div>

            {/* Small car that drives / jumps to the selected milestone */}
            <div
              aria-hidden="true"
              style={{ left: `${carLeftPercent}%` }}
              className={cn(
                "pointer-events-none absolute top-1/2 z-20 -translate-x-1/2 -translate-y-1/2",
                reducedMotion
                  ? "transition-none"
                  : "transition-[left] duration-500 ease-out motion-reduce:transition-none"
              )}
            >
              <svg
                width="44"
                height="24"
                viewBox="0 0 44 24"
                fill="none"
                className="drop-shadow-sm"
              >
                <rect x="2" y="9" width="40" height="10" rx="4" fill="#236BFE" stroke="#FFFFFF" strokeWidth="1.5" />
                <path
                  d="M11 9 L15 2.5 L29 2.5 L34 9 Z"
                  fill="#72C8FF"
                  stroke="#FFFFFF"
                  strokeWidth="1.5"
                  strokeLinejoin="round"
                />
                <circle cx="11" cy="19.5" r="3.5" fill="#101828" stroke="#FFFFFF" strokeWidth="1.5" />
                <circle cx="33" cy="19.5" r="3.5" fill="#101828" stroke="#FFFFFF" strokeWidth="1.5" />
                <rect x="38" y="11" width="3" height="3" rx="1" fill="#F5B800" />
              </svg>
            </div>
          </div>

          {/* Six Yellow Numbered Milestone Buttons + Short Labels */}
          <div className="mt-2.5 grid grid-cols-6 gap-2">
            {items.map((item, index) => {
              const isActive = index === activeIndex;
              return (
                <button
                  key={item.shortLabel}
                  ref={(el) => {
                    tabRefs.current[index] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`driver-road-tab-${index}`}
                  aria-selected={isActive}
                  aria-controls="driver-road-panel"
                  onClick={() => selectIndex(index)}
                  onKeyDown={(e) => handleKeyDown(e, index)}
                  className={cn(
                    "group flex flex-col items-center rounded-lg px-2 py-1.5 text-center transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#236BFE]",
                    isActive ? "bg-[#F8F9FB]" : "hover:bg-[#F8F9FB]/60"
                  )}
                >
                  <span
                    className={cn(
                      "inline-flex h-6 min-w-7 items-center justify-center rounded-t-full rounded-b-sm border px-2 text-xs font-bold transition-colors",
                      isActive
                        ? "border-[#101828] bg-[#F5B800] text-[#101828]"
                        : "border-[#E5C158] bg-[#FFF4CC] text-[#7A5B00] group-hover:bg-[#F5B800] group-hover:text-[#101828]"
                    )}
                  >
                    {index + 1}
                  </span>
                  <span
                    className={cn(
                      "mt-1 text-xs font-medium",
                      isActive ? "font-semibold text-[#101828]" : "text-[#667085]"
                    )}
                  >
                    {item.shortLabel}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Plain editorial text band below the road */}
      <div
        id="driver-road-panel"
        role="tabpanel"
        aria-labelledby={`driver-road-tab-${activeIndex}`}
        aria-live="polite"
        className="flex flex-col gap-2 border-t border-[#E8ECF2] pt-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8"
      >
        <div className="flex items-baseline gap-3">
          <span className="text-sm font-medium text-[#98A2B3] tabular-nums">
            0{activeIndex + 1}
          </span>
          <h2 className="font-display text-lg font-semibold tracking-[-0.02em] text-[#101828] sm:text-xl">
            {activeItem.title}
          </h2>
        </div>
        <p className="max-w-2xl text-[15px] leading-relaxed text-[#475467]">
          {activeItem.description}
        </p>
      </div>
    </div>
  );
}
