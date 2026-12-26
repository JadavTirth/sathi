"use client";

import { useState } from "react";
import { ArrowRight, Smartphone } from "lucide-react";
import { brandConfig } from "@/config/brand";
import { MagneticButton } from "@/components/interactions/MagneticButton";
import { AppDownloadModal } from "@/components/common/AppDownloadModal";
import { NewsletterForm } from "@/components/forms/NewsletterForm";

export function FinalCtaBanner() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <>
      <div className="rounded-3xl border border-white/10 bg-[#081121] p-8 text-white shadow-2xl sm:p-12 lg:p-16">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-7">
            <span className="inline-flex rounded-full border border-white/15 bg-white/5 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-[#72C8FF]">
              Share the road. Share the journey. Share the cost.
            </span>
            <h2 className="text-3xl font-semibold tracking-[-0.03em] text-white sm:text-4xl lg:text-[42px]">
              Your next journey starts with {brandConfig.name}.
            </h2>
            <p className="max-w-xl text-base leading-relaxed text-white/75">
              Get early access and be part of smarter travel.
            </p>
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <MagneticButton href="/how-it-works" variant="primary" size="lg">
                <span>Explore the Platform</span>
                <ArrowRight className="h-4 w-4" />
              </MagneticButton>
              <button
                type="button"
                onClick={() => setModalOpen(true)}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-white/20 bg-white/5 px-6 text-[15px] font-medium text-white transition-colors hover:bg-white/10"
              >
                <Smartphone className="h-4 w-4 text-[#72C8FF]" />
                <span>Download the App</span>
              </button>
            </div>
          </div>

          <div
            id="waitlist"
            className="rounded-2xl border border-white/10 bg-[#0E1A30] p-6 lg:col-span-5"
          >
            <p className="text-sm font-semibold text-white">
              Early Release Updates
            </p>
            <p className="mt-1 text-xs leading-relaxed text-white/65">
              Leave your email to validate launch interest updates once mobile
              builds open for regional testing.
            </p>
            <div className="mt-4">
              <NewsletterForm />
            </div>
          </div>
        </div>
      </div>

      <AppDownloadModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  );
}
