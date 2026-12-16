import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface FeatureCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  badge?: string;
  tone?: "light" | "dark";
  className?: string;
}

export function FeatureCard({
  icon: Icon,
  title,
  description,
  badge,
  tone = "light",
  className,
}: FeatureCardProps) {
  return (
    <div
      data-gsap-item
      className={cn(
        "group rounded-2xl border p-6 transition-all duration-200 hover:-translate-y-0.5",
        tone === "dark"
          ? "border-white/10 bg-[#0E1A30] text-white hover:border-[#72C8FF]/40"
          : "border-[#E8ECF2] bg-white text-[#101828] hover:border-[#CFD7E3] hover:shadow-[0_14px_32px_-16px_rgba(16,24,40,0.12)]",
        className
      )}
    >
      <div className="flex items-center justify-between gap-3">
        <span
          className={cn(
            "flex h-10 w-10 items-center justify-center rounded-xl",
            tone === "dark"
              ? "bg-[#236BFE]/20 text-[#72C8FF]"
              : "bg-[#236BFE]/10 text-[#236BFE]"
          )}
        >
          <Icon className="h-5 w-5" />
        </span>
        {badge && (
          <span
            className={cn(
              "rounded px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider",
              tone === "dark"
                ? "bg-white/10 text-[#72C8FF]"
                : "bg-[#F8F9FB] text-[#667085]"
            )}
          >
            {badge}
          </span>
        )}
      </div>

      <h3 className="mt-4 text-base font-semibold tracking-[-0.01em]">
        {title}
      </h3>
      <p
        className={cn(
          "mt-2 text-sm leading-relaxed",
          tone === "dark" ? "text-white/70" : "text-[#667085]"
        )}
      >
        {description}
      </p>
    </div>
  );
}
