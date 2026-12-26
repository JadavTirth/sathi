"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useMediaQuery } from "@/hooks/useMediaQuery";

export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const lenisRef = useRef<Lenis | null>(null);
  const previousPathnameRef = useRef(pathname);
  const reducedMotion = useReducedMotion();
  const isDesktopPointer = useMediaQuery("(min-width: 768px) and (pointer: fine)");

  useEffect(() => {
    // Keep native touch scrolling on mobile/tablet and honor reduced-motion
    if (reducedMotion || !isDesktopPointer) return;

    const lenis = new Lenis({
      duration: 0.75,
      smoothWheel: true,
      wheelMultiplier: 1,
    });
    lenisRef.current = lenis;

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

    const resizeObserver = new ResizeObserver(() => {
      lenis.resize();
    });
    resizeObserver.observe(document.body);

    if (active) {
      rafId = window.requestAnimationFrame(raf);
    }
    document.addEventListener("visibilitychange", onVisibilityChange);

    return () => {
      active = false;
      window.cancelAnimationFrame(rafId);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      resizeObserver.disconnect();
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [reducedMotion, isDesktopPointer]);

  useEffect(() => {
    if (previousPathnameRef.current === pathname) return;
    previousPathnameRef.current = pathname;

    const lenis = lenisRef.current;
    if (!lenis) return;

    // Reset stale scroll limits and position cleanly on Next.js App Router transitions
    if (!window.location.hash) {
      lenis.scrollTo(0, { immediate: true, force: true });
    }
    const rafId = window.requestAnimationFrame(() => {
      lenis.resize();
    });

    return () => window.cancelAnimationFrame(rafId);
  }, [pathname]);

  return <>{children}</>;
}
