import Link from "next/link";
import { brandConfig } from "@/config/brand";
import { footerColumns } from "@/config/navigation";
import { BrandLogo } from "@/components/common/BrandLogo";

export function Footer() {
  const { social, workingIdentityNote, tagline, coreMessage, name } =
    brandConfig;

  const socialItems = [
    { label: "X / Twitter", url: social.xUrl },
    { label: "LinkedIn", url: social.linkedinUrl },
    { label: "Instagram", url: social.instagramUrl },
    { label: "YouTube", url: social.youtubeUrl },
  ];

  return (
    <footer className="border-t border-[#E8ECF2] bg-white text-[#101828]">
      <div className="mx-auto max-w-[1240px] px-5 py-16 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-4">
            <BrandLogo showWorkingTag />
            <p className="text-sm font-medium text-[#101828]">{tagline}</p>
            <p className="max-w-sm text-sm leading-relaxed text-[#667085]">
              {coreMessage} Built for route-based seat sharing across Indian
              highways, daily commutes, and intermediate towns.
            </p>
            <p className="rounded-lg border border-[#E8ECF2] bg-[#F8F9FB] px-3 py-2 text-xs text-[#667085]">
              {workingIdentityNote}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:col-span-8">
            {footerColumns.map((column) => (
              <div key={column.heading} className="space-y-3">
                <h2 className="text-xs font-semibold uppercase tracking-wider text-[#101828]">
                  {column.heading}
                </h2>
                <ul className="space-y-2.5">
                  {column.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-sm text-[#667085] transition-colors hover:text-[#236BFE]"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[#E8ECF2] pt-8 sm:flex-row sm:items-center">
          <p className="text-xs text-[#667085]">
            © {process.env.NEXT_PUBLIC_COPYRIGHT_YEAR || "2026"} {name}.
            Pre-launch platform concept. Not a commercial taxi aggregator.
          </p>

          <div className="flex flex-wrap items-center gap-4 text-xs text-[#667085]">
            {socialItems.map((item) =>
              item.url ? (
                <a
                  key={item.label}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#101828] transition-colors"
                >
                  {item.label}
                </a>
              ) : (
                <span
                  key={item.label}
                  title="Social channel configurable prior to launch"
                  className="cursor-default text-[#98A2B3]"
                >
                  {item.label} (Soon)
                </span>
              )
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
