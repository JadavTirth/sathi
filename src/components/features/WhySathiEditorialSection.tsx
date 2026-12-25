"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import { SectionContainer } from "@/components/layout/SectionContainer";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const WhySathiEditorial3D = dynamic(
  () => import("./WhySathiEditorial3D").then((m) => m.WhySathiEditorial3D),
  {
    ssr: false,
    loading: () => (
      <div className="h-full w-full bg-[#EAF2FF]" aria-hidden="true" />
    ),
  }
);

const statements = [
  {
    number: "01",
    text: "Share travel costs",
    threshold: 0.14,
  },
  {
    number: "02",
    text: "Make better use of empty seats",
    threshold: 0.34,
  },
  {
    number: "03",
    text: "Connect journeys",
    threshold: 0.54,
  },
];

function useDesktopFinePointer(): boolean {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(min-width: 1024px) and (pointer: fine)");
    const sync = () => setEnabled(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  return enabled;
}

export function WhySathiEditorialSection() {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const desktopFinePointer = useDesktopFinePointer();
  const allowMouseFX = desktopFinePointer && !prefersReducedMotion;

  const [inView, setInView] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [pointerState, setPointerState] = useState({
    hovered: false,
    x: 0,
    y: 0,
  });

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    if (typeof IntersectionObserver !== "undefined") {
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setInView(true);
        },
        { threshold: 0.12 }
      );
      observer.observe(el);

      const updateScroll = () => {
        const rect = el.getBoundingClientRect();
        const vh = window.innerHeight || 900;
        // 0 as top enters viewport bottom, 1 around center-bottom pass
        const raw = (vh * 0.88 - rect.top) / Math.max(1, vh * 0.65 + rect.height * 0.45);
        setScrollProgress(Math.min(1, Math.max(0, raw)));
      };

      updateScroll();
      window.addEventListener("scroll", updateScroll, { passive: true });
      window.addEventListener("resize", updateScroll);
      return () => {
        observer.disconnect();
        window.removeEventListener("scroll", updateScroll);
        window.removeEventListener("resize", updateScroll);
      };
    }
  }, []);

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (!allowMouseFX) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const nx = ((event.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 2;
    const ny = ((event.clientY - rect.top) / Math.max(1, rect.height) - 0.5) * 2;
    setPointerState({ hovered: true, x: nx, y: ny });
  };

  // Gentle fade-out as section exits near top of viewport
  const exitFadeOpacity =
    prefersReducedMotion || scrollProgress <= 0.88
      ? 1
      : Math.max(0.72, 1 - (scrollProgress - 0.88) * 2.1);

  return (
    <SectionContainer variant="white" className="py-20 sm:py-28">
      <div
        ref={sectionRef}
        style={{ opacity: exitFadeOpacity }}
        className="transition-opacity duration-300"
      >
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Block 1 (Mobile 1st, Desktop Left 45% top): Editorial Headline */}
          <div
            className={`order-1 space-y-6 transition-all duration-700 ease-out lg:col-span-5 lg:col-start-1 lg:row-start-1 ${
              inView || prefersReducedMotion
                ? "translate-y-0 opacity-100"
                : "translate-y-5 opacity-0"
            }`}
          >
            <div className="space-y-2">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#236BFE]">
                WHY SATHI — 02
              </p>
              <p className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-[#667085]">
                A BETTER WAY TO MOVE
              </p>
            </div>

            <h2 className="font-display text-[44px] font-semibold leading-[1.03] tracking-[-0.035em] text-[#101828] sm:text-6xl lg:text-[66px]">
              Move smarter.
              <br />
              Travel further.
              <br />
              Make it <span className="text-[#236BFE]">count.</span>
            </h2>

            <p className="max-w-md text-base leading-relaxed text-[#667085] sm:text-lg">
              Every journey has an opportunity to save, connect and make better
              use of the road. That&apos;s the idea behind Sathi.
            </p>
          </div>

          {/* Block 2 (Mobile 2nd, Desktop Right 55% spanning both rows): Cinematic 3D Car + Curved Road */}
          <div
            onMouseEnter={() =>
              allowMouseFX &&
              setPointerState((prev) => ({ ...prev, hovered: true }))
            }
            onMouseMove={handleMouseMove}
            onMouseLeave={() =>
              allowMouseFX && setPointerState({ hovered: false, x: 0, y: 0 })
            }
            className={`order-2 relative h-[320px] w-full overflow-hidden rounded-3xl bg-[#EAF2FF] transition-all duration-700 ease-out sm:h-[420px] lg:col-span-7 lg:col-start-6 lg:row-span-2 lg:row-start-1 lg:h-[560px] ${
              inView || prefersReducedMotion
                ? "scale-100 opacity-100"
                : "scale-[0.96] opacity-0"
            }`}
          >
            <WhySathiEditorial3D
              interactive={allowMouseFX}
              hovered={pointerState.hovered}
              pointerX={pointerState.x}
              pointerY={pointerState.y}
              scrollProgress={scrollProgress}
            />

            <div className="pointer-events-none absolute inset-x-5 bottom-4 flex items-center justify-between gap-2 whitespace-nowrap text-[10px] font-mono uppercase tracking-[0.16em] text-[#1B5BE0]/80 sm:inset-x-7 sm:bottom-6 sm:text-[11px]">
              <span>The Sathi Experience</span>
              <span className="hidden sm:inline">Curved Corridor</span>
            </div>
          </div>

          {/* Block 3 (Mobile 3rd, Desktop Left 45% bottom): Minimal Hairline Statements */}
          <div className="order-3 divide-y divide-[#E8ECF2] border-y border-[#E8ECF2] lg:col-span-5 lg:col-start-1 lg:row-start-2 lg:self-start">
            {statements.map((item, idx) => {
              const revealed =
                prefersReducedMotion ||
                inView ||
                scrollProgress >= item.threshold;
              return (
                <div
                  key={item.number}
                  style={{
                    transitionDelay: prefersReducedMotion
                      ? "0ms"
                      : `${140 + idx * 110}ms`,
                  }}
                  className={`flex items-baseline gap-6 py-4 transition-all duration-700 ease-out ${
                    revealed
                      ? "translate-y-0 opacity-100"
                      : "translate-y-4 opacity-0"
                  }`}
                >
                  <span className="font-mono text-xs font-semibold text-[#236BFE]">
                    {item.number}
                  </span>
                  <p className="text-base font-medium tracking-[-0.01em] text-[#101828] sm:text-lg">
                    {item.text}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </SectionContainer>
  );
}
