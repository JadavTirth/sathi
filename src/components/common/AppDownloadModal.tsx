"use client";

import Link from "next/link";
import { ArrowUpRight, Smartphone, CheckCircle2, Clock } from "lucide-react";
import { brandConfig } from "@/config/brand";
import { Modal } from "@/components/interactions/Modal";

interface AppDownloadModalProps {
  open: boolean;
  onClose: () => void;
}

export function AppDownloadModal({ open, onClose }: AppDownloadModalProps) {
  const { appDownload, name } = brandConfig;

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={`${name} Mobile App`}
    >
      <div className="space-y-4">
        <div className="flex items-start gap-3 rounded-xl border border-[#E8ECF2] bg-[#F8F9FB] p-4">
          <Smartphone className="mt-0.5 h-5 w-5 shrink-0 text-[#236BFE]" />
          <div className="space-y-1">
            <p className="text-sm font-medium text-[#101828]">
              {appDownload.isPubliclyReleased
                ? "Available on Android and iOS"
                : appDownload.statusLabel}
            </p>
            <p className="text-sm text-[#667085]">
              {appDownload.isPubliclyReleased
                ? "Install the official app to post or discover route-based rides."
                : "Store listings are not yet live. The mobile application is planned across a 7-phase Flutter build prior to Play Store release."}
            </p>
          </div>
        </div>

        {appDownload.isPubliclyReleased &&
        (appDownload.androidUrl || appDownload.iosUrl) ? (
          <div className="grid gap-3 sm:grid-cols-2">
            {appDownload.androidUrl && (
              <a
                href={appDownload.androidUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-lg border border-[#E8ECF2] px-4 py-3 text-sm font-medium text-[#101828] hover:border-[#236BFE]"
              >
                <span>Google Play (Android)</span>
                <ArrowUpRight className="h-4 w-4 text-[#236BFE]" />
              </a>
            )}
            {appDownload.iosUrl && (
              <a
                href={appDownload.iosUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-lg border border-[#E8ECF2] px-4 py-3 text-sm font-medium text-[#101828] hover:border-[#236BFE]"
              >
                <span>App Store (iOS)</span>
                <ArrowUpRight className="h-4 w-4 text-[#236BFE]" />
              </a>
            )}
          </div>
        ) : (
          <div className="space-y-3 rounded-xl border border-[#E8ECF2] p-4">
            <p className="text-xs font-medium uppercase tracking-wider text-[#667085]">
              Before Public Release
            </p>
            <ul className="space-y-2 text-sm text-[#101828]">
              <li className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-[#236BFE]" />
                <span>Company registration & legal carpool review in progress</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-[#16A36A]" />
                <span>Interactive route & cost-sharing demos available right here</span>
              </li>
            </ul>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
          <Link
            href="/route-matching"
            onClick={onClose}
            className="rounded-lg border border-[#E8ECF2] px-4 py-2 text-sm font-medium text-[#101828] hover:bg-[#F8F9FB]"
          >
            Try Route Demo
          </Link>
          <Link
            href="/contact"
            onClick={onClose}
            className="rounded-lg bg-[#236BFE] px-4 py-2 text-sm font-medium text-white hover:bg-[#1B5BE0]"
          >
            Register Early Interest
          </Link>
        </div>
      </div>
    </Modal>
  );
}
