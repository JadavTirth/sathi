"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { cn } from "@/lib/utils";

interface GsapScrollBandProps {
  children: ReactNode;
  className?: string;
}

export function GsapScrollBand({ children, className }: GsapScrollBandProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();
  const isDesktop = useMediaQuery("(min-width: 768px)");

  useEffect(() => {
    if (reducedMotion || !isDesktop || !containerRef.current) return;

    let reverted = false;
    let revertFn: (() => void) | undefined;

    void Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(
      ([{ default: gsap }, { ScrollTrigger }]) => {
        if (reverted || !containerRef.current) return;
        gsap.registerPlugin(ScrollTrigger);

        const ctx = gsap.context(() => {
          const items = containerRef.current?.querySelectorAll("[data-gsap-item]");
          if (!items || items.length === 0) return;

          gsap.fromTo(
            items,
            { opacity: 0, y: 22 },
            {
              opacity: 1,
              y: 0,
              duration: 0.55,
              stagger: 0.08,
              ease: "power2.out",
              scrollTrigger: {
                trigger: containerRef.current,
                start: "top 82%",
                once: true,
              },
            }
          );
        }, containerRef);

        revertFn = () => ctx.revert();
      }
    );

    return () => {
      reverted = true;
      revertFn?.();
    };
  }, [reducedMotion, isDesktop]);

  return (
    <div ref={containerRef} className={cn(className)}>
      {children}
    </div>
  );
}
