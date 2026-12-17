import Link from "next/link";
import { AlertTriangle } from "lucide-react";
import { brandConfig } from "@/config/brand";
import { SectionContainer } from "./SectionContainer";
import { Breadcrumbs } from "./Breadcrumbs";

export interface LegalSection {
  heading: string;
  body: string[];
}

interface LegalPageLayoutProps {
  title: string;
  summary: string;
  sections: LegalSection[];
}

const legalLinks = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms of Use", href: "/terms" },
  { label: "Cancellation Policy", href: "/cancellation-policy" },
  { label: "Refund Policy", href: "/refund-policy" },
  { label: "Community Guidelines", href: "/community-guidelines" },
];

export function LegalPageLayout({
  title,
  summary,
  sections,
}: LegalPageLayoutProps) {
  return (
    <SectionContainer variant="light">
      <Breadcrumbs items={[{ label: title }]} />

      <div className="grid gap-10 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-8">
          <div className="space-y-3">
            <span className="font-mono text-xs uppercase tracking-wider text-[#1B5BE0]">
              {brandConfig.legal.lastReviewedLabel}
            </span>
            <h1 className="text-3xl font-semibold tracking-[-0.03em] text-[#101828] sm:text-4xl">
              {title}
            </h1>
            <p className="text-base leading-relaxed text-[#667085]">
              {summary}
            </p>
          </div>

          <div className="flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50/70 p-4 text-sm">
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
            <div className="space-y-1 text-xs leading-relaxed text-[#667085]">
              <p className="font-semibold text-[#101828]">
                Pending Legal Review Before Launch
              </p>
              <p>
                {brandConfig.legal.reviewNotice} Entity reference:{" "}
                {brandConfig.legal.entityPlaceholder}.
              </p>
            </div>
          </div>

          <div className="space-y-8 rounded-2xl border border-[#E8ECF2] bg-white p-6 sm:p-8">
            {sections.map((section) => (
              <section key={section.heading} className="space-y-2.5">
                <h2 className="text-lg font-semibold text-[#101828]">
                  {section.heading}
                </h2>
                {section.body.map((paragraph, idx) => (
                  <p
                    key={idx}
                    className="text-sm leading-relaxed text-[#667085]"
                  >
                    {paragraph}
                  </p>
                ))}
              </section>
            ))}
          </div>
        </div>

        <aside className="lg:col-span-4">
          <div className="sticky top-24 rounded-2xl border border-[#E8ECF2] bg-white p-6">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-[#101828]">
              Legal &amp; Policy Documents
            </h2>
            <ul className="mt-4 space-y-2">
              {legalLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="block rounded-lg px-3 py-2 text-sm text-[#667085] hover:bg-[#F8F9FB] hover:text-[#236BFE]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </SectionContainer>
  );
}
