"use client";

import { useRef, type ReactNode } from "react";
import Link from "next/link";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

interface MagneticButtonProps {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  variant?: "primary" | "secondary" | "dark" | "ghost";
  size?: "md" | "lg";
  className?: string;
  disabled?: boolean;
  ariaLabel?: string;
}

export function MagneticButton({
  children,
  href,
  onClick,
  type = "button",
  variant = "primary",
  size = "md",
  className,
  disabled = false,
  ariaLabel,
}: MagneticButtonProps) {
  const ref = useRef<HTMLElement | null>(null);
  const reducedMotion = useReducedMotion();

  const handleMouseMove = (event: React.MouseEvent<HTMLElement>) => {
    if (reducedMotion || disabled || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const offsetX = (event.clientX - (rect.left + rect.width / 2)) * 0.16;
    const offsetY = (event.clientY - (rect.top + rect.height / 2)) * 0.16;
    ref.current.style.transform = `translate3d(${offsetX.toFixed(1)}px, ${offsetY.toFixed(1)}px, 0)`;
  };

  const handleMouseLeave = () => {
    if (!ref.current) return;
    ref.current.style.transform = "translate3d(0, 0, 0)";
  };

  const baseStyles = cn(
    "inline-flex items-center justify-center gap-2 font-medium tracking-[-0.01em] transition-all duration-200 ease-out focus:outline-none focus-visible:ring-2 focus-visible:ring-[#236BFE] focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none",
    size === "lg" ? "h-12 px-6 text-[15px] rounded-lg" : "h-10 px-4 text-sm rounded-lg",
    variant === "primary" &&
      "bg-[#236BFE] text-white hover:bg-[#1B5BE0] shadow-[0_6px_20px_-6px_rgba(35,107,254,0.45)]",
    variant === "secondary" &&
      "bg-white text-[#101828] border border-[#E8ECF2] hover:border-[#CFD7E3] hover:bg-[#F8F9FB]",
    variant === "dark" &&
      "bg-[#101828] text-white hover:bg-[#1D2939]",
    variant === "ghost" &&
      "bg-transparent text-white border border-white/20 hover:bg-white/10",
    className
  );

  if (href) {
    return (
      <Link
        ref={ref as React.RefObject<HTMLAnchorElement>}
        href={href}
        aria-label={ariaLabel}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className={baseStyles}
        data-cursor="interactive"
      >
        {children}
      </Link>
    );
  }

  return (
    <button
      ref={ref as React.RefObject<HTMLButtonElement>}
      type={type}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={baseStyles}
      data-cursor="interactive"
    >
      {children}
    </button>
  );
}
