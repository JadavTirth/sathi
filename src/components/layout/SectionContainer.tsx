import type { ReactNode } from "react";
import { PageContainer } from "./PageContainer";
import { cn } from "@/lib/utils";

interface SectionContainerProps {
  id?: string;
  children: ReactNode;
  variant?: "light" | "white" | "navy";
  className?: string;
  innerClassName?: string;
}

export function SectionContainer({
  id,
  children,
  variant = "light",
  className,
  innerClassName,
}: SectionContainerProps) {
  return (
    <section
      id={id}
      className={cn(
        "py-20 sm:py-24",
        variant === "light" && "bg-[#F8F9FB] text-[#101828]",
        variant === "white" && "bg-white text-[#101828] border-y border-[#E8ECF2]",
        variant === "navy" && "bg-[#081121] text-white navy-grid-bg",
        className
      )}
    >
      <PageContainer className={innerClassName}>{children}</PageContainer>
    </section>
  );
}
