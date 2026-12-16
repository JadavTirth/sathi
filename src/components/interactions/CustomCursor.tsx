"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useMediaQuery } from "@/hooks/useMediaQuery";

/**
 * Subtle desktop cursor follower for interactive showcase surfaces.
 * Intentionally keeps normal native browser pointer behaviour everywhere and hides
 * over form fields, navigation links, and touch devices for crisp accessibility.
 */
export function CustomCursor() {
  const reducedMotion = useReducedMotion();
  const hasFinePointer = useMediaQuery("(pointer: fine) and (min-width: 1024px)");
  const ringRef = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);
  const [active, setActive] = useState(false);

  useEffect(() => {
    if (reducedMotion || !hasFinePointer) {
      return;
    }

    let targetX = -100;
    let targetY = -100;
    let currentX = -100;
    let currentY = -100;
    let rafId = 0;

    const tick = () => {
      currentX += (targetX - currentX) * 0.22;
      currentY += (targetY - currentY) * 0.22;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${currentX - 16}px, ${currentY - 16}px, 0)`;
      }
      rafId = window.requestAnimationFrame(tick);
    };

    const handleMove = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      if (!target) return;

      // Keep standard browser cursor unobstructed on inputs, navigation, and accessibility controls
      const isFormOrNav = Boolean(
        target.closest(
          "input, textarea, select, label, nav, header, [role='navigation'], [data-cursor='native']"
        )
      );

      if (isFormOrNav) {
        setVisible(false);
        return;
      }

      targetX = event.clientX;
      targetY = event.clientY;
      setVisible(true);
      setActive(
        Boolean(target.closest("button, a, [data-cursor='interactive']"))
      );
    };

    const handleLeave = () => setVisible(false);

    window.addEventListener("mousemove", handleMove, { passive: true });
    document.addEventListener("mouseleave", handleLeave);
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("mousemove", handleMove);
      document.removeEventListener("mouseleave", handleLeave);
      window.cancelAnimationFrame(rafId);
    };
  }, [hasFinePointer, reducedMotion]);

  if (reducedMotion || !hasFinePointer) {
    return null;
  }

  return (
    <div
      ref={ringRef}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-40 hidden h-8 w-8 rounded-full border transition-[opacity,border-color,background-color] duration-200 lg:block"
      style={{
        opacity: visible ? 1 : 0,
        borderColor: active
          ? "rgba(35, 107, 254, 0.55)"
          : "rgba(35, 107, 254, 0.22)",
        backgroundColor: active
          ? "rgba(114, 200, 255, 0.12)"
          : "transparent",
      }}
    />
  );
}
