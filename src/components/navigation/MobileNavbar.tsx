"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Smartphone, X } from "lucide-react";
import { primaryNavItems, secondaryNavItems } from "@/config/navigation";
import { BrandLogo } from "@/components/common/BrandLogo";
import { cn } from "@/lib/utils";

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
  const [expandedGroup, setExpandedGroup] = useState<string | null>(
    "Rides & Trips"
  );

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
      className="fixed inset-0 z-50 flex flex-col justify-between text-white lg:hidden"
      style={{
        backgroundImage:
          "linear-gradient(176.37deg, #0C1024 5.57%, #0C1024 16.82%, #08131F 51.24%, #0C1024 99.86%)",
      }}
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation menu"
    >
      {/* Top header */}
      <div className="flex h-16 shrink-0 items-center justify-between px-5">
        <BrandLogo tone="light" showWorkingTag />
        <button
          type="button"
          onClick={onClose}
          aria-label="Close navigation menu"
          className="rounded-full p-2 text-white/80 hover:bg-white/10 hover:text-white"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Scrollable full-screen menu items */}
      <div className="flex-1 overflow-y-auto px-5 pb-6">
        <div className="divide-y divide-white/10">
          {primaryNavItems.map((item) => {
            if (item.children && item.children.length > 0) {
              const isExpanded = expandedGroup === item.label;
              const isGroupActive = item.children.some(
                (child) => pathname === child.href
              );

              return (
                <div key={item.label} className="py-1">
                  <button
                    type="button"
                    aria-expanded={isExpanded}
                    onClick={() =>
                      setExpandedGroup((prev) =>
                        prev === item.label ? null : item.label
                      )
                    }
                    className={cn(
                      "flex min-h-[56px] w-full items-center justify-between py-3 text-left text-[20px] font-normal tracking-[-0.02em] transition-colors",
                      isGroupActive ? "text-white" : "text-[#D6E1EA]"
                    )}
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={cn(
                        "h-5 w-5 text-white/70 transition-transform duration-200",
                        isExpanded && "rotate-180"
                      )}
                    />
                  </button>

                  {isExpanded && (
                    <div className="space-y-1 pb-3 pl-3">
                      {item.children.map((child) => {
                        const childActive = pathname === child.href;
                        return (
                          <Link
                            key={child.href}
                            href={child.href}
                            onClick={onClose}
                            className={cn(
                              "flex min-h-[46px] flex-col justify-center rounded-lg px-2 py-2 text-[17px] tracking-[-0.015em] transition-colors",
                              childActive
                                ? "font-medium text-[#72C8FF]"
                                : "text-white/80 hover:text-white"
                            )}
                          >
                            <span>{child.label}</span>
                            {child.description && (
                              <span className="mt-0.5 text-xs text-white/50">
                                {child.description}
                              </span>
                            )}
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
                  "flex min-h-[56px] items-center py-3 text-[20px] font-normal tracking-[-0.02em] transition-colors",
                  active ? "font-medium text-white" : "text-[#D6E1EA] hover:text-white"
                )}
              >
                {item.label}
              </Link>
            );
          })}

          {secondaryNavItems.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onClose}
                className={cn(
                  "flex min-h-[56px] items-center py-3 text-[20px] font-normal tracking-[-0.02em] transition-colors",
                  active ? "font-medium text-white" : "text-[#D6E1EA] hover:text-white"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </div>
      </div>

      {/* Bottom sticky action footer */}
      <div className="shrink-0 border-t border-white/10 p-5">
        <button
          type="button"
          onClick={() => {
            onClose();
            onOpenAppModal();
          }}
          className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg bg-white px-4 py-3 text-sm font-semibold text-[#0C1024] transition-colors hover:bg-white/90"
        >
          <Smartphone className="h-4 w-4" />
          <span>Download App</span>
        </button>
      </div>
    </div>
  );
}
