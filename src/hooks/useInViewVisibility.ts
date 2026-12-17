"use client";

import { useEffect, useRef, useState } from "react";

export function useInViewVisibility<T extends HTMLElement>(
  rootMargin = "120px"
) {
  const ref = useRef<T | null>(null);
  const [inViewport, setInViewport] = useState(true);
  const [pageVisible, setPageVisible] = useState(true);

  useEffect(() => {
    const node = ref.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setInViewport(entry.isIntersecting);
      },
      { rootMargin }
    );

    observer.observe(node);

    const handleVisibility = () => {
      setPageVisible(document.visibilityState === "visible");
    };
    handleVisibility();
    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, [rootMargin]);

  return { ref, isVisible: inViewport && pageVisible };
}
