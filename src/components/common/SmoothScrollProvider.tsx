"use client";

import { useEffect, type ReactNode } from "react";
import Lenis from "lenis";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useMediaQuery } from "@/hooks/useMediaQuery";

export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const reducedMotion = useReducedMotion();
  const isDesktopPointer = useMediaQuery("(min-width: 768px) and (pointer: fine)");

  useEffect(() => {
    // Keep native touch scrolling on mobile/tablet and honor reduced-motion
    if (reducedMotion || !isDesktopPointer) return;

    const lenis = new Lenis({
      duration: 1.0,
      smoothWheel: true,
    });

    let rafId = 0;
    let active = document.visibilityState === "visible";

    function raf(time: number) {
      if (!active) return;
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    }

    const onVisibilityChange = () => {
      active = document.visibilityState === "visible";
      window.cancelAnimationFrame(rafId);
      if (active) {
        rafId = window.requestAnimationFrame(raf);
      }
    };

    if (active) {
      rafId = window.requestAnimationFrame(raf);
    }
    document.addEventListener("visibilitychange", onVisibilityChange);

    return () => {
      active = false;
      window.cancelAnimationFrame(rafId);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      lenis.destroy();
    };
  }, [reducedMotion, isDesktopPointer]);

  return <>{children}</>;
}
