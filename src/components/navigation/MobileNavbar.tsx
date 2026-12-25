"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  CarFront,
  ChevronDown,
  Compass,
  Route,
  Smartphone,
  Users,
  Wallet,
  X,
} from "lucide-react";
import {
  primaryNavItems,
  secondaryNavItems,
  type NavIconKey,
} from "@/config/navigation";
import { BrandLogo } from "@/components/common/BrandLogo";
import { cn } from "@/lib/utils";

const iconMap: Record<NavIconKey, typeof CarFront> = {
  car: CarFront,
  users: Users,
  compass: Compass,
  route: Route,
  wallet: Wallet,
};

interface MobileNavbarProps {
  open: boolean;
  onClose: () => void;
  onOpenAppModal: () => void;
}

export function MobileNavbar({
  open,
  onClose,
  onOpenAppModal,
}: MobileNavbarProps) {
  const pathname = usePathname();
  const [expandedGroup, setExpandedGroup] = useState<string | null>("Rides & Trips");

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-[#081121]/45 backdrop-blur-sm lg:hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation menu"
      onClick={onClose}
    >
      <div
        className="ml-auto flex h-full w-full max-w-sm flex-col justify-between bg-white p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="space-y-6 overflow-y-auto">
          <div className="flex items-center justify-between border-b border-[#E8ECF2] pb-4">
            <BrandLogo showWorkingTag />
            <button
              type="button"
              onClick={onClose}
              aria-label="Close navigation menu"
              className="rounded-lg p-2 text-[#667085] hover:bg-[#F8F9FB] hover:text-[#101828]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="space-y-1">
            <p className="px-3 pb-1 text-[11px] font-medium uppercase tracking-wider text-[#667085]">
              Navigation
            </p>
            {primaryNavItems.map((item) => {
              if (item.children && item.children.length > 0) {
                const isExpanded = expandedGroup === item.label;
                const isGroupActive = item.children.some(
                  (child) => pathname === child.href
                );

                return (
                  <div key={item.label} className="space-y-1">
                    <button
                      type="button"
                      aria-expanded={isExpanded}
                      onClick={() =>
                        setExpandedGroup((prev) =>
                          prev === item.label ? null : item.label
                        )
                      }
                      className={cn(
                        "flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm font-medium transition-colors",
                        isGroupActive
                          ? "bg-[#236BFE]/10 text-[#1B5BE0]"
                          : "text-[#101828] hover:bg-[#F8F9FB]"
                      )}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={cn(
                          "h-4 w-4 text-[#667085] transition-transform duration-200",
                          isExpanded && "rotate-180"
                        )}
                      />
                    </button>

                    {isExpanded && (
                      <div className="ml-3 space-y-1 border-l border-[#E8ECF2] pl-3">
                        {item.children.map((child) => {
                          const Icon = child.icon ? iconMap[child.icon] : Compass;
                          const childActive = pathname === child.href;
                          return (
                            <Link
                              key={child.href}
                              href={child.href}
                              onClick={onClose}
                              className={cn(
                                "flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm transition-colors",
                                childActive
                                  ? "bg-[#236BFE]/10 font-medium text-[#1B5BE0]"
                                  : "text-[#475467] hover:bg-[#F8F9FB] hover:text-[#101828]"
                              )}
                            >
                              <Icon className="h-4 w-4 shrink-0 text-[#236BFE]" />
                              <span>{child.label}</span>
                            </Link>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              }

              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={onClose}
                  className={cn(
                    "block rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                    active
                      ? "bg-[#236BFE]/10 text-[#1B5BE0]"
                      : "text-[#101828] hover:bg-[#F8F9FB]"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>

          <div className="space-y-1 border-t border-[#E8ECF2] pt-4">
            <p className="px-3 pb-1 text-[11px] font-medium uppercase tracking-wider text-[#667085]">
              Company &amp; Support
            </p>
            {secondaryNavItems.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={onClose}
                  className={cn(
                    "block rounded-lg px-3 py-2 text-sm transition-colors",
                    active
                      ? "bg-[#236BFE]/10 font-medium text-[#1B5BE0]"
                      : "text-[#667085] hover:bg-[#F8F9FB] hover:text-[#101828]"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
        </div>

        <div className="border-t border-[#E8ECF2] pt-4">
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenAppModal();
            }}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#236BFE] px-4 py-3 text-sm font-medium text-white hover:bg-[#1B5BE0]"
          >
            <Smartphone className="h-4 w-4" />
            <span>Download App</span>
          </button>
        </div>
      </div>
    </div>
  );
}
