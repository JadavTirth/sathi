"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowRight,
  CarFront,
  CarTaxiFront,
  ChevronDown,
  Compass,
  Menu,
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
  type NavItem,
} from "@/config/navigation";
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

const ridesGroup = primaryNavItems.find(
  (item): item is NavItem & { children: NavItem[] } =>
    Boolean(item.children && item.children.length > 0)
);

const topStandaloneLinks = primaryNavItems.filter(
  (item) => !item.children || item.children.length === 0
);

const showcaseItems = ridesGroup?.children ?? [];

const showcaseTileOverrides: Record<
  string,
  { label: string; Icon: typeof CarFront }
> = {
  "/travel": { label: "Taxi", Icon: CarTaxiFront },
};

function MegaMenuShowcaseGrid({
  items,
  pathname,
  onNavigate,
}: {
  items: NavItem[];
  pathname: string;
  onNavigate: () => void;
}) {
  return (
    <div className="grid grid-cols-2 gap-x-5 gap-y-6">
      {items.map((child) => {
        const override = showcaseTileOverrides[child.href];
        const tileLabel = override ? override.label : child.label;
        const Icon = override
          ? override.Icon
          : child.icon
            ? iconMap[child.icon]
            : Compass;
        const childActive = pathname === child.href;
        return (
          <Link
            key={child.href}
            href={child.href}
            role="menuitem"
            onClick={onNavigate}
            className="group flex flex-col items-center rounded-2xl p-3 text-center transition-colors hover:bg-[#F6F7F9] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#236BFE]"
          >
            <span
              className={cn(
                "mb-3 flex h-16 w-24 items-center justify-center rounded-xl transition-transform duration-200 group-hover:scale-[1.04]",
                childActive
                  ? "bg-[#101828] text-white"
                  : "bg-[#F4F6FA] text-[#236BFE]"
              )}
            >
              <Icon className="h-7 w-7" />
            </span>
            <span className="inline-flex items-center gap-1.5 text-[15px] font-normal tracking-[-0.02em] text-[#101828]">
              <span>{tileLabel}</span>
              <ArrowRight className="h-3.5 w-3.5 text-[#101828] opacity-0 transition-all duration-150 group-hover:translate-x-0.5 group-hover:opacity-100" />
            </span>
          </Link>
        );
      })}
    </div>
  );
}

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [mobileOpen, setMobileOpen] = useState(false);
  const [appModalOpen, setAppModalOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [homeToggleOpen, setHomeToggleOpen] = useState(false);
  const [scrolledPastHero, setScrolledPastHero] = useState(false);
  const headerRef = useRef<HTMLElement | null>(null);
  const prevScrolledRef = useRef(false);

  const activeDropdownItem = primaryNavItems.find(
    (item) =>
      item.label === openDropdown && item.children && item.children.length > 0
  );

  const showMinimalHomeHeader = isHome && !scrolledPastHero;

  const isMegaMenuOpen = showMinimalHomeHeader
    ? homeToggleOpen
    : Boolean(activeDropdownItem);

  useEffect(() => {
    const handleScroll = () => {
      if (!isHome) {
        if (prevScrolledRef.current) {
          prevScrolledRef.current = false;
          setScrolledPastHero(false);
        }
        return;
      }

      const heroEl = document.querySelector<HTMLElement>(
        "[data-home-hero='true']"
      );
      const nextScrolled = heroEl
        ? heroEl.getBoundingClientRect().bottom <= 136
        : window.scrollY > 520;

      if (nextScrolled !== prevScrolledRef.current) {
        prevScrolledRef.current = nextScrolled;
        setScrolledPastHero(nextScrolled);
        if (nextScrolled) {
          setHomeToggleOpen(false);
        } else {
          setOpenDropdown(null);
        }
      }
    };

    handleScroll();
    if (!isHome) return;

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, [isHome]);

  useEffect(() => {
    if (!isMegaMenuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenDropdown(null);
        setHomeToggleOpen(false);
      }
    };

    const handlePointerDown = (event: PointerEvent) => {
      if (
        headerRef.current &&
        !headerRef.current.contains(event.target as Node)
      ) {
        setOpenDropdown(null);
        setHomeToggleOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("pointerdown", handlePointerDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [isMegaMenuOpen]);

  const closeAllMenus = () => {
    setOpenDropdown(null);
    setHomeToggleOpen(false);
  };

  return (
    <>
      {/* Dimming backdrop overlay below open mega-menu (Ola Electric style) */}
      {isMegaMenuOpen && (
        <div
          aria-hidden="true"
          onClick={closeAllMenus}
          className="fixed inset-0 z-30 hidden bg-black/50 transition-opacity duration-200 lg:block"
        />
      )}

      {showMinimalHomeHeader ? (
        <header
          ref={headerRef}
          className={cn(
            "fixed inset-x-0 top-0 z-40 transition-colors duration-200",
            homeToggleOpen ? "bg-white border-b border-[#E8E9E9]" : "bg-transparent"
          )}
        >
          <div className="mx-auto flex h-20 max-w-[1320px] items-center justify-between px-5 sm:px-8 lg:px-14">
            <div className="transition-all duration-200">
              <BrandLogo
                tone={homeToggleOpen ? "dark" : "light"}
                showWorkingTag={homeToggleOpen}
              />
            </div>

            {/* Desktop single circular toggle menu button */}
            <button
              type="button"
              onClick={() => setHomeToggleOpen((prev) => !prev)}
              aria-label={homeToggleOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={homeToggleOpen}
              className={cn(
                "hidden h-10 w-10 items-center justify-center rounded-full bg-white text-[#101828] shadow-[0_6px_18px_rgba(8,17,33,0.28)] transition-transform duration-150 hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#236BFE] lg:inline-flex",
                homeToggleOpen && "border border-[#E8ECF2]"
              )}
            >
              {homeToggleOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </button>

            {/* Mobile single circular toggle menu button */}
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#101828] shadow-[0_6px_18px_rgba(8,17,33,0.28)] transition-transform duration-150 hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#236BFE] lg:hidden"
            >
              <Menu className="h-4 w-4" />
            </button>
          </div>

          {/* Full-width flat white Mega-Menu opened from homepage circular toggle button */}
          {homeToggleOpen && (
            <div
              role="menu"
              aria-label="Main navigation menu"
              className="hidden border-t border-[#E8E9E9] bg-white lg:block"
            >
              <div className="relative mx-auto max-w-[1320px] px-14 pt-9 pb-12">
                <div className="flex items-stretch">
                  {/* Left Showcase Tiles Grid */}
                  <div className="w-[48%] pr-10">
                    <MegaMenuShowcaseGrid
                      items={showcaseItems}
                      pathname={pathname}
                      onNavigate={closeAllMenus}
                    />
                  </div>

                  {/* Vertical Divider (#E8E9E9) */}
                  <div className="w-px shrink-0 bg-[#E8E9E9]" aria-hidden="true" />

                  {/* Right Editorial Columns */}
                  <div className="flex flex-1 justify-between gap-8 pl-12">
                    <div className="min-w-[130px]">
                      <p className="mb-6 text-[16px] tracking-[-0.02em] text-[#101828]/50">
                        Platform
                      </p>
                      <ul className="space-y-4">
                        {topStandaloneLinks.map((item) => (
                          <li key={item.href}>
                            <Link
                              href={item.href}
                              onClick={closeAllMenus}
                              className={cn(
                                "block text-[16px] leading-snug tracking-[-0.02em] transition-colors hover:text-[#236BFE]",
                                pathname === item.href
                                  ? "font-medium text-[#236BFE]"
                                  : "text-[#101828]"
                              )}
                            >
                              {item.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="min-w-[180px]">
                      <p className="mb-6 text-[16px] tracking-[-0.02em] text-[#101828]/50">
                        {ridesGroup?.label ?? "Rides & Taxi"}
                      </p>
                      <ul className="space-y-4">
                        {showcaseItems.map((child) => (
                          <li key={child.href}>
                            <Link
                              href={child.href}
                              onClick={closeAllMenus}
                              className={cn(
                                "block text-[16px] leading-snug tracking-[-0.02em] transition-colors hover:text-[#236BFE]",
                                pathname === child.href
                                  ? "font-medium text-[#236BFE]"
                                  : "text-[#101828]"
                              )}
                            >
                              {child.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="min-w-[140px]">
                      <p className="mb-6 text-[16px] tracking-[-0.02em] text-[#101828]/50">
                        Company &amp; App
                      </p>
                      <ul className="space-y-4">
                        {secondaryNavItems.map((sec) => (
                          <li key={sec.href}>
                            <Link
                              href={sec.href}
                              onClick={closeAllMenus}
                              className={cn(
                                "block text-[16px] leading-snug tracking-[-0.02em] transition-colors hover:text-[#236BFE]",
                                pathname === sec.href
                                  ? "font-medium text-[#236BFE]"
                                  : "text-[#101828]"
                              )}
                            >
                              {sec.label}
                            </Link>
                          </li>
                        ))}
                        <li>
                          <button
                            type="button"
                            onClick={() => {
                              closeAllMenus();
                              setAppModalOpen(true);
                            }}
                            className="inline-flex items-center gap-2 text-[16px] font-medium tracking-[-0.02em] text-[#236BFE] hover:underline"
                          >
                            <Smartphone className="h-4 w-4" />
                            <span>Download App</span>
                          </button>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </header>
      ) : (
        <header
          ref={headerRef}
          onMouseLeave={() => setOpenDropdown(null)}
          className={cn(
            "z-40 transition-all duration-200",
            isHome ? "fixed inset-x-0 top-0" : "sticky top-0",
            activeDropdownItem
              ? "bg-white border-b border-[#E8E9E9]"
              : "border-b border-[#E8ECF2]/80 glass-surface"
          )}
        >
          <div className="mx-auto flex h-16 max-w-[1320px] items-center justify-between gap-6 px-5 sm:px-8 lg:px-14">
            <BrandLogo showWorkingTag />

            <nav
              aria-label="Main navigation"
              className="hidden items-center gap-1 lg:flex"
            >
              {primaryNavItems.map((item) => {
                const hasChildren = Boolean(
                  item.children && item.children.length > 0
                );
                const isChildActive = Boolean(
                  item.children?.some((child) => pathname === child.href)
                );
                const active = pathname === item.href || isChildActive;
                const isOpen = openDropdown === item.label;

                if (hasChildren && item.children) {
                  return (
                    <button
                      key={item.label}
                      type="button"
                      aria-expanded={isOpen}
                      aria-haspopup="menu"
                      onMouseEnter={() => setOpenDropdown(item.label)}
                      onClick={() =>
                        setOpenDropdown((prev) =>
                          prev === item.label ? null : item.label
                        )
                      }
                      className={cn(
                        "inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm tracking-[-0.015em] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#236BFE]",
                        active
                          ? "font-medium text-[#101828] underline decoration-[#101828] decoration-2 underline-offset-8"
                          : isOpen
                            ? "font-medium text-[#101828]"
                            : "font-normal text-[#475467] hover:text-[#101828]"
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
                  );
                }

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onMouseEnter={() => setOpenDropdown(null)}
                    className={cn(
                      "rounded-full px-4 py-2 text-sm tracking-[-0.015em] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#236BFE]",
                      active
                        ? "font-medium text-[#101828] underline decoration-[#101828] decoration-2 underline-offset-8"
                        : "font-normal text-[#475467] hover:text-[#101828]"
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
                onClick={() => {
                  setOpenDropdown(null);
                  setAppModalOpen(true);
                }}
                className="hidden items-center gap-2 rounded-full bg-[#101828] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-black focus:outline-none focus-visible:ring-2 focus-visible:ring-[#236BFE] sm:inline-flex"
              >
                <Smartphone className="h-4 w-4" />
                <span>Download App</span>
              </button>

              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                aria-label="Open navigation menu"
                aria-expanded={mobileOpen}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E8ECF2] bg-white text-[#101828] shadow-xs transition-colors hover:bg-[#F8F9FB] lg:hidden"
              >
                <Menu className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Full-width flat white Mega-Menu panel on inner pages */}
          {activeDropdownItem && activeDropdownItem.children && (
            <div
              role="menu"
              aria-label={activeDropdownItem.label}
              className="hidden border-t border-[#E8E9E9] bg-white lg:block"
            >
              <div className="relative mx-auto max-w-[1320px] px-14 pt-9 pb-12">
                <button
                  type="button"
                  onClick={() => setOpenDropdown(null)}
                  aria-label="Close dropdown menu"
                  className="absolute right-14 top-7 rounded-full p-1.5 text-[#101828]/70 transition-colors hover:bg-[#F6F6F6] hover:text-[#101828]"
                >
                  <X className="h-4 w-4" />
                </button>

                <div className="flex items-stretch">
                  <div className="w-[54%] pr-10">
                    <MegaMenuShowcaseGrid
                      items={activeDropdownItem.children}
                      pathname={pathname}
                      onNavigate={() => setOpenDropdown(null)}
                    />
                  </div>

                  <div className="w-px shrink-0 bg-[#E8E9E9]" aria-hidden="true" />

                  <div className="flex flex-1 justify-between gap-10 pl-12">
                    <div className="min-w-[200px]">
                      <p className="mb-6 text-[16px] tracking-[-0.02em] text-[#101828]/50">
                        {activeDropdownItem.label}
                      </p>
                      <ul className="space-y-4">
                        {activeDropdownItem.children.map((child) => {
                          const childActive = pathname === child.href;
                          return (
                            <li key={child.href}>
                              <Link
                                href={child.href}
                                onClick={() => setOpenDropdown(null)}
                                className={cn(
                                  "group block transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#236BFE]",
                                  childActive
                                    ? "font-medium text-[#236BFE]"
                                    : "text-[#101828] hover:text-[#236BFE]"
                                )}
                              >
                                <span className="block text-[16px] leading-snug tracking-[-0.02em]">
                                  {child.label}
                                </span>
                                {child.description && (
                                  <span className="mt-0.5 block text-xs text-[#667085]">
                                    {child.description}
                                  </span>
                                )}
                              </Link>
                            </li>
                          );
                        })}
                      </ul>
                    </div>

                    <div className="min-w-[140px]">
                      <p className="mb-6 text-[16px] tracking-[-0.02em] text-[#101828]/50">
                        Company
                      </p>
                      <ul className="space-y-4">
                        {secondaryNavItems.map((sec) => {
                          const secActive = pathname === sec.href;
                          return (
                            <li key={sec.href}>
                              <Link
                                href={sec.href}
                                onClick={() => setOpenDropdown(null)}
                                className={cn(
                                  "block text-[16px] leading-snug tracking-[-0.02em] transition-colors hover:text-[#236BFE]",
                                  secActive
                                    ? "font-medium text-[#236BFE]"
                                    : "text-[#101828]"
                                )}
                              >
                                {sec.label}
                              </Link>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </header>
      )}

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
