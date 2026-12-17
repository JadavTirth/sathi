import Link from "next/link";
import { brandConfig } from "@/config/brand";
import { cn } from "@/lib/utils";

interface BrandLogoProps {
  tone?: "light" | "dark";
  showWorkingTag?: boolean;
  className?: string;
}

export function BrandLogo({
  tone = "dark",
  showWorkingTag = false,
  className,
}: BrandLogoProps) {
  const isLightText = tone === "light";

  return (
    <Link
      href="/"
      className={cn(
        "group inline-flex items-center gap-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#236BFE] rounded-md",
        className
      )}
      aria-label={`${brandConfig.name} Preview`}
    >
      <span
        className={cn(
          "relative flex h-8 w-8 items-center justify-center rounded-lg border transition-transform duration-300 group-hover:scale-[1.03]",
          isLightText
            ? "border-white/15 bg-white/10 text-white"
            : "border-[#E8ECF2] bg-[#081121] text-white"
        )}
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M4 17C7.5 17 9 7 12.5 7C16 7 16.5 17 20 17"
            stroke="#72C8FF"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
          <circle cx="4.5" cy="17" r="2.2" fill="#236BFE" />
          <circle cx="12.5" cy="7" r="2.2" fill="#FFFFFF" />
          <circle cx="19.5" cy="17" r="2.2" fill="#16A36A" />
        </svg>
      </span>
      <span className="flex items-baseline gap-2">
        <span
          className={cn(
            "text-[17px] font-semibold tracking-[-0.02em]",
            isLightText ? "text-white" : "text-[#101828]"
          )}
        >
          {brandConfig.name}
        </span>
        {showWorkingTag && (
          <span
            className={cn(
              "hidden rounded px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wider sm:inline-block",
              isLightText
                ? "bg-white/10 text-[#72C8FF]"
                : "bg-[#E8ECF2] text-[#475467]"
            )}
          >
            Preview
          </span>
        )}
      </span>
    </Link>
  );
}
