"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowRight,
  CarFront,
  ChevronDown,
  Compass,
  Menu,
  Route,
  Smartphone,
  Users,
  Wallet,
} from "lucide-react";
import { primaryNavItems, type NavIconKey } from "@/config/navigation";
import { BrandLogo } from "@/components/common/BrandLogo";
import { AppDownloadModal } from "@/components/common/AppDownloadModal";
import { MobileNavbar } from "./MobileNavbar";
import { cn } from "@/lib/utils";

const iconMap: Record<NavIconKey, typeof CarFront> = {
  car: CarFront,
  users: Users,
  compass: Compass,
  route: Route,
  wallet: Wallet,
};

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [appModalOpen, setAppModalOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const navRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!openDropdown) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenDropdown(null);
      }
    };

    const handlePointerDown = (event: PointerEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenDropdown(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("pointerdown", handlePointerDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [openDropdown]);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-[#E8ECF2]/90 glass-surface">
        <div className="mx-auto flex h-16 max-w-[1240px] items-center justify-between gap-6 px-5 sm:px-8">
          <BrandLogo showWorkingTag />

          <nav
            ref={navRef}
            aria-label="Main navigation"
            className="hidden items-center gap-1 lg:flex"
          >
            {primaryNavItems.map((item) => {
              const hasChildren = Boolean(item.children && item.children.length > 0);
              const isChildActive = Boolean(
                item.children?.some((child) => pathname === child.href)
              );
              const active = pathname === item.href || isChildActive;
              const isOpen = openDropdown === item.label;

              if (hasChildren && item.children) {
                return (
                  <div
                    key={item.label}
                    className="relative"
                    onMouseEnter={() => setOpenDropdown(item.label)}
                    onMouseLeave={() => setOpenDropdown(null)}
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-haspopup="menu"
                      onClick={() =>
                        setOpenDropdown((prev) =>
                          prev === item.label ? null : item.label
                        )
                      }
                      className={cn(
                        "inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#236BFE]",
                        active
                          ? "bg-[#101828] text-white"
                          : isOpen
                            ? "bg-[#F8F9FB] text-[#101828]"
                            : "text-[#667085] hover:bg-[#F8F9FB] hover:text-[#101828]"
                      )}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={cn(
                          "h-3.5 w-3.5 transition-transform duration-200",
                          isOpen && "rotate-180"
                        )}
                      />
                    </button>

                    {isOpen && (
                      <div className="absolute left-0 top-full z-50 w-[340px] pt-2">
                        <div
                          role="menu"
                          aria-label={item.label}
                          className="rounded-2xl border border-[#E8ECF2] bg-white p-2 shadow-[0_24px_56px_-14px_rgba(16,24,40,0.22)]"
                        >
                          {item.children.map((child) => {
                            const Icon = child.icon ? iconMap[child.icon] : Compass;
                            const childActive = pathname === child.href;
                            return (
                              <Link
                                key={child.href}
                                href={child.href}
                                role="menuitem"
                                onClick={() => setOpenDropdown(null)}
                                className={cn(
                                  "group flex items-start gap-3 rounded-xl px-3 py-2.5 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#236BFE]",
                                  childActive
                                    ? "bg-[#236BFE]/10 text-[#1B5BE0]"
                                    : "hover:bg-[#F8F9FB]"
                                )}
                              >
                                <span
                                  className={cn(
                                    "mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border transition-colors",
                                    childActive
                                      ? "border-[#236BFE]/25 bg-[#236BFE] text-white"
                                      : "border-[#E8ECF2] bg-[#F8F9FB] text-[#236BFE] group-hover:border-[#236BFE]/30 group-hover:bg-white"
                                  )}
                                >
                                  <Icon className="h-4 w-4" />
                                </span>
                                <span className="min-w-0 flex-1">
                                  <span className="flex items-center justify-between gap-2 text-sm font-semibold text-[#101828]">
                                    <span
                                      className={cn(
                                        childActive && "text-[#1B5BE0]"
                                      )}
                                    >
                                      {child.label}
                                    </span>
                                    <ArrowRight className="h-3.5 w-3.5 text-[#98A2B3] opacity-0 transition-all group-hover:translate-x-0.5 group-hover:opacity-100" />
                                  </span>
                                  {child.description && (
                                    <span className="mt-0.5 block text-xs leading-snug text-[#667085]">
                                      {child.description}
                                    </span>
                                  )}
                                </span>
                              </Link>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onMouseEnter={() => setOpenDropdown(null)}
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
