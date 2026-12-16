"use client";

import { useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

export interface TabOption {
  id: string;
  label: string;
  badge?: string;
  content: ReactNode;
}

interface InteractiveTabsProps {
  tabs: TabOption[];
  defaultTabId?: string;
  className?: string;
}

export function InteractiveTabs({
  tabs,
  defaultTabId,
  className,
}: InteractiveTabsProps) {
  const [activeId, setActiveId] = useState(defaultTabId || tabs[0]?.id);
  const activeTab = tabs.find((tab) => tab.id === activeId) || tabs[0];

  return (
    <div className={cn("space-y-6", className)}>
      <div
        role="tablist"
        aria-label="Content view selector"
        className="inline-flex flex-wrap gap-1.5 rounded-xl border border-[#E8ECF2] bg-white p-1.5"
      >
        {tabs.map((tab) => {
          const selected = tab.id === activeTab?.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => setActiveId(tab.id)}
              className={cn(
                "inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#236BFE]",
                selected
                  ? "bg-[#101828] text-white"
                  : "text-[#667085] hover:bg-[#F8F9FB] hover:text-[#101828]"
              )}
            >
              <span>{tab.label}</span>
              {tab.badge && (
                <span
                  className={cn(
                    "rounded px-1.5 py-0.5 text-[11px] font-mono",
                    selected
                      ? "bg-white/15 text-[#72C8FF]"
                      : "bg-[#F8F9FB] text-[#667085]"
                  )}
                >
                  {tab.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>

      <div role="tabpanel" className="focus:outline-none">
        {activeTab?.content}
      </div>
    </div>
  );
}
