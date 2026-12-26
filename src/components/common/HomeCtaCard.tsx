import Link from "next/link";
import { brandConfig } from "@/config/brand";
import { NewsletterForm } from "@/components/forms/NewsletterForm";

export function HomeCtaCard() {
  return (
    <div
      id="waitlist"
      className="relative overflow-hidden rounded-3xl px-6 pt-14 pb-12 text-center text-white shadow-2xl sm:px-12 sm:pt-16 sm:pb-14"
      style={{
        backgroundImage:
          "radial-gradient(85% 55% at 50% 105%, rgba(232,118,58,0.30), transparent 70%), linear-gradient(135deg, #0B1330, #241A45, #3B2457)",
      }}
    >
      {/* Thin static dashed road line along top edge with small car */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-6 top-5 flex items-center sm:inset-x-10"
      >
        <div className="w-full border-t border-dashed border-white/30" />
        <svg
          width="36"
          height="18"
          viewBox="0 0 36 18"
          fill="none"
          className="absolute left-1/2 -top-[14px] -translate-x-1/2"
        >
          <rect
            x="2"
            y="6"
            width="32"
            height="8"
            rx="3.5"
            fill="#F5B800"
            stroke="#0B1330"
            strokeWidth="1.2"
          />
          <path
            d="M9 6 L12.5 1.5 L23 1.5 L27 6 Z"
            fill="#D5D9EA"
            stroke="#0B1330"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
          <circle cx="9.5" cy="14.5" r="2.6" fill="#0B1330" stroke="#FFFFFF" strokeWidth="1" />
          <circle cx="26.5" cy="14.5" r="2.6" fill="#0B1330" stroke="#FFFFFF" strokeWidth="1" />
        </svg>
      </div>

      <div className="relative z-10 mx-auto max-w-xl space-y-4">
        <h2 className="font-display text-3xl font-semibold tracking-[-0.03em] text-white sm:text-4xl">
          Your next journey starts with {brandConfig.name}.
        </h2>
        <p className="text-sm leading-relaxed text-[#D5D9EA] sm:text-base">
          Leave your email and we&apos;ll tell you when testing opens.
        </p>

        <div className="mx-auto max-w-md pt-2">
          <NewsletterForm buttonVariant="yellow" centered />
        </div>

        <div className="pt-1">
          <Link
            href="/how-it-works"
            className="text-xs font-medium text-[#D5D9EA] underline decoration-[#D5D9EA]/50 underline-offset-4 transition-colors hover:text-[#F5B800] hover:decoration-[#F5B800]"
          >
            See how it works
          </Link>
        </div>
      </div>
    </div>
  );
}
