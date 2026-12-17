"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Smartphone } from "lucide-react";
import { primaryNavItems } from "@/config/navigation";
import { BrandLogo } from "@/components/common/BrandLogo";
import { AppDownloadModal } from "@/components/common/AppDownloadModal";
import { MobileNavbar } from "./MobileNavbar";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [appModalOpen, setAppModalOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-[#E8ECF2]/90 glass-surface">
        <div className="mx-auto flex h-16 max-w-[1240px] items-center justify-between gap-6 px-5 sm:px-8">
          <BrandLogo showWorkingTag />

          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-1 lg:flex"
          >
            {primaryNavItems.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "rounded-lg px-3.5 py-2 text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#236BFE]",
                    active
                      ? "bg-[#101828] text-white"
                      : "text-[#667085] hover:bg-[#F8F9FB] hover:text-[#101828]"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setAppModalOpen(true)}
              className="hidden items-center gap-2 rounded-lg bg-[#236BFE] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#1B5BE0] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#236BFE] sm:inline-flex"
            >
              <Smartphone className="h-4 w-4" />
              <span>Download App</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#E8ECF2] bg-white text-[#101828] hover:bg-[#F8F9FB] lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      <MobileNavbar
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        onOpenAppModal={() => setAppModalOpen(true)}
      />

      <AppDownloadModal
        open={appModalOpen}
        onClose={() => setAppModalOpen(false)}
      />
    </>
  );
}
