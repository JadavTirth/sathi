import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface SafetyFeatureCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  statusTag?: string;
  className?: string;
}

export function SafetyFeatureCard({
  icon: Icon,
  title,
  description,
  statusTag = "Architecture Spec",
  className,
}: SafetyFeatureCardProps) {
  return (
    <div
      data-gsap-item
      className={cn(
        "rounded-2xl border border-[#E8ECF2] bg-white p-6 transition-colors hover:border-[#CFD7E3]",
        className
      )}
    >
      <div className="flex items-center justify-between gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#16A36A]/10 text-[#16A36A]">
          <Icon className="h-5 w-5" />
        </span>
        <span className="rounded-full border border-[#E8ECF2] bg-[#F8F9FB] px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#667085]">
          {statusTag}
        </span>
      </div>
      <h3 className="mt-4 text-base font-semibold text-[#101828]">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-[#667085]">
        {description}
      </p>
    </div>
  );
}
